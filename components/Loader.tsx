"use client";
import { useEffect, useState } from "react";

export default function Loader() {
  const [dots, setDots] = useState(0);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const tick = setInterval(() => setDots((d) => (d + 1) % 4), 350);
    let hide = 0;
    let remove = 0;
    const done = () => {
      hide = window.setTimeout(() => {
        setOut(true);
        remove = window.setTimeout(() => setGone(true), 400);
        clearInterval(tick);
      }, 900);
    };
    if (document.readyState === "complete") done();
    else addEventListener("load", done, { once: true });
    return () => {
      clearInterval(tick);
      clearTimeout(hide);
      clearTimeout(remove);
      removeEventListener("load", done);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={"sh-loader" + (out ? " out" : "")} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/bdtools_christmas.png" alt="" />
      <p>Loading{".".repeat(dots)}</p>
    </div>
  );
}
