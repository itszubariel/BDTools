"use client";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

const TEXT = "BDFD code is a maze of brackets and semicolons. We turn it into something you can actually see, click and copy.";

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(p, range, [0.14, 1]);
  const y = useTransform(p, range, [10, 0]);
  const hot = w.startsWith("brackets") || w.startsWith("semicolons.") || w.startsWith("see,") || w.startsWith("copy.");
  return (
    <>
      <motion.span style={{ opacity: o, y }} className={"mw" + (hot ? " hot" : "")}>
        {w}
      </motion.span>{" "}
    </>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const words = TEXT.split(" ");
  return (
    <section ref={ref} className="manifesto">
      <div className="wrap">
        <p>
          {words.map((w, i) => (
            <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1.5) / words.length]} />
          ))}
        </p>
      </div>
    </section>
  );
}
