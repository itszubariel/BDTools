"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const safe = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);
const hl = (s: string) =>
  safe(s)
    .replace(/(\$[A-Za-z0-9]+)/g, '<span class="f">$1</span>')
    .replace(/(#[0-9a-fA-F]{6})/g, '<span class="h">$1</span>');
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> & Record<string, unknown> = {}) =>
  Object.assign(document.createElement(tag), props) as HTMLElementTagNameMap[K];

type Alive = () => boolean;
type Ctx = { code: HTMLElement; feed: HTMLElement; composer: HTMLElement; logo: HTMLImageElement; sleep: (ms: number) => Promise<void>; still: boolean };

const SCENES = [
  { name: "Embed Builder", label: "Embed", href: "/embed-builder", file: "rules.bdfd", cmd: "!rules" },
  { name: "Canvas Builder", label: "Canvas", href: "/canvas-builder", file: "rank.bdfd", cmd: "!rank" },
  { name: "CompV2 Builder", label: "CompV2", href: "/container-builder", file: "shop.bdfd", cmd: "!shop" },
];
const TOTAL = 11500;

export default function Stage({ onScene }: { onScene?: (i: number) => void }) {
  const [scene, setScene] = useState(0);
  const [nonce, setNonce] = useState(0);
  const codeRef = useRef<HTMLDivElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const compRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll({ target: boxRef, offset: ["start end", "end start"] });
  const yCode = useTransform(scrollYProgress, [0, 1], [40, -60]);
  const yChat = useTransform(scrollYProgress, [0, 1], [-18, 24]);

  useEffect(() => {
    onScene?.(scene);
  }, [scene, onScene]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(boxRef.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dead = false;
    const alive: Alive = () => !dead;
    const sleep = (ms: number) => (still ? Promise.resolve() : new Promise<void>((r) => setTimeout(r, ms)));
    const logo = new Image();
    logo.src = "/images/bdtools_christmas.png";
    const ctx: Ctx = { code: codeRef.current!, feed: feedRef.current!, composer: compRef.current!, logo, sleep, still };
    const sc = SCENES[scene];

    const bubble = (name: string, bot: boolean, inner?: HTMLElement) => {
      const m = el("div", { className: "msg" });
      const av = el("div", { className: "av" });
      if (bot) av.append(el("img", { src: "/images/bdtools_christmas.png", alt: "" }));
      else {
        av.textContent = "Y";
        av.style.background = "#eb459e";
      }
      const body = el("div", { className: "body" });
      body.innerHTML = `<div><strong>${name}</strong>${bot ? '<span class="bot">BOT</span>' : ""}</div>`;
      if (inner) body.append(inner);
      m.append(av, body);
      ctx.feed.append(m);
      return body;
    };
    const say = async (text: string) => {
      ctx.composer.classList.remove("empty");
      for (let i = 1; i <= text.length; i++) {
        if (!alive()) return false;
        ctx.composer.textContent = text.slice(0, i);
        await sleep(70);
      }
      await sleep(250);
      ctx.composer.textContent = "";
      ctx.composer.classList.add("empty");
      bubble("you", false).append(el("div", { textContent: text }));
      return true;
    };
    const botReply = async () => {
      const wait = el("div", { className: "dotsT", innerHTML: "<i></i><i></i><i></i>" });
      const body = bubble("BDTools", true, wait);
      await sleep(750);
      if (!alive()) return null;
      wait.remove();
      return body;
    };
    const line = async (raw: string) => {
      const row = el("div", { className: "ln" });
      ctx.code.append(row);
      for (let n = 2; n <= raw.length + 1; n += 2) {
        if (!alive()) return false;
        row.innerHTML = hl(raw.slice(0, n)) + '<i class="caret"></i>';
        await sleep(14);
      }
      row.innerHTML = hl(raw);
      return true;
    };
    const tween = (from: number, to: number, ms: number, fn: (v: number) => void) =>
      new Promise<void>((res) => {
        if (still) {
          fn(to);
          return res();
        }
        const t0 = performance.now();
        const tick = (now: number) => {
          if (!alive()) return res();
          const k = Math.min(1, (now - t0) / ms);
          fn(from + (to - from) * (1 - (1 - k) ** 3));
          k < 1 ? requestAnimationFrame(tick) : res();
        };
        requestAnimationFrame(tick);
      });

    const scenes: Record<number, () => Promise<void>> = {
      0: async () => {
        const body = await botReply();
        if (!body) return;
        const e = el("div", { className: "embed", innerHTML: "<h4></h4><p></p><small></small>" });
        body.append(e);
        const show = (sel: string, text: string) => {
          const n = e.querySelector(sel)!;
          n.textContent = text;
          n.classList.add("on");
        };
        const steps: [string, () => void][] = [
          ["$title[Server rules]", () => show("h4", "Server rules")],
          ["$description[Be kind. No spam.]", () => show("p", "Be kind. No spam.")],
          ["$color[#EB459E]", () => (e.style.borderLeftColor = "#EB459E")],
          ["$footer[Read before chatting]", () => show("small", "Read before chatting")],
        ];
        for (const [raw, apply] of steps) {
          if (!(await line(raw))) return;
          apply();
          await sleep(380);
        }
      },
      1: async () => {
        const body = await botReply();
        if (!body) return;
        const wrap = el("div", { className: "cvwrap" });
        const cv = el("canvas", { className: "cv", width: 520, height: 190 });
        const tag = el("em", { textContent: "drawing…" });
        wrap.append(cv, tag);
        body.append(wrap);
        const s = { bg: 0, av: 0, name: 0, pct: 0 };
        const g = cv.getContext("2d")!;
        const draw = () => {
          g.clearRect(0, 0, 520, 190);
          if (!s.bg) return;
          g.fillStyle = "#1a1d33";
          g.beginPath();
          g.roundRect(0, 0, 520, 190, 18);
          g.fill();
          if (s.av) {
            g.save();
            g.globalAlpha = s.av;
            g.beginPath();
            g.arc(88, 95, 64, 0, 7);
            g.clip();
            g.fillStyle = "#5865f2";
            g.fillRect(24, 31, 128, 128);
            if (logo.complete) g.drawImage(logo, 24, 31, 128, 128);
            g.restore();
          }
          if (s.name) {
            g.globalAlpha = s.name;
            g.fillStyle = "#fff";
            g.font = "700 34px sans-serif";
            g.textBaseline = "top";
            g.fillText("Username", 176, 40);
            g.fillStyle = "#8b95ff";
            g.font = "500 20px sans-serif";
            g.fillText("Level 12", 176, 84);
            g.globalAlpha = 1;
          }
          if (s.pct) {
            g.fillStyle = "#2c2f4d";
            g.beginPath();
            g.roundRect(176, 128, 320, 22, 11);
            g.fill();
            g.fillStyle = "#5865f2";
            g.beginPath();
            g.roundRect(176, 128, Math.max(22, (320 * s.pct) / 100), 22, 11);
            g.fill();
          }
        };
        const steps: [string, () => Promise<void> | void][] = [
          ["$canvasCreate[card;520;190;#1a1d33]", () => ((s.bg = 1), cv.classList.add("on"), draw())],
          ["$canvasAvatar[card;$authorID;24;31;128]", () => tween(0, 1, 500, (v) => ((s.av = v), draw()))],
          ["$canvasText[card;$username;176;40;34;#fff]", () => tween(0, 1, 400, (v) => ((s.name = v), draw()))],
          ["$canvasProgressBar[card;176;128;320;22;68;#5865F2]", () => tween(0, 68, 900, (v) => ((s.pct = v), draw()))],
          ["$canvasAttach[card;rank.png]", () => ((tag.textContent = "rank.png"), tag.classList.add("on"))],
        ];
        for (const [raw, apply] of steps) {
          if (!(await line(raw))) return;
          await apply();
          await sleep(300);
        }
      },
      2: async () => {
        const body = await botReply();
        if (!body) return;
        const c = el("div", { className: "cmp", innerHTML: '<h4></h4><hr><div class="row"></div>' });
        body.append(c);
        const row = c.querySelector(".row")!;
        const steps: [string, () => void][] = [
          ["$addContainer[shop;#5865F2]", () => c.classList.add("on")],
          ["$addTextDisplay[## Item shop;shop]", () => (c.querySelector("h4")!.textContent = "Item shop")],
          ["$addSeparator[true;small;shop]", () => c.querySelector("hr")!.classList.add("on")],
          ["$addActionRow[row;shop]", () => {}],
          ["$addButtonCV2[buy;Buy;success;false;;row]", () => row.append(el("span", { textContent: "Buy" }))],
          ["$addButtonCV2[info;Info;secondary;false;;row]", () => row.append(el("span", { className: "alt", textContent: "Info" }))],
        ];
        for (const [raw, apply] of steps) {
          if (!(await line(raw))) return;
          apply();
          await sleep(320);
        }
      },
    };

    ctx.code.innerHTML = `<span class="tab">${sc.file}</span>`;
    ctx.feed.replaceChildren();
    ctx.composer.textContent = "";
    ctx.composer.classList.add("empty");
    (async () => {
      const t0 = Date.now();
      if (!(await say(sc.cmd))) return;
      await scenes[scene]();
      if (!alive()) return;
      ctx.code.querySelector(".caret")?.remove();
      if (still) return;
      await sleep(Math.max(1500, TOTAL - (Date.now() - t0)));
      if (alive()) setScene((scene + 1) % SCENES.length);
    })();
    return () => {
      dead = true;
    };
  }, [scene, nonce, visible]);

  const sc = SCENES[scene];
  return (
    <div ref={boxRef}>
      <div className="duo" aria-label="Animated example of BDFD code building a Discord message">
        <motion.div
          className="win w-code"
          style={{ y: yCode }}
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="wbar"><i /><i /><i /></div>
          <div className="code" ref={codeRef} />
        </motion.div>
        <motion.div
          className="win w-chat"
          style={{ y: yChat }}
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.75, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="chat">
            <div className="chan"><span>#</span> general</div>
            <div className="feed" ref={feedRef} />
            <div className="composer empty" ref={compRef} />
          </div>
        </motion.div>
      </div>
      <div className="scenes">
        {SCENES.map((s, i) => (
          <button
            key={s.label + (i === scene ? nonce : 0)}
            type="button"
            aria-pressed={i === scene}
            style={{ ["--dur" as string]: TOTAL + "ms" }}
            onClick={() => (i === scene ? setNonce((n) => n + 1) : setScene(i))}
          >
            {s.label}
          </button>
        ))}
        <a href={sc.href}>Open {sc.name} →</a>
      </div>
    </div>
  );
}
