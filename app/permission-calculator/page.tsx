import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("permission-calculator");

export default function PermissionCalculatorPage() {
  return (
    <Page
      kind="tool"
      slug="permission-calculator"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&family=Geist+Mono:wght@400;500&display=swap",
        "/tools/css/permission-calc.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="plain"
      scripts={[{ src: "/dist/tools/ts/permission-calc.js" }]}
    >
      <div hidden data-shell-stubs="">
        <span id="themeToggle" className="tog-track on" />
      </div>
      <div id="ldr">
        <img src="https://bdtools.xyz/images/bdtools_christmas.png" alt="" />
        <p id="ldrtxt">Loading</p>
      </div>
      <div id="toasts" />
      <div className="lowerNav" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fu">
          <div className="flex items-start gap-4">
            <div
              style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(88, 101, 242, 0.1)", border: "1px solid rgba(88, 101, 242, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0" }}
              className="bdt-hide"
            >
              <svg
                style={{ width: "20px", height: "20px", color: "#5865f2" }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <div>
              <p className="bdt-label">{"// tool 08 of 09"}</p>
              <SplitTitle
                className="dark-text bdt-title"
                style={{ fontSize: "1.5rem", fontWeight: "900", color: "var(--text)", letterSpacing: "-0.03em" }}
                text="Permission Calculator"
                aria-label="Permission Calculator"
                last
              />
              <p style={{ color: "var(--text2)", fontSize: "0.875rem", marginTop: "4px" }}>
                Calculate Discord permission bitfield values for bot invite links or{" "}
                <code style={{ fontFamily: "var(--mono)", color: "#818cf8" }}>$botInvite</code>
                {" "}in BDFD. Toggle permissions to build the combined value.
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
          <span className="bdt-index" aria-hidden="true">08</span>
        </div>
      </div>
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-4 fu scroll-fade">
            <div className="flex flex-wrap items-center gap-2">
              <button
                data-onclick="enableAll()"
                style={{ padding: "6px 16px", fontSize: "0.75rem", fontWeight: "700", background: "var(--accent)", color: "#fff", borderRadius: "12px", border: "none", cursor: "pointer", transition: "background 0.15s" }}
                data-onmouseover="this.style.background = 'var(--accent-h)'"
                data-onmouseout="this.style.background = 'var(--accent)'"
              >
                Enable All
              </button>
              {" "}
              <button
                data-onclick="disableAll()"
                style={{ padding: "6px 16px", fontSize: "0.75rem", fontWeight: "600", background: "var(--bg3)", color: "var(--text2)", border: "1px solid var(--border2)", borderRadius: "12px", cursor: "pointer", transition: "background 0.15s" }}
                data-onmouseover="this.style.background = 'var(--bg4)'"
                data-onmouseout="this.style.background = 'var(--bg3)'"
              >
                Disable All
              </button>
              {" "}
              <input
                id="search"
                type="text"
                placeholder="Search permissions…"
                data-oninput="filterPerms(this.value)"
                style={{ marginLeft: "auto", width: "208px", padding: "6px 12px", fontSize: "0.75rem", borderRadius: "12px", background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)", outline: "none", transition: "border-color 0.15s", fontFamily: "var(--mono)" }}
                data-onfocus="this.style.borderColor = 'var(--accent)'"
                data-onblur="this.style.borderColor = 'var(--border)'"
              />
            </div>
            <div id="sections" className="space-y-3" />
          </div>
          <div className="space-y-4 fu" style={{ animationDelay: "0.06s" }}>
            <div
              style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "16px", padding: "20px", position: "sticky", top: "72px" }}
            >
              <p className="section-label" style={{ marginBottom: "16px" }}>
                Current Permission Value
              </p>
              <div style={{ marginBottom: "12px" }}>
                <label
                  style={{ display: "block", fontSize: "10px", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px", fontWeight: "600" }}
                >
                  Decimal
                </label>
                <div style={{ display: "flex", gap: "8px" }}>
                  <div
                    id="decVal"
                    className="val-box"
                    style={{ flex: "1", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "12px", padding: "10px 12px", color: "#818cf8", fontSize: "0.875rem", display: "flex", alignItems: "center", minHeight: "40px" }}
                  >
                    0
                  </div>
                  <button
                    data-onclick="copyEl('decVal')"
                    title="Copy"
                    style={{ padding: "8px", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: "12px", color: "var(--text3)", cursor: "pointer", transition: "all 0.15s", flexShrink: "0" }}
                    data-onmouseover={"\n                    this.style.background = 'var(--bg4)';\n                    this.style.color = 'var(--text)';\n                  "}
                    data-onmouseout={"\n                    this.style.background = 'var(--bg3)';\n                    this.style.color = 'var(--text3)';\n                  "}
                  >
                    <svg
                      style={{ width: "16px", height: "16px" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div style={{ marginBottom: "16px" }}>
                <label
                  style={{ display: "block", fontSize: "10px", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px", fontWeight: "600" }}
                >
                  Hexadecimal
                </label>
                <div style={{ display: "flex", gap: "8px" }}>
                  <div
                    id="hexVal"
                    className="val-box"
                    style={{ flex: "1", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "12px", padding: "10px 12px", color: "#a78bfa", fontSize: "0.875rem", display: "flex", alignItems: "center", minHeight: "40px" }}
                  >
                    0x0
                  </div>
                  <button
                    data-onclick="copyEl('hexVal')"
                    title="Copy"
                    style={{ padding: "8px", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: "12px", color: "var(--text3)", cursor: "pointer", transition: "all 0.15s", flexShrink: "0" }}
                    data-onmouseover={"\n                    this.style.background = 'var(--bg4)';\n                    this.style.color = 'var(--text)';\n                  "}
                    data-onmouseout={"\n                    this.style.background = 'var(--bg3)';\n                    this.style.color = 'var(--text3)';\n                  "}
                  >
                    <svg
                      style={{ width: "16px", height: "16px" }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px", marginBottom: "16px" }}>
                <label
                  style={{ display: "block", fontSize: "10px", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px", fontWeight: "600" }}
                >
                  Enter Value Manually
                </label>
                {" "}
                <input
                  id="manualIn"
                  type="text"
                  placeholder="e.g. 8 or 0x8"
                  data-oninput="parseManual()"
                  className="field"
                />
              </div>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
                <label
                  style={{ display: "block", fontSize: "10px", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "6px", fontWeight: "600" }}
                >
                  Bot Invite Link
                </label>
                <div style={{ display: "flex", gap: "8px" }}>
                  <input
                    id="clientId"
                    type="text"
                    placeholder="Client / App ID"
                    className="field"
                    style={{ flex: "1", minWidth: "0" }}
                  />
                  {" "}
                  <button
                    data-onclick="copyInvite()"
                    style={{ padding: "8px 12px", fontSize: "0.75rem", fontWeight: "700", background: "var(--accent)", color: "#fff", borderRadius: "12px", border: "none", cursor: "pointer", whiteSpace: "nowrap", flexShrink: "0", transition: "background 0.15s" }}
                    data-onmouseover="this.style.background = 'var(--accent-h)'"
                    data-onmouseout="this.style.background = 'var(--accent)'"
                  >
                    Copy Link
                  </button>
                </div>
              </div>
            </div>
            <div
              style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "16px", padding: "20px" }}
            >
              <div
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}
              >
                <p className="section-label">Active Permissions</p>
                <span
                  id="activeCount"
                  style={{ fontSize: "0.75rem", fontFamily: "var(--mono)", background: "rgba(88, 101, 242, 0.1)", color: "#818cf8", border: "1px solid rgba(88, 101, 242, 0.2)", padding: "2px 8px", borderRadius: "999px" }}
                >
                  0
                </span>
              </div>
              <div
                id="activeList"
                style={{ display: "flex", flexDirection: "column", gap: "4px", maxHeight: "256px", overflowY: "auto", paddingRight: "2px" }}
              >
                <p style={{ fontSize: "0.75rem", color: "var(--text3)", fontStyle: "italic" }}>
                  No permissions selected.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Page>
  );
}
