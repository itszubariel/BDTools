import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("embed-builder");

export default function EmbedBuilderPage() {
  return (
    <Page
      kind="tool"
      slug="embed-builder"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&family=Geist+Mono:wght@400;500&display=swap",
        "/tools/css/embed-builder.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="plain"
      scripts={[{ src: "/dist/tools/ts/embed-builder.js" }]}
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
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <div>
              <p className="bdt-label">{"// tool 01 of 09"}</p>
              <SplitTitle
                className="dark-text text-2xl font-black text-white tracking-tight dt bdt-title"
                text="Embed Builder"
                aria-label="Embed Builder (Supports Components)"
                last
              >
                <span className="text-sm font-normal text-gray-500">(Supports Components)</span>
              </SplitTitle>
              <p className="text-gray-400 text-sm mt-1 dt2">
                Make Embed codes using simple fillouts. Fill out the fields below and click "Generate Embed"
                to create your BDFD embed code.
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
          <span className="bdt-index" aria-hidden="true">01</span>
        </div>
      </div>
      <main>
        <div className="layout">
          <div>
            <div className="action-bar fu fd1 scroll-fade">
              <button className="btn btn-ghost" id="clear-input">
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
              <div style={{ flex: "1" }} />
              <button className="btn btn-ghost" id="add-field-btn">+ Field</button>
              {" "}
              <button className="btn btn-ghost" id="add-button-btn">+ Button</button>
              {" "}
              <button className="btn btn-ghost" id="add-selectmenu-btn">
                + Select Menu
              </button>
              {" "}
              <button className="btn btn-ghost" id="add-modal-btn">+ Modal</button>
            </div>
            <p
              style={{ fontSize: "0.7rem", color: "var(--text3)", marginBottom: "0.75rem", marginTop: "-0.375rem" }}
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
            <div className="card fu fd1">
              <div className="card-hdr">
                <span className="card-hdr-title">Author</span>
              </div>
              <div className="card-body">
                <div className="g3">
                  <div className="section">
                    <span className="slabel">Name</span>
                    <input id="author-input" className="finput" placeholder="Author name" />
                  </div>
                  <div className="section">
                    <span className="slabel">Icon URL</span>
                    <input id="author-icon-input" className="finput" placeholder="https://…" />
                  </div>
                  <div className="section">
                    <span className="slabel">Author URL</span>
                    <input id="author-url-input" className="finput" placeholder="https://…" />
                  </div>
                </div>
              </div>
            </div>
            <div className="card fu fd1">
              <div className="card-hdr">
                <span className="card-hdr-title">Content</span>
              </div>
              <div className="card-body">
                <div className="g2" style={{ marginBottom: "0.625rem" }}>
                  <div className="section">
                    <span className="slabel">Title</span>
                    <input id="title-input" className="finput" placeholder="Embed title" />
                  </div>
                  <div className="section">
                    <span className="slabel">Title URL</span>
                    <input id="title-url-input" className="finput" placeholder="https://…" />
                  </div>
                </div>
                <div className="section">
                  <span className="slabel">Description</span>
                  <textarea
                    id="description-input"
                    className="finput"
                    rows={4}
                    placeholder="Embed description…"
                  />
                </div>
              </div>
            </div>
            <div className="card fu fd1">
              <div className="card-hdr">
                <span className="card-hdr-title">
                  Media &amp; Style
                </span>
              </div>
              <div className="card-body">
                <div className="g3">
                  <div className="section">
                    <span className="slabel">Thumbnail URL</span>
                    <input id="thumbnail-input" className="finput" placeholder="https://…" />
                  </div>
                  <div className="section">
                    <span className="slabel">Image URL</span>
                    <input id="image-input" className="finput" placeholder="https://…" />
                  </div>
                  <div className="section">
                    <span className="slabel">Colour (hex)</span>
                    <input id="color-input" className="finput" placeholder="#5865F2" />
                  </div>
                </div>
              </div>
            </div>
            <div className="card fu fd1">
              <div className="card-hdr">
                <span className="card-hdr-title">Footer</span>
              </div>
              <div className="card-body">
                <div className="g2">
                  <div className="section">
                    <span className="slabel">Footer Text</span>
                    <input id="footer-input" className="finput" placeholder="Footer text" />
                  </div>
                  <div className="section">
                    <span className="slabel">Footer Icon URL</span>
                    <input id="footer-icon-input" className="finput" placeholder="https://…" />
                  </div>
                </div>
                <div style={{ marginTop: "0.625rem" }}>
                  <label className="chk">
                    <input type="checkbox" id="timestamp-input" />
                    <span>Add Timestamp</span>
                  </label>
                </div>
              </div>
            </div>
            <div id="fields-container" />
            <div id="buttons-container" />
            <div id="selects-container" />
            <div id="modals-container" />
            <div className="card fu fd2">
              <div className="card-hdr">
                <span className="card-hdr-title">Output</span>
              </div>
              <div className="card-body">
                <button
                  className="btn btn-primary btn-full"
                  id="replace-btn"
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
                  {" "}Generate Embed Code
                </button>
                <textarea
                  id="output-text"
                  className="out-area"
                  readOnly
                  placeholder="Your BDFD embed code will appear here…"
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
                  <div id="embed-preview" />
                </div>
                <p
                  style={{ fontSize: "0.7rem", color: "var(--text3)", marginTop: "0.5rem", lineHeight: "1.4" }}
                >
                  Press Generate to refresh components &amp; fields in the preview.
                </p>
              </div>
            </div>
            <div className="card" style={{ marginTop: "0.875rem" }}>
              <div className="card-hdr">
                <span className="card-hdr-title">Parameter Reference</span>
              </div>
              <div className="card-body" style={{ overflowX: "auto" }}>
                <table className="param-table">
                  <tbody>
                    <tr>
                      <th>Param</th>
                      <th>Type</th>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/author.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Author Name
                        </a>
                      </td>
                      <td>String, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/authorIcon.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Author Icon URL
                        </a>
                      </td>
                      <td>URL, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/authorURL.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Author URL
                        </a>
                      </td>
                      <td>URL, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/title.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Title
                        </a>
                      </td>
                      <td>String, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/embeddedURL.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Title URL
                        </a>
                      </td>
                      <td>URL, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/description.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Description
                        </a>
                      </td>
                      <td>String, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/thumbnail.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Thumbnail URL
                        </a>
                      </td>
                      <td>URL, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/image.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Image URL
                        </a>
                      </td>
                      <td>URL, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/color.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Color
                        </a>
                      </td>
                      <td>Hex/int, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/footer.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Footer Text
                        </a>
                      </td>
                      <td>String, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/footerIcon.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Footer Icon URL
                        </a>
                      </td>
                      <td>URL, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/addTimestamp.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Timestamp
                        </a>
                      </td>
                      <td>Boolean, yes / no</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/addField.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Field Name
                        </a>
                      </td>
                      <td>String, required (per field)</td>
                    </tr>
                    <tr>
                      <td>Field Value</td>
                      <td>String, required (per field)</td>
                    </tr>
                    <tr>
                      <td>Field Inline</td>
                      <td>Boolean, yes / no</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/addButton.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Button ID / URL
                        </a>
                      </td>
                      <td>String / URL, required (per button)</td>
                    </tr>
                    <tr>
                      <td>Button Label</td>
                      <td>String, required</td>
                    </tr>
                    <tr>
                      <td>Button Style</td>
                      <td>Enum (primary, secondary, success, danger, link)</td>
                    </tr>
                    <tr>
                      <td>Button Emoji</td>
                      <td>String, optional</td>
                    </tr>
                    <tr>
                      <td>Button Message ID</td>
                      <td>Snowflake, optional</td>
                    </tr>
                    <tr>
                      <td>Button New Row</td>
                      <td>Boolean, yes / no</td>
                    </tr>
                    <tr>
                      <td>Button Disabled</td>
                      <td>Boolean, yes / no</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/newSelectMenu.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Select Menu ID
                        </a>
                      </td>
                      <td>String, required</td>
                    </tr>
                    <tr>
                      <td>Select Menu Min</td>
                      <td>Integer</td>
                    </tr>
                    <tr>
                      <td>Select Menu Max</td>
                      <td>Integer</td>
                    </tr>
                    <tr>
                      <td>Select Menu Placeholder</td>
                      <td>String, optional</td>
                    </tr>
                    <tr>
                      <td>Select Menu Message ID</td>
                      <td>Snowflake, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/addSelectMenuOption.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Select Option ID
                        </a>
                      </td>
                      <td>String, required (must match menu ID)</td>
                    </tr>
                    <tr>
                      <td>Select Option Label</td>
                      <td>String, required</td>
                    </tr>
                    <tr>
                      <td>Select Option Value</td>
                      <td>String, required</td>
                    </tr>
                    <tr>
                      <td>Select Option Description</td>
                      <td>String, required</td>
                    </tr>
                    <tr>
                      <td>Select Option Emoji</td>
                      <td>String, optional</td>
                    </tr>
                    <tr>
                      <td>Select Option Default</td>
                      <td>Boolean, yes / no</td>
                    </tr>
                    <tr>
                      <td>Select Option Message ID</td>
                      <td>Snowflake, optional</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/newModal.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Modal ID
                        </a>
                      </td>
                      <td>String, required</td>
                    </tr>
                    <tr>
                      <td>Modal Title</td>
                      <td>String, required</td>
                    </tr>
                    <tr>
                      <td>
                        <a
                          href="https://wiki.botdesignerdiscord.com/bdscript/addTextInput.html"
                          target="_blank"
                          style={{ color: "var(--accent)", textDecoration: "none" }}
                          data-onmouseover="this.style.textDecoration = 'underline'"
                          data-onmouseout="this.style.textDecoration = 'none'"
                        >
                          Text Input ID
                        </a>
                      </td>
                      <td>String, required</td>
                    </tr>
                    <tr>
                      <td>Text Input Style</td>
                      <td>Enum (short / paragraph)</td>
                    </tr>
                    <tr>
                      <td>Text Input Label</td>
                      <td>String, required</td>
                    </tr>
                    <tr>
                      <td>Text Input Min Length</td>
                      <td>Integer</td>
                    </tr>
                    <tr>
                      <td>Text Input Max Length</td>
                      <td>Integer</td>
                    </tr>
                    <tr>
                      <td>Text Input Required</td>
                      <td>Boolean, yes / no</td>
                    </tr>
                    <tr>
                      <td>Text Input Default Value</td>
                      <td>String, optional</td>
                    </tr>
                    <tr>
                      <td>Text Input Placeholder</td>
                      <td>String, optional</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="overlay" id="preset-modal">
        <div className="preset-modal-box" style={{ width: "500px", maxWidth: "90%" }}>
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
        <div className="preset-modal-box" style={{ width: "380px" }}>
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
