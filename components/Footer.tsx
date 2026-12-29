"use client";
import { usePathname } from "next/navigation";
import { docs, game, guides, tools } from "@/lib/data";

const big = ["/", "/contact", "/docs", "/tos", "/privacy"];

export default function Footer() {
  const path = usePathname();
  const full = big.includes(path.replace(/\/$/, "") || "/");
  if (!full) {
    return (
      <footer className="sh-footer sh-footer-short">
        <div className="sh-wrap">
          <span>
            © 2026 BDTools, grown at{" "}
            <a href="https://zerogrove.com" target="_blank" rel="noopener" style={{ color: "inherit" }}>
              Zerogrove
            </a>
            . Not affiliated with BDFD directly.
          </span>
          <div className="sh-foot-links">
            <a href="/tos">Terms of Service</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="sh-footer">
      <div className="sh-wrap">
        <div className="sh-foot-top">
          <div className="sh-foot-brand">
            <a className="sh-brand" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/bdtools_christmas.png" alt="" />
              BDTools
            </a>
            <p>Free tools, guides and an API for people building Discord bots with BDFD.</p>
            <a className="sh-foot-play" href={game.href}>
              Play {game.title}
            </a>
            <a className="sh-foot-gh" href="https://github.com/itszubariel/BDTools" target="_blank" rel="noopener">
              GitHub ↗
            </a>
          </div>
          <nav className="sh-foot-col" aria-label="Tools">
            <h4>Tools</h4>
            {tools.map((t) => (
              <a key={t.href} href={t.href}>
                {t.title}
              </a>
            ))}
          </nav>
          <nav className="sh-foot-col" aria-label="Guides">
            <h4>Guides</h4>
            {guides.map((g) => (
              <a key={g.slug} href={"https://guides.bdtools.xyz/" + g.slug + "/"}>
                {g.title}
              </a>
            ))}
          </nav>
          <nav className="sh-foot-col" aria-label="API Docs">
            <h4>API Docs</h4>
            {docs.map(([s, n]) => (
              <a key={s} href={"/docs/" + s}>
                {n}
              </a>
            ))}
          </nav>
        </div>
        <div className="sh-foot-word" aria-hidden="true">
          BDTools
        </div>
        <div className="sh-foot-bottom">
          <span>
            © 2026 BDTools, grown at{" "}
            <a href="https://zerogrove.com" target="_blank" rel="noopener" style={{ color: "inherit" }}>
              Zerogrove
            </a>
            . Not affiliated with BDFD directly.
          </span>
          <div className="sh-foot-links">
            <a href="/tos">Terms of Service</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
