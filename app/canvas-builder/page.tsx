import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("canvas-builder");

export default function CanvasBuilderPage() {
  return (
    <Page
      kind="tool"
      slug="canvas-builder"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&family=Geist+Mono:wght@400;500&family=Orbitron:wght@600&display=swap",
        "/tools/css/canvas-builder.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="plain"
      scripts={[{ src: "/dist/tools/ts/canvas-builder.js" }]}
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
                  d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
                />
              </svg>
            </div>
            <div>
              <p className="bdt-label">{"// tool 04 of 09"}</p>
              <SplitTitle
                className="dark-text text-2xl font-black text-white tracking-tight bdt-title"
                text="Canvas Builder"
                aria-label="Canvas Builder"
                last
              />
              <p className="text-gray-400 text-sm mt-1">
                Design BDFD canvas pictures visually with boxes, text, avatars, images and progress bars,
                drag them into place, then copy your BDFD code.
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
          <span className="bdt-index" aria-hidden="true">04</span>
        </div>
      </div>
      <main>
        <div className="layout">
          <div>
            <div className="callout fu fd1 scroll-fade">
              <strong>How it works:</strong>
              {" "}Set up the{" "}
              <strong>Canvas</strong>
              {" "}first, then add{" "}
              <strong>Layers</strong>
              {" "}and drag them around the preview. Layers are drawn from top to bottom of the list, so later
              ones cover earlier ones. Drag a layer by its handle to reorder it. Canvas functions need{" "}
              <strong>BDScript 2</strong>
              .
            </div>
            <p
              style={{ fontSize: "0.7rem", color: "var(--text3)", marginBottom: "0.75rem", marginTop: "-0.5rem" }}
            >
              <svg
                style={{ display: "inline", verticalAlign: "-0.1em", marginRight: "0.25rem" }}
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              {" "}Your work is auto-saved locally.
            </p>
            <div className="card fu fd2">
              <div className="card-hdr">
                <span className="card-hdr-title">Canvas</span>
              </div>
              <div className="card-body">
                <div id="canvas-fields" className="fields" />
              </div>
            </div>
            <div className="action-bar fu fd1" id="add-bar">
              <button className="btn btn-ghost" id="clear-btn">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                </svg>
                {" "}Clear All
              </button>
              {" "}
              <button className="btn btn-ghost" id="example-btn">Load Example</button>
              <div style={{ flex: "1" }} />
            </div>
            <div id="components-root" />
            <ul className="warnings" id="warnings" />
            <div className="card fu fd2">
              <div className="card-hdr">
                <span className="card-hdr-title">Measure Text</span>
              </div>
              <div className="card-body">
                <div className="g3">
                  <label className="field">
                    <span className="slabel">Text</span>
                    <input className="finput" id="measure-text" defaultValue="Level 12" />
                  </label>
                  {" "}
                  <label className="field">
                    <span className="slabel">Size</span>
                    <input className="finput" id="measure-size" defaultValue="32" />
                  </label>
                  {" "}
                  <label className="field">
                    <span className="slabel">Font</span>
                    <select className="finput" id="measure-font">
                      <option value="">regular</option>
                      <option>bold</option>
                      <option>orbitron</option>
                    </select>
                  </label>
                </div>
                <p className="hint" id="measure-result" />
                <textarea id="measure-code" className="out-area short" readOnly />
              </div>
            </div>
            <div className="card fu fd2">
              <div className="card-hdr">
                <span className="card-hdr-title">Output</span>
              </div>
              <div className="card-body">
                <button
                  className="btn btn-primary btn-full"
                  id="generate-btn"
                  style={{ marginBottom: "0.75rem" }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  {" "}Generate Canvas Code
                </button>
                <textarea
                  id="output-text"
                  className="out-area"
                  readOnly
                  placeholder="Your BDFD canvas code will appear here…"
                />
                <div
                  style={{ display: "flex", justifyContent: "flex-end", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.5rem" }}
                >
                  <button className="btn btn-ghost" id="save-preset">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                      <polyline points="17 21 17 13 7 13 7 21" />
                      <polyline points="7 3 7 8 15 8" />
                    </svg>
                    {" "}Save Preset
                  </button>
                  {" "}
                  <button className="btn btn-ghost" id="load-preset">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M3 15v4c0 1.1.9 2 2 2h14a2 2 0 002-2v-4M17 8l-5-5-5 5M12 3v12" />
                    </svg>
                    {" "}Load Preset
                  </button>
                  {" "}
                  <button className="btn btn-ghost" id="copy-output">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                    </svg>
                    {" "}Copy Output
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="right-panel fu fd2">
            <div className="card">
              <div className="card-hdr">
                <span className="card-hdr-title">Live Preview</span>
              </div>
              <div className="card-body">
                <div className="preview-wrap">
                  <div className="preview-msg">
                    <img
                      className="preview-avatar"
                      src="https://scrobbler.netlify.app/assets/images/scrobbler_logo.png"
                      data-onerror="this.style.display = 'none'"
                      alt=""
                      style={{ borderRadius: "50%" }}
                    />
                    <div className="preview-content">
                      <div className="preview-meta">
                        <span className="preview-name">scrobbler</span>
                        {" "}
                        <span className="preview-badge">BOT</span>
                        {" "}
                        <span className="preview-time">Today at 12:00 PM</span>
                      </div>
                      <div className="stage">
                        <canvas id="preview" />
                        {" "}
                        <canvas id="handles" aria-label="Canvas preview, drag to move layers" />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="hint">
                  Drag layers to move them. The preview is a close estimate, especially for text.
                </p>
              </div>
            </div>
            <div className="card" style={{ marginTop: "0.875rem" }}>
              <div className="card-hdr">
                <span className="card-hdr-title">Syntax Reference</span>
              </div>
              <div className="card-body" style={{ overflowX: "auto" }}>
                <table className="param-table">
                  <tbody>
                    <tr>
                      <th>Function</th>
                      <th>Parameters</th>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasCreate.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasCreate
                        </a>
                      </td>
                      <td>id;width;height;color?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasRect.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasRect
                        </a>
                      </td>
                      <td>id;x;y;width;height;color;radius?;opacity?;border?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasCircle.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasCircle
                        </a>
                      </td>
                      <td>id;x;y;radius;color;opacity?;border?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasGradient.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasGradient
                        </a>
                      </td>
                      <td>id;x;y;width;height;from;to;direction?;radius?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasLine.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasLine
                        </a>
                      </td>
                      <td>id;x1;y1;x2;y2;color;width?;opacity?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasProgressBar.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasProgressBar
                        </a>
                      </td>
                      <td>id;x;y;width;height;percent;color;background?;radius?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasText.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasText
                        </a>
                      </td>
                      <td>id;text;x;y;size;color?;align?;maxWidth?;font?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasWrapText.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasWrapText
                        </a>
                      </td>
                      <td>id;text;x;y;width;size;color?;align?;maxLines?;font?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasMeasureText.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasMeasureText
                        </a>
                      </td>
                      <td>text;size;font?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasImage.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasImage
                        </a>
                      </td>
                      <td>id;url;x;y;width;height;radius?;fit?;opacity?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasAvatar.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasAvatar
                        </a>
                      </td>
                      <td>id;userID;x;y;size;shape?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasEmoji.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasEmoji
                        </a>
                      </td>
                      <td>id;emoji;x;y;size</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasBlur.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasBlur
                        </a>
                      </td>
                      <td>id;amount?</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://reddragonstoe.github.io/bdfd-wiki-preview/bdscript/canvasAttach.html"
                          target="_blank"
                          rel="noopener"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                        >
                          $canvasAttach
                        </a>
                      </td>
                      <td>id;fileName?</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="overlay" id="preset-modal">
        <div className="modal" style={{ width: "500px", maxWidth: "90%" }}>
          <button className="modal-close" id="close-preset-modal">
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
          <h3>Manage Presets</h3>
          <div id="preset-list" style={{ maxHeight: "50vh", overflowY: "auto", scrollbarWidth: "thin" }} />
          <p
            id="no-presets"
            style={{ fontSize: "0.8rem", color: "var(--text3)", textAlign: "center", padding: "2rem 0", display: "none" }}
          >
            No presets saved yet.
          </p>
        </div>
      </div>
      <div className="overlay" id="save-preset-modal">
        <div className="modal" style={{ width: "380px" }}>
          <button className="modal-close" id="close-save-preset-modal">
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
          <h3>Save Preset</h3>
          <div style={{ marginBottom: "1rem" }}>
            <span
              style={{ fontSize: "0.6875rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.07em", color: "var(--text3)", display: "block", marginBottom: "0.5rem" }}
            >
              Preset Name
            </span>
            {" "}
            <input
              type="text"
              id="preset-name-input"
              className="finput"
              placeholder="Enter preset name..."
              style={{ width: "100%" }}
            />
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
            <button className="btn btn-ghost" id="cancel-save-preset">Cancel</button>
            {" "}
            <button className="btn btn-primary" id="confirm-save-preset">Save</button>
          </div>
        </div>
      </div>
    </Page>
  );
}
