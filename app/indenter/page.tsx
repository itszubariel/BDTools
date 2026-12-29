import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("indenter");

export default function IndenterPage() {
  return (
    <Page
      kind="tool"
      slug="indenter"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&family=Geist+Mono:wght@400;500&display=swap",
        "/tools/css/indenter.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="plain"
      scripts={[{ src: "/dist/tools/ts/indenter.js" }]}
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
                  d="M4 6h16M4 12h10M4 18h16"
                />
              </svg>
            </div>
            <div>
              <p className="bdt-label">{"// tool 06 of 09"}</p>
              <SplitTitle
                className="dark-text text-2xl font-black text-white tracking-tight bdt-title"
                text="Code Indenter"
                aria-label="Code Indenter"
                last
              />
              <p className="text-gray-400 text-sm mt-1 dark-text-2">
                Automatically indent and clean up your BDFD command scripts for better readability.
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
          <span className="bdt-index" aria-hidden="true">06</span>
        </div>
      </div>
      <main>
        <div className="toolbar fu fd1 scroll-fade">
          <label>Indent size:</label>
          <select id="indentSize" className="finput" defaultValue="4">
            <option value="2">2 spaces</option>
            <option value="4">4 spaces</option>
            <option value="tab">Tab</option>
          </select>
          <div style={{ flex: "1" }} />
          <button className="btn btn-primary" id="indent-btn">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="15" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            {" "}Indent Code
          </button>
          {" "}
          <button className="btn btn-ghost" id="clear-btn">Clear</button>
        </div>
        <div className="g2 fu fd1">
          <div className="card">
            <div className="card-hdr">
              <span className="card-hdr-title">Input</span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", padding: "0.2rem 0.5rem", borderRadius: "6px", background: "var(--bg3)", border: "1px solid var(--border)", fontSize: "0.6875rem", color: "var(--text3)", fontFamily: "var(--mono)", marginBottom: "0.25rem" }}
                >
                  {" "}
                  <span id="inlines" style={{ color: "var(--text)" }}>0</span>
                  {" "}
                </span>
              </div>
            </div>
            <div className="card-body">
              <textarea
                id="inputArea"
                className="code-area"
                placeholder="Paste your BDFD code here…"
                data-oninput="updateCount()"
              />
            </div>
          </div>
          <div className="card">
            <div className="card-hdr">
              <span className="card-hdr-title">Indented Output</span>
              {" "}
              <button className="icon-btn" id="copy-btn" title="Copy">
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
                id="outputArea"
                className="code-area"
                readOnly
                placeholder="Indented output will appear here…"
              />
            </div>
          </div>
        </div>
      </main>
    </Page>
  );
}
