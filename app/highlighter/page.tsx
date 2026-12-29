import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("highlighter");

export default function HighlighterPage() {
  return (
    <Page
      kind="tool"
      slug="highlighter"
      css={[
        "https://cdn.jsdelivr.net/npm/@simonwep/pickr/dist/themes/classic.min.css",
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&family=Geist+Mono:wght@400;500&display=swap",
        "/tools/css/highlighter.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="plain"
      scripts={[{ src: "https://cdn.jsdelivr.net/npm/@simonwep/pickr/dist/pickr.min.js" }, { src: "/dist/tools/ts/highlighter.js" }]}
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
        <div className="max-w-[1080px] mx-auto px-6 py-10 fu">
          <div className="flex items-start gap-4">
            <div
              className="w-11 h-11 flex-shrink-0 rounded-xl bg-[#5865F2]/10 border border-[#5865F2]/20 flex items-center justify-center bdt-hide"
            >
              <svg className="w-5 h-5 text-[#5865F2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                />
              </svg>
            </div>
            <div>
              <p className="bdt-label">{"// tool 05 of 09"}</p>
              <SplitTitle
                className="dark-text text-2xl font-black text-white tracking-tight dt bdt-title"
                text="Code Highlighter"
                aria-label="Code Highlighter"
                last
              />
              <p className="text-gray-400 text-sm mt-1 dt2">
                Highlight different functions and text using unique colors for a better BDFD coding
                experience.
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
          <span className="bdt-index" aria-hidden="true">05</span>
        </div>
      </div>
      <main>
        <div className="toolbar fu fd1 scroll-fade">
          <button className="btn btn-primary" id="add-function-btn">
            + Add Function
          </button>
          {" "}
          <button className="btn btn-ghost" id="import-theme-btn">
            ↑ Import Theme
          </button>
          <div style={{ flex: "1" }} />
          <button className="btn btn-danger" id="delete-all">Delete All</button>
          {" "}
          <button className="btn btn-primary" id="generate-code-btn">
            Generate JSON
          </button>
        </div>
        <div className="fn-grid fu fd1" id="functions-list" />
        <div className="card" style={{ marginTop: "1rem" }}>
          <div className="card-hdr">
            <span className="card-hdr-title">Generated JSON Output</span>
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
              style={{ minHeight: "180px" }}
              readOnly
              placeholder="Press 'Generate JSON' to build your theme output…"
            />
          </div>
        </div>
      </main>
      <div className="overlay" id="edit-modal">
        <div className="modal">
          <button className="modal-close" id="close-modal">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <h3>Edit Highlight</h3>
          <div style={{ marginBottom: "0.875rem" }}>
            <span
              style={{ fontSize: "0.6875rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--text3)", display: "block", marginBottom: "0.5rem" }}
            >
              Color
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div
                id="color-picker"
                style={{ width: "36px", height: "36px", borderRadius: "8px", cursor: "pointer", border: "1.5px solid var(--border2)" }}
              />
              <input
                type="text"
                id="hex-input"
                className="finput"
                style={{ width: "110px", fontFamily: "var(--mono)", textTransform: "uppercase" }}
                placeholder="#FFFFFF"
              />
            </div>
          </div>
          <div style={{ marginBottom: "0.875rem" }}>
            <span
              style={{ fontSize: "0.6875rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--text3)", display: "block", marginBottom: "0.5rem" }}
            >
              Style
            </span>
            <div className="style-row">
              <button className="style-btn" data-style="0">Normal</button>
              {" "}
              <button className="style-btn" data-style="2">Italic</button>
              {" "}
              <button className="style-btn" data-style="1">Bold</button>
              {" "}
              <button className="style-btn" data-style="3">Bold+Italic</button>
            </div>
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <span
              style={{ fontSize: "0.6875rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--text3)", display: "block", marginBottom: "0.5rem" }}
            >
              Preview
            </span>
            <div
              id="preview"
              style={{ padding: "0.625rem 0.875rem", background: "var(--bg)", border: "1.5px solid var(--border)", borderRadius: "var(--r)", fontFamily: "var(--mono)", fontSize: "0.875rem" }}
            >
              Sample Text
            </div>
          </div>
          <button className="btn btn-primary" id="save-settings" style={{ width: "100%" }}>
            Save Settings
          </button>
        </div>
      </div>
      <div className="overlay" id="delete-modal">
        <div className="modal">
          <h3>Confirm Deletion</h3>
          <p
            style={{ fontSize: "0.875rem", color: "var(--text2)", marginBottom: "1.25rem", lineHeight: "1.5" }}
          >
            Are you sure you want to delete this function highlight?
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <button className="btn btn-ghost" id="cancel-delete">Cancel</button>
            {" "}
            <button className="btn btn-danger" id="confirm-delete">Delete</button>
          </div>
        </div>
      </div>
      <div className="overlay" id="delete-all-modal">
        <div className="modal">
          <h3>Reset Theme</h3>
          <p
            style={{ fontSize: "0.875rem", color: "var(--text2)", marginBottom: "1.25rem", lineHeight: "1.5" }}
          >
            Delete the saved theme and reset to defaults? This cannot be undone.
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <button className="btn btn-ghost" id="cancel-delete-all">Cancel</button>
            {" "}
            <button className="btn btn-danger" id="confirm-delete-all">Reset</button>
          </div>
        </div>
      </div>
      <div className="overlay" id="add-function-overlay">
        <div className="modal" style={{ width: "420px" }}>
          <button className="modal-close" id="cancel-add-function">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <h3>Add Function</h3>
          <div style={{ position: "relative", marginBottom: "1rem" }}>
            <input
              type="text"
              id="function-search"
              className="finput"
              placeholder="Search functions (300+ available)…"
              style={{ width: "100%", paddingLeft: "2.25rem" }}
            />
            {" "}
            <svg
              style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", width: "16px", height: "16px", color: "var(--text3)" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <div
            id="function-list"
            style={{ maxHeight: "50vh", overflowY: "auto", scrollbarWidth: "thin", scrollbarColor: "var(--border2) var(--bg2)" }}
          />
        </div>
      </div>
      <div className="overlay" id="import-overlay">
        <div className="modal" style={{ width: "420px" }}>
          <button className="modal-close" id="cancel-import-btn">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <h3>Import JSON Theme</h3>
          <textarea
            id="import-theme-textarea"
            className="code-area"
            style={{ minHeight: "160px", marginBottom: "0.75rem" }}
            placeholder="Paste your JSON theme here…"
          />
          <p
            id="import-error-msg"
            style={{ fontSize: "0.8rem", color: "#f87171", marginBottom: "0.625rem", display: "none" }}
          />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <button className="btn btn-ghost" id="cancel-import-btn2">Cancel</button>
            {" "}
            <button className="btn btn-primary" id="apply-import-btn">
              Apply Theme
            </button>
          </div>
        </div>
      </div>
    </Page>
  );
}
