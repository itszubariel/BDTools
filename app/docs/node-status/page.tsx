import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";
import { docsConfigScript } from "@/components/page/docs";

export const metadata = pageMetadata("docs-node-status");

const config = {
  "PAGE_SECTIONS": [
    {
      "id": "overview",
      "label": "Overview"
    },
    {
      "id": "ep-node-status",
      "label": "GET /node-status"
    },
    {
      "id": "ep-summary",
      "label": "GET /node-status/summary"
    },
    {
      "id": "ep-nodes",
      "label": "GET /node-status/nodes"
    },
    {
      "id": "ep-node-id",
      "label": "GET /node-status/node/:id"
    },
    {
      "id": "ep-high-performance",
      "label": "GET /node-status/high-performance"
    },
    {
      "id": "ep-offline",
      "label": "GET /node-status/offline"
    },
    {
      "id": "ep-history",
      "label": "GET /node-status/history"
    },
    {
      "id": "ep-images",
      "label": "GET /images/:id.png"
    }
  ],
  "PREV_PAGE": {
    "url": "/docs",
    "label": "Back to Docs"
  },
  "NEXT_PAGE": {
    "url": "/docs/guild-list",
    "label": "Guild List"
  }
};

export default function NodeStatusDocsPage() {
  return (
    <Page
      kind="docs"
      slug="node-status"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap",
        "/docs/shared.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="configured"
      scripts={[{ src: "/dist/docs/shared.js" }, { code: docsConfigScript(config) }, { src: "/dist/docs/endpoints.js" }]}
    >
      <div hidden data-shell-stubs="">
        <span id="themeLabel" className="tog-track on" />
        <span id="themeToggle" className="tog-track on" />
      </div>
      <div className="docs-hb">
        <button
          className="hamburger-btn"
          id="hamburgerBtn"
          data-onclick="toggleMobileDrawer()"
          aria-label="Toggle menu"
        >
          <span />
          {" "}
          <span />
          {" "}
          <span />
        </button>
      </div>
      <div className="mobile-drawer-backdrop" id="mobileDrawerBackdrop" data-onclick="closeMobileDrawer()" />
      <div className="mobile-drawer" id="mobileDrawer">
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-title">Node Status</span>
          {" "}
          <button className="mobile-drawer-close" data-onclick="closeMobileDrawer()" aria-label="Close menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <nav className="space-y-0.5">
          <a className="sidebar-link active" data-onclick="showSection('overview')">Overview</a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-node-status')">GET /node-status</a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-summary')">
            GET /node-status/summary
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-nodes')">GET /node-status/nodes</a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-node-id')">
            GET /node-status/node/:id
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-high-performance')">
            GET /node-status/high-performance
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-offline')">
            GET /node-status/offline
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-history')">
            GET /node-status/history
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-images')">GET /images/:id.png</a>
        </nav>
      </div>
      <div className="lowerNav border-b border-[#1e2130]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fu">
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4 font-mono">
            <a href="/docs" className="hover:text-[#818cf8] transition-colors">Docs</a>
            {" "}
            <span className="text-gray-700">/</span>
            {" "}
            <span className="text-gray-300">Node Status</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 bdt-hide"
            >
              <svg
                className="w-4.5 h-4.5 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                width="18"
                height="18"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                />
              </svg>
            </div>
            <SplitTitle
              className="text-2xl sm:text-3xl font-black text-white dark-text tracking-tight bdt-title"
              text="Node Status"
              aria-label="Node Status"
              last
            />
          </div>
          <p className="text-gray-400 dark-text-2 text-sm max-w-xl leading-relaxed">
            Monitor BDFD node availability, ping, and bot counts across all standard and
            high-performance nodes. Data refreshes every 2 minutes.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="docs-layout">
          <aside className="left-sidebar">
            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-2 px-3">
              Node Status
            </p>
            <nav className="space-y-0.5" id="leftNav">
              <a className="sidebar-link active" data-onclick="showSection('overview')">Overview</a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-node-status')">
                GET /node-status
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-summary')">
                GET /node-status/summary
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-nodes')">
                GET /node-status/nodes
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-node-id')">
                GET /node-status/node/:id
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-high-performance')">
                GET /node-status/high-performance
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-offline')">
                GET /node-status/offline
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-history')">
                GET /node-status/history
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-images')">
                GET /images/:id.png
              </a>
            </nav>
          </aside>
          <main className="min-w-0">
            <section id="overview" className="endpoint-section dark-surface fu scroll-fade">
              <h2 className="text-lg font-bold text-white dark-text mb-3">
                Overview
              </h2>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                The Node Status API provides real-time visibility into the health of BDFD's infrastructure.
                It exposes per-node metrics (ping, bot count, online/offline status) for both standard and
                high-performance node pools, plus a rolling history of snapshots for trend analysis. (used
                in `!node` in the BDFD Server.)
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}No auth required{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {" "}Updated every 2 minutes{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10h2v5h-2V8zm0 7h2v2h-2v-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Rate limit: 300/min{" "}
                </span>
              </div>
              <div className="code-block">
                <pre>
                  <span className="cmt">
                    {"// Base URL for all node status endpoints"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-node-status" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /node-status
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/node-status')"
                  className="text-xs bg-[#1e2130] hover:bg-[#252840] text-gray-400 border border-[#2e3350] px-3 py-1.5 rounded-lg transition-colors font-semibold flex-shrink-0 flex items-center gap-1.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {" "}Copy URL
                </button>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Returns a full status overview including summary counts and all nodes grouped into standard,
                high-performance, and offline arrays. This is the primary endpoint for a complete snapshot
                of the BDFD infrastructure.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}No auth required{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {" "}Updated every 2 minutes{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10h2v5h-2V8zm0 7h2v2h-2v-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Rate limit: 300/min{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"totalBots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"812"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"onlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"12"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"offlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"standardNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"13"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"hpNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"updatedAt\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"2026-04-30T12:00:00.000Z\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"nodes\""}
                    </span>
                    <span className="kw">
                      {": {"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"standard\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    {"\n      "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"14"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"2"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"online\""}
                    </span>
                    {"\n      "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n      "}
                    <span className="cmt">
                      {"// ... more nodes"}
                    </span>
                    {"\n    "}
                    <span className="kw">
                      {"],"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"highPerformance\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    {"\n      "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"2"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"online\""}
                    </span>
                    {"\n      "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n      "}
                    <span className="cmt">
                      {"// ... more nodes"}
                    </span>
                    {"\n    "}
                    <span className="kw">
                      {"],"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"offline\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    {"\n      "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"7"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"0"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"null"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n        "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"offline\""}
                    </span>
                    {"\n      "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n    "}
                    <span className="kw">
                      {"]"}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Internal server error\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">404 Not Found — Unknown Path</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Unknown endpoint\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                BDFD Example
              </h3>
              <div className="code-block">
                <pre>
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-summary" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /node-status/summary
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/node-status/summary')"
                  className="text-xs bg-[#1e2130] hover:bg-[#252840] text-gray-400 border border-[#2e3350] px-3 py-1.5 rounded-lg transition-colors font-semibold flex-shrink-0 flex items-center gap-1.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {" "}Copy URL
                </button>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Alias for{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  GET /node-status
                </code>
                . Returns the identical full response with summary counts and all node arrays. Useful when
                you want a semantically explicit URL.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}No auth required{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {" "}Updated every 2 minutes{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10h2v5h-2V8zm0 7h2v2h-2v-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Rate limit: 300/min{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="cmt">
                      {"// Same shape as GET /node-status"}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"totalBots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"812"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"onlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"12"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"offlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"standardNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"13"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"hpNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"updatedAt\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"2026-04-30T12:00:00.000Z\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"nodes\""}
                    </span>
                    <span className="kw">
                      {": {"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"standard\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    {" "}
                    <span className="cmt">
                      {"/* node objects */"}
                    </span>
                    {" "}
                    <span className="kw">
                      {"],"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"highPerformance\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    {" "}
                    <span className="cmt">
                      {"/* node objects */"}
                    </span>
                    {" "}
                    <span className="kw">
                      {"],"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"offline\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    {" "}
                    <span className="cmt">
                      {"/* node objects */"}
                    </span>
                    {" "}
                    <span className="kw">
                      {"]"}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Internal server error\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                BDFD Example
              </h3>
              <div className="code-block">
                <pre>
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/summary"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-nodes" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /node-status/nodes
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/node-status/nodes')"
                  className="text-xs bg-[#1e2130] hover:bg-[#252840] text-gray-400 border border-[#2e3350] px-3 py-1.5 rounded-lg transition-colors font-semibold flex-shrink-0 flex items-center gap-1.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {" "}Copy URL
                </button>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Returns a flat array of all standard nodes sorted by node ID. Use this when you only need
                the standard node pool without summary metadata or high-performance nodes.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}No auth required{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {" "}Updated every 2 minutes{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10h2v5h-2V8zm0 7h2v2h-2v-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Rate limit: 300/min{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"["}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"14"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"2"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"online\""}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"},"}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"2"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"13"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"online\""}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n  "}
                    <span className="cmt">
                      {"// ... sorted by nodeId ascending"}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"]"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Internal server error\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                BDFD Example
              </h3>
              <div className="code-block">
                <pre>
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/nodes"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-node-id" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /node-status/node/:id
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/node-status/node/:id')"
                  className="text-xs bg-[#1e2130] hover:bg-[#252840] text-gray-400 border border-[#2e3350] px-3 py-1.5 rounded-lg transition-colors font-semibold flex-shrink-0 flex items-center gap-1.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {" "}Copy URL
                </button>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Returns the current status of a single standard node by its numeric ID. Replace{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">:id</code>
                {" "}with the node number, e.g.{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  /node-status/node/5
                </code>
                .
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}No auth required{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {" "}Updated every 2 minutes{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10h2v5h-2V8zm0 7h2v2h-2v-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Rate limit: 300/min{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Path Parameters
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-5">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>id</td>
                      <td>
                        <span className="param-type">integer</span>
                        <span className="param-required">required</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        The numeric ID of the standard node to retrieve.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"5"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"12"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"online\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">404 Not Found</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Node not found\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Internal server error\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                BDFD Example
              </h3>
              <div className="code-block">
                <pre>
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/node/1"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-high-performance" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /node-status/high-performance
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/node-status/high-performance')"
                  className="text-xs bg-[#1e2130] hover:bg-[#252840] text-gray-400 border border-[#2e3350] px-3 py-1.5 rounded-lg transition-colors font-semibold flex-shrink-0 flex items-center gap-1.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {" "}Copy URL
                </button>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Returns a flat array of all high-performance (HP) nodes sorted by node ID. HP nodes
                typically serve premium bots and have lower ping and higher capacity than standard nodes.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}No auth required{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {" "}Updated every 2 minutes{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10h2v5h-2V8zm0 7h2v2h-2v-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Rate limit: 300/min{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"["}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"15"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"online\""}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"},"}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"2"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"12"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"online\""}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n  "}
                    <span className="cmt">
                      {"// ... sorted by nodeId ascending"}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"]"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Internal server error\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                BDFD Example
              </h3>
              <div className="code-block">
                <pre>
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/high-performance"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-offline" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /node-status/offline
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/node-status/offline')"
                  className="text-xs bg-[#1e2130] hover:bg-[#252840] text-gray-400 border border-[#2e3350] px-3 py-1.5 rounded-lg transition-colors font-semibold flex-shrink-0 flex items-center gap-1.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {" "}Copy URL
                </button>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Returns a flat array of all currently offline nodes (both standard and high-performance)
                sorted by node ID. Use this endpoint to quickly identify which nodes are experiencing
                downtime.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}No auth required{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {" "}Updated every 2 minutes{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10h2v5h-2V8zm0 7h2v2h-2v-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Rate limit: 300/min{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"["}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"7"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"0"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="kw">
                      {"null"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"offline\""}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"},"}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"nodeId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"12"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"bots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"0"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"pingMs\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="kw">
                      {"null"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"status\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"offline\""}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n  "}
                    <span className="cmt">
                      {"// Note: pingMs is null for offline nodes"}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"]"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Internal server error\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                BDFD Example
              </h3>
              <div className="code-block">
                <pre>
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/offline"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-history" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /node-status/history
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/node-status/history')"
                  className="text-xs bg-[#1e2130] hover:bg-[#252840] text-gray-400 border border-[#2e3350] px-3 py-1.5 rounded-lg transition-colors font-semibold flex-shrink-0 flex items-center gap-1.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {" "}Copy URL
                </button>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Returns an array of historical status snapshots in chronological order (oldest first). Each
                snapshot is recorded every 2 minutes and retained for 7 days. Use the{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  limit
                </code>
                {" "}query parameter to control how many records are returned - supports both numeric values and
                human-readable time formats like{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">24h</code>
                {" "}or{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">7d</code>
                . Ideal for building uptime graphs or trend charts.
              </p>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Optionally, you can request a PNG graph visualization by adding{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  ?graph=true
                </code>
                {" "}to the URL, which returns a dark-themed chart showing total bots online over the requested
                time period.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}No auth required{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {" "}Updated every 2 minutes{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10h2v5h-2V8zm0 7h2v2h-2v-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Rate limit: 300/min{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Query Parameters
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-5">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Type</th>
                      <th>Default</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>limit</td>
                      <td>
                        <span className="param-type">integer or string</span>
                      </td>
                      <td className="text-gray-400 dark-text-3 font-mono text-sm">
                        5040
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Number of snapshots to return, or time range in human-readable format:
                        <br />
                        <strong className="text-gray-300">Numeric:</strong>
                        {" "}
                        <code className="font-mono text-[#818cf8]">720</code>
                        {" "}(exact number of snapshots)
                        <br />
                        <strong className="text-gray-300">Days:</strong>
                        {" "}
                        <code className="font-mono text-[#818cf8]">1d</code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8]">7d</code>
                        {" "}(e.g.,{" "}
                        <code className="font-mono text-[#818cf8]">7d</code>
                        {" "}= 7 days)
                        <br />
                        <strong className="text-gray-300">Hours:</strong>
                        {" "}
                        <code className="font-mono text-[#818cf8]">12h</code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8]">24h</code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8]">48h</code>
                        {" "}(e.g.,{" "}
                        <code className="font-mono text-[#818cf8]">24h</code>
                        {" "}= 24 hours)
                        <br />
                        Default:{" "}
                        <strong className="text-gray-300">5040</strong>
                        {" "}(7 days), Maximum:{" "}
                        <strong className="text-gray-300">5040</strong>
                      </td>
                    </tr>
                    <tr>
                      <td>graph</td>
                      <td>
                        <span className="param-type">string</span>
                      </td>
                      <td className="text-gray-400 dark-text-3 font-mono text-sm">
                        -
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Set to{" "}
                        <code className="font-mono text-[#818cf8]">true</code>
                        {" "}or{" "}
                        <code className="font-mono text-[#818cf8]">yes</code>
                        {" "}to receive a PNG graph URL alongside the data.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK - Without Graph</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"["}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"totalBots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"818"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"onlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"13"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"offlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"0"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"standardNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"13"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"hpNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"createdAt\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"2026-04-30T11:55:00.000Z\""}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"},"}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"totalBots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"812"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"onlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"12"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"offlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"standardNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"13"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"hpNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"createdAt\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"2026-04-30T12:00:00.000Z\""}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"]"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge success">200 OK - With Graph (?graph=true)</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"data\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    {"\n    "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"totalBots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"818"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"onlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"13"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"offlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"0"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"standardNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"13"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"hpNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"createdAt\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"2026-04-30T11:55:00.000Z\""}
                    </span>
                    {"\n    "}
                    <span className="kw">
                      {"},"}
                    </span>
                    {"\n    "}
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"totalBots\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"812"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"onlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"12"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"offlineNodes\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"standardNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"13"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"hpNodeCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"createdAt\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"2026-04-30T12:00:00.000Z\""}
                    </span>
                    {"\n    "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"],"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"png\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"https://cdn.bdtools.xyz/images/limit-720-hash-a1b2c3d4.png\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3 mt-5">
                Graph Image Features
              </h3>
              <ul
                className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-5 space-y-2 list-disc list-inside"
              >
                <li>Dark-themed chart with purple line graph</li>
                <li>
                  Title automatically adjusts based on time range (e.g., "Total Bots Online - Past 24 Hours"
                  or "Total Bots Online - Past 7 Days")
                </li>
                <li>Shows total bots online over the requested time period</li>
                <li>Image is cached for 5 minutes</li>
                <li>
                  Can be embedded directly in BDFD:{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $image[]
                  </code>
                </li>
              </ul>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Internal server error\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                BDFD Example
              </h3>
              <div className="code-block">
                <pre>
                  <span className="cmt">
                    {"// Get 24 hours of data with graph"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/history?limit=24h"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Get 1 day of data with graph (same as 24h)"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/history?limit=1d&graph=true"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Get 3 days of data with graph"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/history?limit=3d&graph=true"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Get 7 days of data with graph"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/history?limit=7d&graph=true"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Get 12 hours of data with graph"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/history?limit=12h&graph=true"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Get exactly 720 snapshots (numeric format still works)"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/node-status/history?limit=720"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-images" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /images/:id.png
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/images/:id.png')"
                  className="text-xs bg-[#1e2130] hover:bg-[#252840] text-gray-400 border border-[#2e3350] px-3 py-1.5 rounded-lg transition-colors font-semibold flex-shrink-0 flex items-center gap-1.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {" "}Copy URL
                </button>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Serves dynamically generated PNG chart images for node status history. This endpoint is
                typically accessed via URLs returned by the{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  /node-status/history?graph=true
                </code>
                {" "}endpoint. The image ID encodes the query parameters used to generate the chart.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}No auth required{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {" "}Cached 5 minutes{" "}
                </span>
                {" "}
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10h2v5h-2V8zm0 7h2v2h-2v-2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Rate limit: 300/min{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Path Parameters
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-5">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>id</td>
                      <td>
                        <span className="param-type">string</span>
                        <span className="param-required">required</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Encoded image identifier containing chart parameters (e.g.,{" "}
                        <code className="font-mono text-[#818cf8]">limit-720-hash-a1b2c3d4</code>
                        )
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Chart Features
              </h3>
              <ul
                className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-5 space-y-2 list-disc list-inside"
              >
                <li>Dark-themed background (#1f2937)</li>
                <li>Purple line graph showing total bots online</li>
                <li>Smooth curve with gradient fill</li>
                <li>Dynamic title based on time range</li>
                <li>Y-axis shows bot count</li>
                <li>X-axis labels hidden for cleaner appearance</li>
                <li>1000x400px resolution</li>
              </ul>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK</span>
                <p className="text-sm text-gray-400 dark-text-3 mt-2 mb-2">
                  Content-Type:{" "}
                  <code className="font-mono text-[#818cf8]">image/png</code>
                </p>
                <p className="text-sm text-gray-400 dark-text-3">
                  Returns a PNG image
                </p>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Invalid image ID format\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">404 Not Found</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"No history data available\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">502 Bad Gateway</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Failed to generate chart\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                Example Usage
              </h3>
              <div className="code-block">
                <pre>
                  <span className="fn">
                    {"$image"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://cdn.bdtools.xyz/images/limit-720-hash-a1b2c3d4.png"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <div className="flex items-center justify-between pt-6 pb-6 border-t border-[#1e2130] mt-8">
              <button
                id="prevBtn"
                data-onclick="navigateSection('prev')"
                className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#818cf8] transition-colors font-semibold"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                {" "}
                <span id="prevText">Previous</span>
              </button>
              {" "}
              <button
                id="nextBtn"
                data-onclick="navigateSection('next')"
                className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#818cf8] transition-colors font-semibold"
              >
                <span id="nextText">Next</span>
                {" "}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </main>
        </div>
      </div>
      <div
        id="toast"
        className="fixed bottom-6 right-6 z-50 bg-[#5865F2] text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2"
      >
        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
        </svg>
        {" "}
        <span id="toastMsg">Copied!</span>
      </div>
    </Page>
  );
}
