import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("bot-guild-list");

export default function BotGuildListPage() {
  return (
    <Page
      kind="tool"
      slug="bot-guild-list"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&family=Geist+Mono:wght@400;500&display=swap",
        "/tools/css/bot-guild-list.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="plain"
      scripts={[{ src: "/dist/tools/ts/bot-guild-list.js" }]}
    >
      <div hidden data-shell-stubs="">
        <span id="themeToggle" className="tog-track on" />
      </div>
      <div id="ldr">
        <img src="https://bdtools.xyz/images/bdtools_christmas.png" alt="" />
        <p id="ldrtxt">Loading</p>
      </div>
      <div id="toasts" />
      <div style={{ borderBottom: "1px solid var(--border)" }} className="lowerNav">
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1.5rem 1.5rem" }} className="fu">
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
            <div
              style={{ width: "44px", height: "44px", flexShrink: "0", borderRadius: "12px", background: "rgba(88, 101, 242, 0.1)", border: "1px solid rgba(88, 101, 242, 0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}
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
                  d="M4 6h16M4 10h16M4 14h16M4 18h16"
                />
              </svg>
            </div>
            <div>
              <p className="bdt-label">{"// tool 09 of 09"}</p>
              <SplitTitle
                className="bdt-title"
                style={{ fontSize: "1.5rem", fontWeight: "900", color: "var(--text)", letterSpacing: "-0.03em" }}
                text="Bot Guild List"
                aria-label="Bot Guild List"
                last
              />
              <p style={{ color: "var(--text2)", fontSize: "0.875rem", marginTop: "0.3rem" }}>
                Enter your API key to view your bot's servers.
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
          <span className="bdt-index" aria-hidden="true">09</span>
        </div>
      </div>
      <main>
        <div className="bdt-docs-link">
          <a className="btn btn-ghost" href="/docs/guild-list">View API docs →</a>
        </div>
        <div
          className="scroll-fade"
          style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: "16px", overflow: "hidden" }}
        >
          <div style={{ padding: "1rem 1.5rem", borderBottom: "1px solid var(--border)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
              <input
                id="apiKeyInput"
                type="password"
                className="ifield"
                style={{ flex: "1", minWidth: "200px" }}
                placeholder="Enter your API key…"
                autoComplete="off"
                data-onkeydown="if (event.key === 'Enter') loadGuilds();"
              />
              {" "}
              <button
                data-onclick="loadGuilds()"
                style={{ padding: "0.5rem 1.25rem", background: "var(--accent)", color: "#fff", border: "none", borderRadius: "10px", fontSize: "0.8125rem", fontWeight: "700", cursor: "pointer", fontFamily: "\"Geist\", sans-serif", whiteSpace: "nowrap", transition: "background 0.15s" }}
                data-onmouseover="this.style.background = '#4752c4'"
                data-onmouseout="this.style.background = '#5865f2'"
              >
                Show Servers
              </button>
              {" "}
              <input
                id="searchInput"
                type="text"
                className="ifield"
                style={{ flex: "1", minWidth: "140px" }}
                placeholder="Search…"
                data-oninput="onSearch()"
              />
              <select
                id="sortSelect"
                className="ifield"
                style={{ cursor: "pointer", color: "var(--text2)" }}
                data-onchange="onSort()"
              >
                <option value="name">Sort: Name</option>
                <option value="members">Sort: Members</option>
                <option value="id">Sort: ID</option>
              </select>
              <span
                id="guildCount"
                style={{ fontSize: "0.75rem", fontFamily: "\"Geist Mono\", monospace", color: "var(--text3)", padding: "0.35rem 0.75rem", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "8px", whiteSpace: "nowrap" }}
              >
                —
              </span>
            </div>
          </div>
          <div id="skeletonGrid" style={{ display: "none" }}>
            <div id="skelBody" className="srv-grid" />
          </div>
          <div
            id="loadingState"
            style={{ display: "none", alignItems: "center", justifyContent: "center", padding: "5rem 0" }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
              <div className="spinner" />
              <p style={{ color: "var(--text2)", fontSize: "0.875rem" }}>
                Fetching guild data…
              </p>
            </div>
          </div>
          <div id="emptyState" className="state-wrap">
            <div className="state-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M4 6h16M4 10h16M4 14h16M4 18h16"
                />
              </svg>
            </div>
            <h3>No servers to show</h3>
            <p>
              Enter your API key and click{" "}
              <strong>Show Servers</strong>
              {" "}to view your bot's servers.
            </p>
          </div>
          <div id="noServersState" style={{ display: "none" }} className="state-wrap">
            <div className="state-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3>No servers found</h3>
            <p>Your bot isn't in any servers yet, or try a different search.</p>
          </div>
          <div id="serversGrid" style={{ display: "none" }}>
            <div id="guildGridBody" className="srv-grid" />
            <div className="pg-row">
              <button id="prevBtn" className="pg-btn" data-onclick="changePage(-1)" disabled>
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
                {" "}Previous
              </button>
              {" "}
              <span id="pgInfo" className="pg-info">Page 1 of 1</span>
              {" "}
              <button id="nextBtn" className="pg-btn" data-onclick="changePage(1)" disabled>
                Next{" "}
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </main>
    </Page>
  );
}
