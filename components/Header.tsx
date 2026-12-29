"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { docs, game, guides, tools } from "@/lib/data";

const pages: [string, string, string][] = [
  ...tools.map((t): [string, string, string] => [t.title, t.href, "Tool"]),
  ...docs.map(([s, n]): [string, string, string] => [n + " API", "/docs/" + s, "Docs"]),
  ...guides.map((g): [string, string, string] => [g.title + " guide", "https://guides.bdtools.xyz/" + g.slug + "/", "Guide"]),
  [game.title, game.href, "Game"],
  ["Contact", "/contact", "Page"],
];

function toggleTheme() {
  const root = document.documentElement;
  const light = root.classList.toggle("light");
  root.classList.toggle("dark", !light);
  localStorage.setItem("theme", light ? "light" : "dark");
  localStorage.setItem("darkMode", light ? "disabled" : "enabled");
}

export default function Header() {
  const path = usePathname();
  const home = path === "/";
  const at = (hash: string) => (home ? hash : "/" + hash);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const [on, setOn] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const found = pages.filter(([n, , k]) => `${n} ${k}`.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const d = box.current!;
    if (open && !d.open) {
      setQ("");
      setOn(0);
      d.showModal();
      input.current?.focus();
    } else if (!open && d.open) d.close();
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    location.href = href;
  };

  return (
    <header className="sh-header" data-menu={menu ? "open" : undefined}>
      <div className="sh-wrap">
        <a className="sh-brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/bdtools_christmas.png" alt="" />
          BDTools
        </a>
        <div className="sh-links" role="navigation" aria-label="Main">
          <a href={at("#tools")}>Tools</a>
          <a href={at("#guides")}>Guides</a>
          <a href={at("#game")}>Game</a>
          <a href="/docs" aria-current={path.startsWith("/docs") ? "page" : undefined}>API Docs</a>
          <a href="/contact">Contact</a>
          <a href="https://github.com/itszubariel/BDTools">GitHub</a>
        </div>
        <button className="sh-btn" type="button" onClick={() => setOpen(true)}>
          Search <kbd>Ctrl K</kbd>
        </button>
        <button className="sh-btn sh-theme" type="button" id="sh-theme" onClick={toggleTheme} aria-label="Toggle light and dark theme">
          <svg className="moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          <svg className="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        </button>
        <button
          className="sh-btn sh-burger"
          type="button"
          aria-label="Menu"
          aria-expanded={menu}
          aria-controls="sh-menu"
          onClick={() => setMenu((m) => !m)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      <nav className="sh-menu" id="sh-menu" aria-label="Menu" onClick={() => setMenu(false)}>
        <a href={at("#tools")}>Tools</a>
        <a href={at("#guides")}>Guides</a>
        <a href={at("#game")}>Game</a>
        <a href="/docs" aria-current={path.startsWith("/docs") ? "page" : undefined}>API Docs</a>
        <a href="/contact">Contact</a>
        <a href="https://github.com/itszubariel/BDTools">GitHub</a>
      </nav>
      <dialog
        className="sh-palette"
        data-lenis-prevent
        ref={box}
        aria-label="Search BDTools"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === box.current && setOpen(false)}
      >
        <input
          ref={input}
          placeholder="Search tools, docs, guides…"
          autoComplete="off"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOn(0);
          }}
          onKeyDown={(e) => {
            if (!found.length) return;
            if (e.key === "ArrowDown") (e.preventDefault(), setOn((on + 1) % found.length));
            else if (e.key === "ArrowUp") (e.preventDefault(), setOn((on + found.length - 1) % found.length));
            else if (e.key === "Enter") go(found[on][1]);
          }}
        />
        <div className="sh-results">
          {found.map(([n, h, k], i) => (
            <a key={h} href={h} className={i === on ? "on" : ""} onMouseEnter={() => setOn(i)}>
              {n}
              <span>{k}</span>
            </a>
          ))}
          {!found.length && <p>No results</p>}
        </div>
      </dialog>
    </header>
  );
}
