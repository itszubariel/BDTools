"use client";
import { useEffect, useRef, useState } from "react";

const GLYPHS = "$;[]{}#<>/\\_0123456789abcdef";

export default function Scramble({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const [out, setOut] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const go = () => {
      cancelAnimationFrame(raf);
      const t0 = performance.now();
      const dur = 700;
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        setOut(
          text
            .split("")
            .map((c, i) => (c === " " || k > (i + 1) / (text.length + 2) ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join(""),
        );
        if (k < 1) raf = requestAnimationFrame(tick);
        else setOut(text);
      };
      raf = requestAnimationFrame(tick);
    };
    const id = setTimeout(go, delay);
    return () => {
      clearTimeout(id);
      cancelAnimationFrame(raf);
    };
  }, [text, delay]);
  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}
