import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";
import { docsConfigScript } from "@/components/page/docs";

export const metadata = pageMetadata("docs-guild-list");

const config = {
  "PAGE_SECTIONS": [
    {
      "id": "overview",
      "label": "Overview"
    },
    {
      "id": "ep-submit-server",
      "label": "POST /submit-server"
    },
    {
      "id": "ep-get-servers",
      "label": "GET /get-servers"
    }
  ],
  "PREV_PAGE": {
    "url": "/docs/node-status",
    "label": "Node Status"
  },
  "NEXT_PAGE": {
    "url": "/docs/bdscript",
    "label": "BDScript"
  }
};

export default function GuildListDocsPage() {
  return (
    <Page
      kind="docs"
      slug="guild-list"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap",
        "/docs/shared.css",
        "/assets/page-docs-guild-list.css",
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
          <span className="mobile-drawer-title">Guild List</span>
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
          <a className="sidebar-link" data-onclick="showSection('ep-submit-server')">
            POST /submit-server
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-get-servers')">GET /get-servers</a>
        </nav>
      </div>
      <div className="lowerNav border-b border-[#1e2130]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fu">
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4 font-mono">
            <a href="/docs" className="hover:text-[#818cf8] transition-colors">Docs</a>
            {" "}
            <span className="text-gray-700">/</span>
            {" "}
            <span className="text-gray-300">Guild List</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-9 h-9 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0 bdt-hide"
            >
              <svg
                className="w-4.5 h-4.5 text-green-400"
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
                  d="M4 6h16M4 10h16M4 14h16M4 18h16"
                />
              </svg>
            </div>
            <SplitTitle
              className="text-2xl sm:text-3xl font-black text-white dark-text tracking-tight bdt-title"
              text="Guild List"
              aria-label="Guild List"
              last
            />
          </div>
          <p className="text-gray-400 dark-text-2 text-sm max-w-xl leading-relaxed">
            Submit and retrieve bot guild lists with pagination support. All endpoints require
            authentication.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="docs-layout">
          <aside className="left-sidebar">
            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-2 px-3">
              Guild List
            </p>
            <nav className="space-y-0.5" id="leftNav">
              <a className="sidebar-link active" data-onclick="showSection('overview')">Overview</a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-submit-server')">
                POST /submit-server
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-get-servers')">
                GET /get-servers
              </a>
            </nav>
          </aside>
          <main className="min-w-0">
            <section id="overview" className="endpoint-section dark-surface fu scroll-fade">
              <h2 className="text-lg font-bold text-white dark-text mb-3">
                Overview
              </h2>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                The Guild List API allows bot developers to submit their bot's server list to BDTools and
                retrieve it for display on the Bot Guild List website. All endpoints require authentication
                via your API key.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Auth required{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-5">
                Authentication
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-3">
                Include your API key in the{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  Authorization
                </code>
                {" "}header as a Bearer token with the{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  BDTools-
                </code>
                {" "}prefix:
              </p>
              <div className="code-block mb-4">
                <pre>
                  <span className="cmt">
                    {"// Authorization header format"}
                  </span>
                  {"\n"}
                  <span className="key">
                    {"Authorization"}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="str">
                    {"Bearer BDTools-YOUR_API_KEY_HERE"}
                  </span>
                </pre>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-5">
                Rate Limits &amp; Restrictions
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                  <span className="text-yellow-400 mt-0.5 flex-shrink-0">▸</span>
                  {" "}
                  <span>
                    <strong className="text-gray-200">POST /submit-server</strong>
                    {" "}is rate limited to{" "}
                    <strong className="text-yellow-400">once per 5 hours</strong>
                    {" "}per API key.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                  <span className="text-yellow-400 mt-0.5 flex-shrink-0">▸</span>
                  {" "}
                  <span>
                    <strong className="text-gray-200">GET /get-servers</strong>
                    {" "}is only accessible from{" "}
                    <strong className="text-yellow-400">bdtools.xyz</strong>
                    {" "}origin.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                  <span className="text-blue-400 mt-0.5 flex-shrink-0">▸</span>
                  {" "}
                  <span>
                    Retrieved data is{" "}
                    <strong className="text-blue-400">cached in Redis</strong>
                    {" "}and invalidates on new submission.
                  </span>
                </li>
              </ul>
              <div className="code-block mt-4">
                <pre>
                  <span className="cmt">
                    {"// Base URL for all guild list endpoints"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"https://api.bdtools.xyz"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-submit-server" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge post">POST</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /submit-server
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/submit-server')"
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
                Submit your bot's guild list to BDTools. The request body must be plain text with a specific
                format. Processing happens asynchronously and may take 15 seconds to 5 minutes depending on
                server count and Discord API response times.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Auth required{" "}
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
                  {" "}Rate limited: 1/hr{" "}
                </span>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Headers
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-5">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Header</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Authorization</td>
                      <td className="text-gray-400 dark-text-3">
                        <code className="font-mono text-[#818cf8]">Bearer BDTools-YOUR_API_KEY</code>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Request Body
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-3">
                The body must be{" "}
                <strong className="text-gray-200">plain text</strong>
                {" "}(not JSON) with the following format. Each server requires exactly 4 lines in order:
              </p>
              <div className="code-block mb-5">
                <pre>
                  <span className="str">
                    {"Author ID: 123456789012345678"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"Server Name: My Awesome Server"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"Server ID: 987654321098765432"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"Invite Link: https://discord.gg/abc123"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"Owner ID: 111222333444555666"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"Server Name: Another Cool Server"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"Server ID: 555666777888999000"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"Invite Link: https://discord.gg/xyz789"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"Owner ID: 999888777666555444"}
                  </span>
                  {"\n"}
                  <span className="cmt">
                    {"// ... repeat for each server"}
                  </span>
                </pre>
              </div>
              <div className="dark-surface bg-[#0a0c14] border border-[#2e3350] rounded-xl p-4 mb-5">
                <div className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5"
                  >
                    <svg
                      className="w-3 h-3 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="text-xs text-gray-400 dark-text-3 leading-relaxed">
                    <strong className="text-gray-300">Important:</strong>
                    {" "}The{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      Author ID
                    </code>
                    {" "}in the body must match the Discord user ID associated with your API key, or the request will
                    be rejected with a 403 error.
                  </div>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">202 Accepted</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"message\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Processing started. This may take anywhere from 15 seconds to 5 minutes depending on the number of servers and Discord's response time.\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"receivedServers\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"42"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"info\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Once processing is complete, you can view the updated guild list at https://app.bdtools.xyz/bot-guild-list\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Empty Body</span>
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
                      {"\"Request body is empty.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Missing Author ID</span>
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
                      {"\"The first line must be \\\"Author ID: <id>\\\".\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Empty Author ID</span>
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
                      {"\"Author ID value is empty.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — No Servers</span>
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
                      {"\"No server entries found after Author ID.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Invalid Format</span>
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
                      {"\"Invalid body format. Found 7 server lines - must be a multiple of 4 (Server Name, Server ID, Invite Link, Owner ID per server).\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Wrong Field Order</span>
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
                      {"\"Line 3: Expected \\\"Server ID:\\\", got \\\"Invite Link: ...\\\"\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Empty Field</span>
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
                      {"\"Server entry at index 2 has one or more empty fields.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">401 Unauthorized</span>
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
                      {"\"Invalid or missing API key.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">403 Forbidden — Author ID Mismatch</span>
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
                      {"\"Author ID does not match API key.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">405 Method Not Allowed</span>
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
                      {"\"Method not allowed. Use POST.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">429 Too Many Requests</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"You can only submit once every 5 hours.\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"nextAllowed\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"2026-04-30T17:00:00.000Z\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">
                  500 Internal Server Error — Database Connection
                </span>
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
                      {"\"Database connection failed.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error — Processing</span>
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
                      {"\"Internal server error.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="mt-6 border-t border-[#1e2130] pt-6">
                <button
                  data-onclick={"\n                  const c = document.getElementById('bdfd-example-content');\n                  c.classList.toggle('hidden');\n                  this.querySelector('svg').classList.toggle('rotate-180');\n                "}
                  className="collapsible-toggle flex items-center justify-between w-full text-left group"
                >
                  <h3
                    className="text-sm font-bold text-white dark-text group-hover:text-[#818cf8] transition-colors"
                  >
                    Example BDFD Command
                  </h3>
                  <svg
                    className="w-4 h-4 text-gray-500 group-hover:text-[#818cf8] transition-all duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div id="bdfd-example-content" className="hidden">
                  <p className="text-sm text-gray-400 dark-text-3 mt-3 mb-3 leading-relaxed">
                    Paste this into a BDFD command to automatically submit your bot's guild list. Full credit
                    for the example code goes to{" "}
                    <strong className="text-white">Catearo</strong>
                    .
                  </p>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500 font-mono">BDFD Code</span>
                    {" "}
                    <button
                      data-onclick="copyBdfdCode()"
                      className="text-xs bg-[#1e2130] hover:bg-[#252840] text-gray-400 border border-[#2e3350] px-3 py-1.5 rounded-lg transition-colors font-semibold"
                    >
                      Copy Code
                    </button>
                  </div>
                  <div className="code-block">
                    <pre id="bdfdCode">
                      <span className="fn">
                        {"$nomention"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$c"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="cmt">
                        {"You have to change these two placeholder values"}
                      </span>
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$var"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"count"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="num">
                        {"NUMBER_OF_SERVERS"}
                      </span>
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$httpAddHeader"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"Authorization"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {"Bearer YOUR_API_KEY_HERE"}
                      </span>
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n\n"}
                      <span className="fn">
                        {"$c"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="cmt">
                        {"DO NOT CHANGE ANYTHING FROM THIS POINT ONWARDS"}
                      </span>
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$var"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"i"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="num">
                        {"1"}
                      </span>
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$textSplit"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="fn">
                        {"$serverNames"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="fn">
                        {"$var"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"count"}
                      </span>
                      <span className="kw">
                        {"];"}
                      </span>
                      <span className="str">
                        {"%%%"}
                      </span>
                      <span className="kw">
                        {"];"}
                      </span>
                      <span className="str">
                        {"%%%"}
                      </span>
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$httpPost"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"https://api.bdtools.xyz/submit-server"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      {"\n"}
                      <span className="str">
                        {"Author ID: $authorID"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$eval"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="fn">
                        {"$replaceText"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="fn">
                        {"$cropText"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="fn">
                        {"$repeatMessage"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="num">
                        {"10"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="fn">
                        {"$repeatMessage"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="num">
                        {"10"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="fn">
                        {"$repeatMessage"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="num">
                        {"5"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {"a"}
                      </span>
                      <span className="kw">
                        {"]]];"}
                      </span>
                      <span className="fn">
                        {"$min"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="fn">
                        {"$getTextSplitLength"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="num">
                        {"250"}
                      </span>
                      <span className="kw">
                        {"]];"}
                      </span>
                      <span className="str">
                        {"a"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {"Server Name: %{DOL}%splitText[%{DOL}%var[i\\]\\]"}
                      </span>
                      {"\n"}
                      <span className="str">
                        {"Server ID: %{DOL}%guildID[%{DOL}%splitText[%{DOL}%var[i\\]\\]\\]"}
                      </span>
                      {"\n"}
                      <span className="str">
                        {"Invite Link: %{DOL}%try %{DOL}%getServerInvite[%{DOL}%guildID[%{DOL}%splitText[%{DOL}%var[i\\]\\]\\]\\] %{DOL}%catch failed %{DOL}%endtry"}
                      </span>
                      {"\n"}
                      <span className="str">
                        {"Owner ID: %{DOL}%serverOwner[%{DOL}%guildID[%{DOL}%splitText[%{DOL}%var[i\\]\\]\\]\\] %{DOL}%var[i\\;%{DOL}%sum[1\\;%{DOL}%var[i\\]\\]\\]"}
                      </span>
                      {"\n"}
                      <span className="kw">
                        {"]]"}
                      </span>
                      {"\n"}
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$c"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="cmt">
                        {"You can edit this message below:"}
                      </span>
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$httpResult"}
                      </span>
                    </pre>
                  </div>
                  <div className="dark-surface bg-[#0a0c14] border border-[#2e3350] rounded-xl p-4 mt-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5"
                      >
                        <svg
                          className="w-3 h-3 text-blue-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div className="text-xs text-gray-400 dark-text-3 leading-relaxed">
                        <strong className="text-gray-300">API Key:</strong>
                        {" "}Replace{" "}
                        <code className="font-mono text-[#818cf8]">YOUR_API_KEY_HERE</code>
                        {" "}with your BDTools API key. Get your key at{" "}
                        <a
                          href="https://api.bdtools.xyz/login"
                          className="text-[#818cf8] hover:text-[#a5b4fc] underline transition-colors font-medium"
                          target="_blank"
                        >
                          api.bdtools.xyz
                        </a>
                        {" "}by signing in with Discord. The key is permanent until you reset it.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section id="ep-get-servers" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /get-servers
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/get-servers')"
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
                Retrieve the stored guild list for your bot. This endpoint is restricted to requests
                originating from{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  bdtools.xyz
                </code>
                {" "}and returns cached data from Redis. The cache is automatically invalidated when you submit a
                new guild list.
              </p>
              <div className="mb-5 border border-yellow-500/30 bg-yellow-500/5 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 9v2m0 4h.01M12 3a9 9 0 100 18A9 9 0 0012 3z"
                    />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-yellow-400 mb-1">
                      Origin Restricted
                    </p>
                    <p className="text-sm text-yellow-300/90 leading-relaxed">
                      This endpoint is only accessible from the Bot Guild List website at{" "}
                      <a
                        href="https://app.bdtools.xyz/bot-guild-list"
                        className="text-yellow-200 hover:text-yellow-100 underline font-medium"
                        target="_blank"
                      >
                        https://app.bdtools.xyz/bot-guild-list
                      </a>
                      {" "}- it cannot be called directly from bots or external apps.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-1 rounded-full font-semibold"
                >
                  {" "}
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {" "}Auth required{" "}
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
                      d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                    />
                  </svg>
                  {" "}Redis cached{" "}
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
                      {"\"authorId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"123456789012345678\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"servers\""}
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
                      {"\"name\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"My Awesome Server\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"id\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"987654321098765432\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"invite\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"https://discord.gg/abc123\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"ownerId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"111222333444555666\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"memberCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"1523"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"icon\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"https://cdn.discordapp.com/icons/987654321098765432/a_1234567890abcdef.png\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"banner\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"https://cdn.discordapp.com/banners/987654321098765432/fedcba0987654321.png\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"description\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"A community for awesome people\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"features\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    <span className="str">
                      {"\"COMMUNITY\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"VERIFIED\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"PARTNERED\""}
                    </span>
                    <span className="kw">
                      {"],"}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"vanityUrlCode\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"awesome\""}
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
                      {"\"name\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Another Cool Server\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"id\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"555666777888999000\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"invite\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"https://discord.gg/xyz789\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"ownerId\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"999888777666555444\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"memberCount\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"842"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"icon\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"https://cdn.discordapp.com/icons/555666777888999000/b_abcdef1234567890.png\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"banner\""}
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
                    {"\n      "}
                    <span className="key">
                      {"\"description\""}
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
                    {"\n      "}
                    <span className="key">
                      {"\"features\""}
                    </span>
                    <span className="kw">
                      {": [],"}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"vanityUrlCode\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="kw">
                      {"null"}
                    </span>
                    {"\n    "}
                    <span className="kw">
                      {"}"}
                    </span>
                    {"\n    "}
                    <span className="cmt">
                      {"// ... more servers"}
                    </span>
                    {"\n  "}
                    <span className="kw">
                      {"]"}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">401 Unauthorized</span>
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
                      {"\"Invalid or missing API key.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">403 Forbidden — Invalid Origin</span>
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
                      {"\"Access denied: Invalid origin.\""}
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
                      {"\"No servers found for this API key.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">405 Method Not Allowed</span>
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
                      {"\"Method not allowed. Use GET.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">
                  500 Internal Server Error — Database Connection
                </span>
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
                      {"\"Database connection failed.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error — Query</span>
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
                      {"\"Internal server error.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="dark-surface bg-[#0a0c14] border border-[#2e3350] rounded-xl p-4 mt-5">
                <div className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5"
                  >
                    <svg
                      className="w-3 h-3 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="text-xs text-gray-400 dark-text-3 leading-relaxed">
                    <strong className="text-gray-300">Enriched Data:</strong>
                    {" "}The response includes additional fields (
                    <code className="font-mono text-[#818cf8]">memberCount</code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8]">icon</code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8]">banner</code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8]">description</code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8]">features</code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8]">vanityUrlCode</code>
                    ) that are fetched asynchronously from Discord after submission. These fields may be{" "}
                    <code className="font-mono text-[#818cf8]">null</code>
                    {" "}if enrichment hasn't completed yet or if the data is unavailable.
                  </div>
                </div>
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
