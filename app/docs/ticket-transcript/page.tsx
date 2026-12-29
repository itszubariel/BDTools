import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";
import { docsConfigScript } from "@/components/page/docs";

export const metadata = pageMetadata("docs-ticket-transcript");

const config = {
  "PAGE_SECTIONS": [
    {
      "id": "overview",
      "label": "Overview"
    },
    {
      "id": "ep-ticket-transcript",
      "label": "POST /ticket-transcript"
    },
    {
      "id": "ep-t",
      "label": "GET /t/{hash}"
    }
  ],
  "PREV_PAGE": {
    "url": "/docs/bdscript",
    "label": "BDScript"
  },
  "NEXT_PAGE": {
    "url": "/docs/tools",
    "label": "Tools"
  }
};

export default function TicketTranscriptDocsPage() {
  return (
    <Page
      kind="docs"
      slug="ticket-transcript"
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
          <span className="mobile-drawer-title">Ticket Transcript</span>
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
          <a className="sidebar-link" data-onclick="showSection('ep-ticket-transcript')">
            POST /ticket-transcript
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-t')">
            GET /t/&#123;hash&#125;
          </a>
        </nav>
      </div>
      <div className="lowerNav border-b border-[#1e2130]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fu">
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4 font-mono">
            <a href="/docs" className="hover:text-[#818cf8] transition-colors">Docs</a>
            {" "}
            <span className="text-gray-700">/</span>
            {" "}
            <span className="text-gray-300">Ticket Transcript</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0 bdt-hide"
            >
              <svg
                className="w-4.5 h-4.5 text-purple-400"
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <SplitTitle
              className="text-2xl sm:text-3xl font-black text-white dark-text tracking-tight bdt-title"
              text="Ticket Transcript"
              aria-label="Ticket Transcript"
              last
            />
          </div>
          <p className="text-gray-400 dark-text-2 text-sm max-w-xl leading-relaxed">
            Generate and host ticket transcripts for BDFD bots. Closes tickets and serves a permanent
            transcript URL.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="docs-layout">
          <aside className="left-sidebar">
            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-2 px-3">
              Ticket Transcript
            </p>
            <nav className="space-y-0.5" id="leftNav">
              <a className="sidebar-link active" data-onclick="showSection('overview')">Overview</a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-ticket-transcript')">
                POST /ticket-transcript
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-t')">
                GET /t/&#123;hash&#125;
              </a>
            </nav>
          </aside>
          <main className="min-w-0">
            <section id="overview" className="endpoint-section dark-surface fu scroll-fade">
              <h2 className="text-lg font-bold text-white dark-text mb-3">
                Overview
              </h2>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Create and retrieve Discord ticket transcripts. Messages are formatted into a .txt
                transcript with Discord usernames and display names resolved server-side via the Discord
                API. Stored in MongoDB and served as plain text. The POST endpoint requires authentication,
                while the GET endpoint is public.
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
                {" "}+{" "}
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
                {" "}prefix for authenticated endpoints.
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
              <ul className="space-y-2 mb-4">
                <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                  <span className="text-yellow-400 mt-0.5 flex-shrink-0">▸</span>
                  {" "}
                  <span>
                    <strong className="text-gray-200">POST /ticket-transcript</strong>
                    {" "}is not rate limited.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                  <span className="text-blue-400 mt-0.5 flex-shrink-0">▸</span>
                  {" "}
                  <span>
                    <strong className="text-gray-200">
                      GET /t/&#123;hash&#125;
                    </strong>
                    {" "}is public and requires no authentication.
                  </span>
                </li>
              </ul>
              <div className="code-block">
                <pre>
                  <span className="cmt">
                    {"// Base URL for transcript creation"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"https://api.bdtools.xyz"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-ticket-transcript" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge post">POST</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /ticket-transcript
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/ticket-transcript')"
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
                Creates a ticket transcript from raw message data. Accepts a JSON body with{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  channelId
                </code>
                ,{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  channelName
                </code>
                ,{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  guildName
                </code>
                ,{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  authorId
                </code>
                ,{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  botId
                </code>
                , and a{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  messages
                </code>
                {" "}array. Each message should be formatted as{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  userId | content
                </code>
                . The endpoint resolves all user IDs via the Discord API, formats the results into a
                readable transcript, stores it in MongoDB, and returns a shareable URL.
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
                  {" "}Rate limit: 30/min{" "}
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
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Request Body
              </h3>
              <div className="code-block mb-5">
                <pre>
                  <span className="kw">
                    {"{"}
                  </span>
                  {"\n  "}
                  <span className="key">
                    {"\"channelId\""}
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
                    {"\"channelName\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="str">
                    {"\"ticket-0042\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n  "}
                  <span className="key">
                    {"\"guildName\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="str">
                    {"\"My Cool Server\""}
                  </span>
                  <span className="kw">
                    {","}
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
                    {"\"111222333444555666\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n  "}
                  <span className="key">
                    {"\"botId\""}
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
                    {"\"messages\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="kw">
                    {"["}
                  </span>
                  {"\n    "}
                  <span className="str">
                    {"\"111222333444555666 | hey i need help with my purchase\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n    "}
                  <span className="str">
                    {"\"999888777666555444 | sure what seems to be the issue\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n    "}
                  <span className="str">
                    {"\"111222333444555666 | i got charged twice\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n    "}
                  <span className="str">
                    {"\"999888777666555444 | let me look into that for you\""}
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
                      {"\"url\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"https://cdn.bdtools.xyz/t/a1b2c3d4e5f6g7h8\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Missing Fields</span>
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
                      {"\"Missing required fields: channelId, channelName, guildName, authorId, botId, messages.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Invalid JSON</span>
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
                      {"\"Invalid JSON in request body.\""}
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
                    Paste this into a BDFD command to automatically generate a ticket transcript when a ticket
                    is closed. Full credit for the example code goes to{" "}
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
                        {"Replace this or add this variable in the app with the author/person who makes the ticket."}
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
                        {"aid"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="fn">
                        {"$getUserVar"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"ticketAuthorId"}
                      </span>
                      <span className="kw">
                        {"]]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$var"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"key"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {"YOUR_API_KEY_HERE"}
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
                        {"$defer"}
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
                        {"0"}
                      </span>
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$jsonParse"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"[\\]"}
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
                        {"code"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {".try .var(lastMsgID,.optOff(.lastMessageID)) .jsonArrayAppend(,.getMessage(.channelID,.var(lastMsgID),authorID) | .getMessage(.channelID,.var(lastMsgID),content)) .deleteMessage(.channelID,.var(lastMsgID)) .endtry"}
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
                        {"code"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="fn">
                        {"$replaceText"}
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
                        {"$replaceText"}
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
                        {"$var"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"code"}
                      </span>
                      <span className="kw">
                        {"];"}
                      </span>
                      <span className="str">
                        {"."}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {"$"}
                      </span>
                      <span className="kw">
                        {"];"}
                      </span>
                      <span className="str">
                        {","}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {"\\;"}
                      </span>
                      <span className="kw">
                        {"];"}
                      </span>
                      <span className="str">
                        {"("}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {"[]"}
                      </span>
                      <span className="kw">
                        {");"}
                      </span>
                      <span className="str">
                        {")"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {"\\"}
                      </span>
                      <span className="kw">
                        {"]]]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$eval"}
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
                        {"2"}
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
                        {"10"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="fn">
                        {"$var"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"code"}
                      </span>
                      <span className="kw">
                        {"]]]]]"}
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
                        {"Bearer $var[key]"}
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
                        {"https://api.bdtools.xyz/ticket-transcript"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="kw">
                        {"{"}
                      </span>
                      {"\n  "}
                      <span className="str">
                        {"\"channelId\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"$channelID\""}
                      </span>
                      <span className="kw">
                        {","}
                      </span>
                      {"\n  "}
                      <span className="str">
                        {"\"channelName\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"$channelName[$channelID]\""}
                      </span>
                      <span className="kw">
                        {","}
                      </span>
                      {"\n  "}
                      <span className="str">
                        {"\"guildName\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"$serverName[$guildID]\""}
                      </span>
                      <span className="kw">
                        {","}
                      </span>
                      {"\n  "}
                      <span className="str">
                        {"\"authorId\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"$getUserVar[$var[aid]]\""}
                      </span>
                      <span className="kw">
                        {","}
                      </span>
                      {"\n  "}
                      <span className="str">
                        {"\"botId\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"$botID\""}
                      </span>
                      <span className="kw">
                        {","}
                      </span>
                      {"\n  "}
                      <span className="str">
                        {"\"messages\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" $jsonStringify\n"}
                      <span className="kw">
                        {"}"}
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
                        {"You can edit these messages below:"}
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
                        {"The DM channel ID of the person who made the ticket"}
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
                        {"id"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="fn">
                        {"$dmChannelID"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="fn">
                        {"$getUserVar"}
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
                        {"aid"}
                      </span>
                      <span className="kw">
                        {"]]]]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$c"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="cmt">
                        {"Message to send"}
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
                        {"msg"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="str">
                        {"Here is your ticket transcript, thank you for contacting support ❤️"}
                      </span>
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
                        {"The output URL"}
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
                        {"url"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      <span className="fn">
                        {"$httpResult"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"url"}
                      </span>
                      <span className="kw">
                        {"]]"}
                      </span>
                      {"\n\n"}
                      <span className="fn">
                        {"$c"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="cmt">
                        {"The message that is sent to the person who made the ticket via DM"}
                      </span>
                      <span className="kw">
                        {"]"}
                      </span>
                      {"\n"}
                      <span className="fn">
                        {"$channelSendMessage"}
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
                        {"id"}
                      </span>
                      <span className="kw">
                        {"];"}
                      </span>
                      <span className="fn">
                        {"$var"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="str">
                        {"msg"}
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
                        {"url"}
                      </span>
                      <span className="kw">
                        {"]]"}
                      </span>
                      {"\n\n"}
                      <span className="fn">
                        {"$c"}
                      </span>
                      <span className="kw">
                        {"["}
                      </span>
                      <span className="cmt">
                        {"Add more stuff here maybe send the transcript url to a staff channel or anything else."}
                      </span>
                      <span className="kw">
                        {"]"}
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
              <div className="mt-6 border-t border-[#1e2130] pt-6">
                <h3 className="text-sm font-bold text-white dark-text mb-3">
                  Known Limitations
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                    <span className="text-yellow-400 mt-0.5 flex-shrink-0">▸</span>
                    <div>
                      <strong className="text-gray-200">Always loops 200 times:</strong>
                      {" "}the loop always runs 200 iterations (maximum limit) regardless of how many messages are in
                      the channel, 1 message or 200 takes the same ~3 minutes. It's a BDFD limitation, there's no
                      early exit.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                    <span className="text-yellow-400 mt-0.5 flex-shrink-0">▸</span>
                    <div>
                      <strong className="text-gray-200">Embeds/Images show as placeholder:</strong>
                      {" "}Embeds and Images cannot be fetched using{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $getMessage
                      </code>
                      {" "}in BDFD, so they'll appear as{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        [embed/image, could not be retrieved]
                      </code>
                      {" "}instead.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                    <span className="text-yellow-400 mt-0.5 flex-shrink-0">▸</span>
                    <div>
                      <strong className="text-gray-200">Keeps deleting after the ticket is closed:</strong>
                      {" "}since the loop can't be stopped mid-way, it will keep deleting messages even after the
                      ticket is fully closed. If someone sends a message while the loop is still running, that
                      message will get deleted too.
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                    <span className="text-yellow-400 mt-0.5 flex-shrink-0">▸</span>
                    <div>
                      <strong className="text-gray-200">Same channel = transcript gets overwritten:</strong>
                      {" "}the URL is tied to the channel ID, so if you reuse a channel for a new ticket, the old
                      transcript is gone.
                    </div>
                  </li>
                </ul>
              </div>
            </section>
            <section id="ep-t" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  cdn.bdtools.xyz/t/&#123;hash&#125;
                </code>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Retrieve a stored transcript as plain text. The URL is returned by the create endpoint. The
                hash is a 16-character hex string derived from SHA-256 of the channel ID.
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
                URL Format
              </h3>
              <div className="code-block mb-5">
                <pre>
                  <span className="str">
                    {"https://cdn.bdtools.xyz/t/a1b2c3d4e5f6g7h8"}
                  </span>
                </pre>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK</span>
                <p className="text-sm text-gray-400 dark-text-3 mt-2 mb-2">
                  Content-Type:{" "}
                  <code className="font-mono text-[#818cf8]">text/plain</code>
                </p>
                <div className="code-block mt-2">
                  <pre>
                    {"Transcript for #ticket-0042 (My Cool Server)\nTicket Author: John (john)\nDate: 2026-05-25\n\nJohn (john): hey i need help with my purchase\nJane (jane): sure what seems to be the issue\nJohn (john): i got charged twice\nJane (jane): let me look into that for you\nJohn (john): thanks!"}
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">404 Not Found</span>
                <div className="code-block mt-2">
                  <pre>
                    {"Transcript not found."}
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
                    {"https://cdn.bdtools.xyz/t/"}
                  </span>
                  <span className="fn">
                    {"$var"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"hash"}
                  </span>
                  <span className="kw">
                    {"]]"}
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
