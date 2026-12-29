import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("escaper");

export default function EscaperPage() {
  return (
    <Page
      kind="tool"
      slug="escaper"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&family=Geist+Mono:wght@400;500&display=swap",
        "/tools/css/escaper.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="plain"
      scripts={[{ src: "/dist/tools/ts/escaper.js" }]}
    >
      <div hidden data-shell-stubs="">
        <span id="tog" className="tog-track on" />
      </div>
      <div id="ldr">
        <img src="https://bdtools.xyz/images/bdtools_christmas.png" alt="" />
        <p id="ldrtxt">Loading</p>
      </div>
      <div id="toasts" />
      <div className="lowerNav border-b border-[#1e2130]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fu">
          <div className="flex items-start gap-4">
            <div
              className="w-11 h-11 rounded-xl bg-[#5865F2]/10 border border-[#5865F2]/20 flex items-center justify-center flex-shrink-0 bdt-hide"
            >
              <svg className="w-5 h-5 text-[#5865F2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <div>
              <p className="bdt-label">{"// tool 07 of 09"}</p>
              <SplitTitle
                className="dark-text text-2xl font-black tracking-tight bdt-title"
                text="Character Escaper"
                aria-label="Character Escaper"
                last
              />
              <p className="text-gray-400 text-sm mt-1">
                Escape or unescape special characters in your BDFD scripts. This tool works both ways!
              </p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                <span className="tag">Typescript</span>
                {" "}
                <span className="tag">HTML</span>
                {" "}
                <span className="tag">Tailwind CSS</span>
              </div>
            </div>
          </div>
          <span className="bdt-index" aria-hidden="true">07</span>
        </div>
      </div>
      <main>
        <div className="toolbar fu fd1 scroll-fade">
          <span className="toolbar-label">Escape Rules:</span>
          <div className="rule-row">
            <div className="rule-chip rule-select" data-from="$" data-a={"%{DOL}%"} data-b="$$c[]">
              <span className="from">$</span>
              {" "}
              <span className="arr">→</span>
              <select className="rule-choice" defaultValue="b">
                <option value="a">
                  %&#123;DOL&#125;%
                </option>
                <option value="b">$$c[]</option>
              </select>
            </div>
            <div className="rule-chip rule-select" data-from=";" data-a={"\\;"} data-b={"%{-SEMICOL-}%"}>
              <span className="from">;</span>
              {" "}
              <span className="arr">→</span>
              <select className="rule-choice">
                <option value="a">\;</option>
                <option value="b">
                  %&#123;-SEMICOL-&#125;%
                </option>
              </select>
            </div>
            <div className="rule-chip rule-select" data-from="]" data-a={"\\]"} data-b="%ESCAPED%">
              <span className="from">]</span>
              {" "}
              <span className="arr">→</span>
              <select className="rule-choice">
                <option value="a">\]</option>
                <option value="b">%ESCAPED%</option>
              </select>
            </div>
            <div className="rule-chip rule-select" data-from={"\\\\"}>
              <span className="from">\</span>
              {" "}
              <span className="arr">→</span>
              {" "}
              <span className="to">\\</span>
            </div>
          </div>
        </div>
        <div className="g2 fu fd1">
          <div className="card">
            <div className="card-hdr">
              <span className="card-hdr-title">Input</span>
              {" "}
              <button className="icon-btn" id="clear-input" title="Clear">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
              </button>
            </div>
            <div className="card-body">
              <textarea id="input-text" className="code-area" placeholder="Paste your BDFD code here…" />
            </div>
          </div>
          <div className="card">
            <div className="card-hdr">
              <span className="card-hdr-title">Output</span>
              {" "}
              <button className="icon-btn" id="copy-output" title="Copy">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                </svg>
              </button>
            </div>
            <div className="card-body">
              <textarea
                id="output-text"
                className="code-area"
                readOnly
                placeholder="Output will appear here…"
              />
            </div>
          </div>
        </div>
        <div
          style={{ marginTop: "1.5rem", textAlign: "center", display: "flex", justifyContent: "center", gap: "1rem" }}
          className="fu fd2"
        >
          <button className="btn btn-primary" id="replace-btn">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <polyline points="17 1 21 5 17 9" />
              <path d="M3 11V9a4 4 0 014-4h14" />
              <polyline points="7 23 3 19 7 15" />
              <path d="M21 13v2a4 4 0 01-4 4H3" />
            </svg>
            {" "}Escape Code
          </button>
          {" "}
          <button className="btn btn-primary" id="reverse-btn">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <polyline points="7 23 3 19 7 15" />
              <path d="M21 13V15A4 4 0 0117 19H3" />
              <polyline points="17 1 21 5 17 9" />
              <path d="M3 11V9a4 4 0 014-4h14" />
            </svg>
            {" "}Unescape Code
          </button>
        </div>
      </main>
    </Page>
  );
}
