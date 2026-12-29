"use client";
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from "motion/react";
import { useRef, useState } from "react";

const steps = [
  { n: "01", t: "Design it", d: "Drag, type and pick colours in a builder. The preview updates as you go." },
  { n: "02", t: "Copy the code", d: "One click gives you clean BDFD with everything escaped for you." },
  { n: "03", t: "Paste it in", d: "Drop it into your command and run it. That is the whole workflow." },
];

function Panel({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="pp">
        <div className="pp-bar"><span /><span /><span /></div>
        <div className="pp-row"><b>Title</b><div className="pp-in"><motion.em initial={{ width: 0 }} animate={{ width: "70%" }} transition={{ duration: 0.9 }} /></div></div>
        <div className="pp-row"><b>Color</b><div className="pp-sw">{["#5865f2", "#3ddc97", "#f0b429", "#eb459e"].map((c, k) => <motion.i key={c} style={{ background: c }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + k * 0.1, type: "spring" }} />)}</div></div>
        <div className="pp-row"><b>Footer</b><div className="pp-in"><motion.em initial={{ width: 0 }} animate={{ width: "42%" }} transition={{ duration: 0.9, delay: 0.4 }} /></div></div>
      </div>
    );
  if (i === 1)
    return (
      <div className="pp code-pp">
        <div className="pp-bar"><span /><span /><span /></div>
        {["$title[Server rules]", "$description[Be kind.]", "$color[#5865F2]"].map((l, k) => (
          <motion.div key={l} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: k * 0.15 }}>
            <span className="f">{l.split("[")[0]}</span>[{l.split("[")[1]}
          </motion.div>
        ))}
        <motion.div className="copy" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.7, type: "spring" }}>Copied ✓</motion.div>
      </div>
    );
  return (
    <div className="pp chat-pp">
      <div className="pp-bar"><span /><span /><span /></div>
      <motion.div className="pp-msg" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        <u>Y</u><div><strong>you</strong><p>!rules</p></div>
      </motion.div>
      <motion.div className="pp-msg" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/bdtools_christmas.png" alt="" />
        <div><strong>BDTools <span>BOT</span></strong><div className="pp-embed"><h5>Server rules</h5><p>Be kind.</p></div></div>
      </motion.div>
    </div>
  );
}

export default function Pipeline() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(2, Math.floor(v * 3 - 0.001 + 0.0001))));
  return (
    <section ref={ref} className="pipeline" id="how">
      <div className="pipe-stick">
        <div className="wrap pipe-grid">
          <div>
            <h2>Three steps. That is it.</h2>
            <ol>
              {steps.map((s, i) => (
                <li key={s.n} className={i === active ? "on" : i < active ? "done" : ""}>
                  <span>{s.n}</span>
                  <div><h3>{s.t}</h3><p>{s.d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="pipe-win">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 24, rotateX: -12 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -24, rotateX: 12 }} transition={{ duration: 0.4 }}>
                <Panel i={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
