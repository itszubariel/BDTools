"use client";
import { useEffect, useRef, useState } from "react";

const calls = [
  { tab: "function-check", url: "https://api.bdtools.xyz/function-check/sendmesage", pre: "$httpGet[", post: "]", res: '{\n  "matchedFunction": "$sendMessage",\n  "suggestedFunction": "$sendMessage[]",\n  "exact": false,\n  "confidence": "82%"\n}', ms: 41 },
  { tab: "permissions", url: "https://api.bdtools.xyz/permissions/decode", pre: "$httpPost[", post: ';{"bitfield":"14"}]', res: '{\n  "bitfield": "14",\n  "hex": "0xE",\n  "count": 3\n}', ms: 28 },
  { tab: "validate-word", url: "https://api.bdtools.xyz/validate-word?word=apple", pre: "$httpGet[", post: "]", res: '{\n  "valid": true,\n  "word": "apple",\n  "source": "wordlist"\n}', ms: 19 },
];

export default function ApiTerm() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(0);
  const [resLines, setResLines] = useState(0);
  const [visible, setVisible] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const c = calls[i];
  const full = c.pre + c.url + c.post;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dead = false;
    const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, still ? 0 : ms));
    setTyped(0);
    setResLines(0);
    (async () => {
      for (let n = 2; n <= full.length + 1; n += 2) {
        if (dead) return;
        setTyped(Math.min(n, full.length));
        await sleep(11);
      }
      await sleep(350);
      const lines = c.res.split("\n").length;
      for (let k = 1; k <= lines; k++) {
        if (dead) return;
        setResLines(k);
        await sleep(70);
      }
      if (still) return;
      await sleep(5200);
      if (!dead) setI((i + 1) % calls.length);
    })();
    return () => {
      dead = true;
    };
  }, [i, visible, full.length, c.res]);

  const shown = full.slice(0, typed);
  const s = c.pre.length;
  const e = s + c.url.length;
  const done = typed >= full.length;
  return (
    <div className="term" ref={box}>
      <div className="tbar" role="tablist">
        <i /><i /><i />
        {calls.map((t, n) => (
          <button key={t.tab} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)}>
            {t.tab}
          </button>
        ))}
        <span className={"st" + (resLines > 0 ? " on" : "")}>200 OK · {c.ms}ms</span>
      </div>
      <pre>
        {shown.slice(0, s)}
        <b>{shown.slice(s, e)}</b>
        {shown.slice(e)}
        {!done && <i className="caret" />}
        {resLines > 0 && <span className="res">{c.res.split("\n").slice(0, resLines).join("\n")}</span>}
      </pre>
    </div>
  );
}
