import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";
import { docsConfigScript } from "@/components/page/docs";

export const metadata = pageMetadata("docs-tools");

const config = {
  "PAGE_SECTIONS": [
    {
      "id": "overview",
      "label": "Overview"
    },
    {
      "id": "ep-character-escape",
      "label": "POST /character-escape"
    },
    {
      "id": "ep-character-unescape",
      "label": "POST /character-unescape"
    },
    {
      "id": "ep-permissions-calculate",
      "label": "POST /permissions/calculate"
    },
    {
      "id": "ep-permissions-decode",
      "label": "POST /permissions/decode"
    }
  ],
  "PREV_PAGE": {
    "url": "/docs/ticket-transcript",
    "label": "Ticket Transcript"
  },
  "NEXT_PAGE": {
    "url": "/docs/others",
    "label": "Other Endpoints"
  }
};

export default function ToolsDocsPage() {
  return (
    <Page
      kind="docs"
      slug="tools"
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
          <span className="mobile-drawer-title">Tools</span>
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
          <a className="sidebar-link" data-onclick="showSection('ep-character-escape')">
            POST /character-escape
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-character-unescape')">
            POST /character-unescape
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-permissions-calculate')">
            POST /permissions/calculate
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-permissions-decode')">
            POST /permissions/decode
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
            <span className="text-gray-300">Tools</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0 bdt-hide"
            >
              <svg
                className="w-4.5 h-4.5 text-orange-400"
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
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <SplitTitle
              className="text-2xl sm:text-3xl font-black text-white dark-text tracking-tight bdt-title"
              text="Tools"
              aria-label="Tools"
              last
            />
          </div>
          <p className="text-gray-400 dark-text-2 text-sm max-w-xl leading-relaxed">
            Escape/unescape BDFD special characters and calculate Discord permission bitfields. All
            endpoints are public and require no authentication.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="docs-layout">
          <aside className="left-sidebar">
            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-2 px-3">
              Tools
            </p>
            <nav className="space-y-0.5" id="leftNav">
              <a className="sidebar-link active" data-onclick="showSection('overview')">Overview</a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-character-escape')">
                POST /character-escape
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-character-unescape')">
                POST /character-unescape
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-permissions-calculate')">
                POST /permissions/calculate
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-permissions-decode')">
                POST /permissions/decode
              </a>
            </nav>
          </aside>
          <main className="min-w-0">
            <section id="overview" className="endpoint-section dark-surface fu scroll-fade">
              <h2 className="text-lg font-bold text-white dark-text mb-3">
                Overview
              </h2>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Escape/unescape BDFD special characters and calculate Discord permission bitfields. Accepts
                JSON or plain text input depending on the endpoint. All endpoints are public and require no
                authentication.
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
              </div>
              <div className="code-block">
                <pre>
                  <span className="cmt">
                    {"// Base URL for all tools endpoints"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"https://api.bdtools.xyz/tools"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-character-escape" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge post">POST</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /character-escape
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/character-escape')"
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
                Escapes BDFD special characters (
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">$</code>
                ,{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">;</code>
                ,{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">]</code>
                ,{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">\</code>
                ) into safe representations using your choice of escape style per character. Accepts JSON,
                returns plain text so the result can be copy-pasted directly.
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
                Request Body
              </h3>
              <div className="code-block mb-4">
                <pre>
                  <span className="kw">
                    {"{"}
                  </span>
                  {"\n  "}
                  <span className="key">
                    {"\"text\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="str">
                    {"\"$hello; world] test\\\\123\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n  "}
                  <span className="key">
                    {"\"rules\""}
                  </span>
                  <span className="kw">
                    {": {"}
                  </span>
                  {"\n    "}
                  <span className="key">
                    {"\"dollar\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="str">
                    {"\"a\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n    "}
                  <span className="key">
                    {"\"semicolon\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="str">
                    {"\"a\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n    "}
                  <span className="key">
                    {"\"bracket\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="str">
                    {"\"a\""}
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
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Fields
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-5">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>Type</th>
                      <th>Default</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>text</td>
                      <td>
                        <span className="param-type">string</span>
                        <span className="param-required">required</span>
                      </td>
                      <td className="text-gray-400 dark-text-3 font-mono text-sm">
                        —
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Raw BDScript code to escape.
                      </td>
                    </tr>
                    <tr>
                      <td>rules.dollar</td>
                      <td>
                        <span className="param-type">string</span>
                      </td>
                      <td className="text-gray-400 dark-text-3 font-mono text-sm">
                        <code className="font-mono text-[#818cf8]">"a"</code>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Escape style for{" "}
                        <code className="font-mono text-[#818cf8]">$</code>
                        .{" "}
                        <code className="font-mono text-[#818cf8]">"a"</code>
                        {" "}→{" "}
                        <code className="font-mono text-[#818cf8]">$$c[]</code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8]">"b"</code>
                        {" "}→{" "}
                        <code className="font-mono text-[#818cf8]">
                          %&#123;DOL&#125;%
                        </code>
                      </td>
                    </tr>
                    <tr>
                      <td>rules.semicolon</td>
                      <td>
                        <span className="param-type">string</span>
                      </td>
                      <td className="text-gray-400 dark-text-3 font-mono text-sm">
                        <code className="font-mono text-[#818cf8]">"a"</code>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Escape style for{" "}
                        <code className="font-mono text-[#818cf8]">;</code>
                        .{" "}
                        <code className="font-mono text-[#818cf8]">"a"</code>
                        {" "}→{" "}
                        <code className="font-mono text-[#818cf8]">\;</code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8]">"b"</code>
                        {" "}→{" "}
                        <code className="font-mono text-[#818cf8]">
                          %&#123;-SEMICOL-&#125;%
                        </code>
                      </td>
                    </tr>
                    <tr>
                      <td>rules.bracket</td>
                      <td>
                        <span className="param-type">string</span>
                      </td>
                      <td className="text-gray-400 dark-text-3 font-mono text-sm">
                        <code className="font-mono text-[#818cf8]">"a"</code>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Escape style for{" "}
                        <code className="font-mono text-[#818cf8]">]</code>
                        .{" "}
                        <code className="font-mono text-[#818cf8]">"a"</code>
                        {" "}→{" "}
                        <code className="font-mono text-[#818cf8]">\]</code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8]">"b"</code>
                        {" "}→{" "}
                        <code className="font-mono text-[#818cf8]">%ESCAPED%</code>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Escape Order
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Characters are escaped in a specific order to prevent conflicts:
              </p>
              <div className="code-block mb-5">
                <pre>
                  <span className="num">
                    {"1"}
                  </span>
                  {". Backslashes first  ("}
                  <span className="str">
                    {"\\"}
                  </span>
                  {" → "}
                  <span className="str">
                    {"\\\\"}
                  </span>
                  {")\n"}
                  <span className="num">
                    {"2"}
                  </span>
                  {". Semicolons        ("}
                  <span className="str">
                    {";"}
                  </span>
                  {" → "}
                  <span className="str">
                    {"\\;"}
                  </span>
                  {" "}
                  <span className="cmt">
                    {"or"}
                  </span>
                  {" "}
                  <span className="str">
                    {"%{-SEMICOL-}%"}
                  </span>
                  {")\n"}
                  <span className="num">
                    {"3"}
                  </span>
                  {". Closing brackets   ("}
                  <span className="str">
                    {"]"}
                  </span>
                  {" → "}
                  <span className="str">
                    {"\\]"}
                  </span>
                  {" "}
                  <span className="cmt">
                    {"or"}
                  </span>
                  {" "}
                  <span className="str">
                    {"%ESCAPED%"}
                  </span>
                  {")\n"}
                  <span className="num">
                    {"4"}
                  </span>
                  {". Dollar signs last  ("}
                  <span className="str">
                    {"$"}
                  </span>
                  {" → "}
                  <span className="str">
                    {"$$c[]"}
                  </span>
                  {" "}
                  <span className="cmt">
                    {"or"}
                  </span>
                  {" "}
                  <span className="str">
                    {"%{DOL}%"}
                  </span>
                  {")"}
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
                    <span className="str">
                      {"$$c[]hello\\; world\\] test\\\\123"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Missing Text</span>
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
                      {"\"Missing or invalid 'text' field.\""}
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
                      {"\"Invalid JSON body.\""}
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
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3 mt-5">
                Example Usage
              </h3>
              <div className="code-block mb-5">
                <pre>
                  <span className="fn">
                    {"$httpPost"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/character-escape"}
                  </span>
                  {";"}
                  <span className="kw">
                    {"{"}
                  </span>
                  <span className="str">
                    {"\"text\""}
                  </span>
                  {":"}
                  <span className="str">
                    {"\"$ping\""}
                  </span>
                  {","}
                  <span className="str">
                    {"\"rules\""}
                  </span>
                  {":"}
                  <span className="kw">
                    {"{"}
                  </span>
                  <span className="str">
                    {"\"dollar\""}
                  </span>
                  {":"}
                  <span className="str">
                    {"\"a\""}
                  </span>
                  <span className="kw">
                    {"}}"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-character-unescape" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge post">POST</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /character-unescape
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/character-unescape')"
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
                Reverses the escape operation. Accepts raw plain text (not JSON). Pass the escaper output
                directly as the request body. Both style A and style B patterns are detected and replaced
                automatically, so you don't need to specify which style was used.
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
                Request
              </h3>
              <div className="code-block mb-4">
                <pre>
                  {"POST /character-unescape\nContent-Type: text/plain\n\n"}
                  <span className="str">
                    {"$$c[]hello\\; world\\] test%{DOL}%"}
                  </span>
                </pre>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Just send the raw escaped text as the body. No JSON wrapper needed.
              </p>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Unescape Mappings
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-5">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Character</th>
                      <th>Style A Pattern</th>
                      <th>Style B Pattern</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <code className="font-mono text-[#818cf8]">$</code>
                      </td>
                      <td>
                        <code className="font-mono text-[#818cf8]">$$c[]</code>
                      </td>
                      <td>
                        <code className="font-mono text-[#818cf8]">
                          %&#123;DOL&#125;%
                        </code>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <code className="font-mono text-[#818cf8]">;</code>
                      </td>
                      <td>
                        <code className="font-mono text-[#818cf8]">\;</code>
                      </td>
                      <td>
                        <code className="font-mono text-[#818cf8]">
                          %&#123;-SEMICOL-&#125;%
                        </code>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <code className="font-mono text-[#818cf8]">]</code>
                      </td>
                      <td>
                        <code className="font-mono text-[#818cf8]">\]</code>
                      </td>
                      <td>
                        <code className="font-mono text-[#818cf8]">%ESCAPED%</code>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <code className="font-mono text-[#818cf8]">\</code>
                      </td>
                      <td>
                        <code className="font-mono text-[#818cf8]">\\</code>
                      </td>
                      <td className="text-gray-500 dark-text-3">—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-5">
                Mixed-style input is handled fine. Style A and style B patterns can appear in the same
                string.
              </p>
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
                    <span className="str">
                      {"$hello; world] test$"}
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
                      {"\"Internal server error.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3 mt-5">
                Example Usage
              </h3>
              <div className="code-block mb-5">
                <pre>
                  <span className="fn">
                    {"$httpPost"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/character-unescape"}
                  </span>
                  {";"}
                  <span className="str">
                    {"$$c[]hello"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section
              id="ep-permissions-calculate"
              className="endpoint-section dark-surface hidden scroll-fade"
            >
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge post">POST</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /permissions/calculate
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/permissions/calculate')"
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
                Calculates a Discord permission bitfield from a list of permission names. Uses BigInt
                internally so it handles values beyond{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  Number.MAX_SAFE_INTEGER
                </code>
                {" "}correctly. Unknown permission names are silently ignored.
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
                Request Body
              </h3>
              <div className="code-block mb-4">
                <pre>
                  <span className="kw">
                    {"{"}
                  </span>
                  {"\n  "}
                  <span className="key">
                    {"\"permissions\""}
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
                    {"\"Administrator\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n    "}
                  <span className="str">
                    {"\"Kick Members\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n    "}
                  <span className="str">
                    {"\"Ban Members\""}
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
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Fields
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-5">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>permissions</td>
                      <td>
                        <span className="param-type">array</span>
                        <span className="param-required">required</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Array of permission name strings (case-insensitive).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Supported Permissions (42 total)
              </h3>
              <div className="code-block mb-5">
                <pre>
                  <span className="cmt">
                    {"// General Server Permissions"}
                  </span>
                  {"\nCreate Invite, Manage Server, View Audit Log,\nView Server Insights, Administrator\n\n"}
                  <span className="cmt">
                    {"// Member Management"}
                  </span>
                  {"\nKick Members, Ban Members, Manage Nicknames,\nChange Nickname\n\n"}
                  <span className="cmt">
                    {"// Channel Management"}
                  </span>
                  {"\nManage Channels, Manage Roles, Manage Webhooks,\nView Channels\n\n"}
                  <span className="cmt">
                    {"// Text Permissions"}
                  </span>
                  {"\nSend Messages, Send Messages in Threads,\nCreate Public Threads, Create Private Threads,\nEmbed Links, Attach Files, Add Reactions,\nUse External Emoji, Use External Stickers,\nMention everyone here All Roles,\nManage Messages, Manage Threads,\nRead Message History, Send Text-to-Speech Messages,\nUse Application Commands\n\n"}
                  <span className="cmt">
                    {"// Voice Permissions"}
                  </span>
                  {"\nConnect, Speak, Video, Start Activities,\nUse Voice Activity, Priority Speaker,\nMute Members, Deafen Members, Move Members,\nRequest to Speak\n\n"}
                  <span className="cmt">
                    {"// Other Permissions"}
                  </span>
                  {"\nManage Emojis and Stickers, Manage Events"}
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
                      {"\"bitfield\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"14\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"hex\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"0xE\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"count\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"3"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"permissions\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    {"\n    "}
                    <span className="str">
                      {"\"Administrator\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="str">
                      {"\"Kick Members\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="str">
                      {"\"Ban Members\""}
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
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-5">
                Response Fields
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-5">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>bitfield</td>
                      <td>
                        <span className="param-type">string</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Decimal representation of the permission bitfield (as string to preserve precision).
                      </td>
                    </tr>
                    <tr>
                      <td>hex</td>
                      <td>
                        <span className="param-type">string</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Hexadecimal representation prefixed with{" "}
                        <code className="font-mono text-[#818cf8]">0x</code>
                        .
                      </td>
                    </tr>
                    <tr>
                      <td>count</td>
                      <td>
                        <span className="param-type">number</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Number of permissions that matched (unknown names are silently ignored).
                      </td>
                    </tr>
                    <tr>
                      <td>permissions</td>
                      <td>
                        <span className="param-type">array</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Resolved permission names with standardised casing.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Missing Permissions</span>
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
                      {"\"Missing or empty 'permissions' array.\""}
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
                      {"\"Invalid JSON body.\""}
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
                    {"\n  "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Unknown endpoint. Use /permissions/calculate or /permissions/decode\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3 mt-5">
                Example Usage
              </h3>
              <div className="code-block mb-5">
                <pre>
                  <span className="fn">
                    {"$httpPost"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/permissions/calculate"}
                  </span>
                  {";"}
                  <span className="kw">
                    {"{"}
                  </span>
                  <span className="str">
                    {"\"permissions\""}
                  </span>
                  {":"}
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"\"Administrator\""}
                  </span>
                  {","}
                  <span className="str">
                    {"\"Ban Members\""}
                  </span>
                  <span className="kw">
                    {"]}"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-permissions-decode" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge post">POST</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /permissions/decode
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/permissions/decode')"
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
                Performs the reverse operation: given a permission bitfield, returns the list of enabled
                permission names. Useful for debugging bot permission integers, checking what an invite link
                grants, or auditing existing bots.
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
                Request Body
              </h3>
              <div className="code-block mb-4">
                <pre>
                  <span className="kw">
                    {"{"}
                  </span>
                  {"\n  "}
                  <span className="key">
                    {"\"bitfield\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="str">
                    {"\"14\""}
                  </span>
                  {"\n"}
                  <span className="kw">
                    {"}"}
                  </span>
                </pre>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Fields
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-5">
                <table className="param-table">
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>bitfield</td>
                      <td>
                        <span className="param-type">string</span>
                        <span className="param-required">required</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Decimal or hex permission integer (BigInt-compatible, pass as string to preserve precision).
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
                      {"\"bitfield\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"14\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"hex\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"0xE\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"count\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="num">
                      {"3"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"permissions\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    {"\n    "}
                    <span className="str">
                      {"\"Administrator\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="str">
                      {"\"Kick Members\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n    "}
                    <span className="str">
                      {"\"Ban Members\""}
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
                <span className="status-badge error-client">400 Bad Request — Missing Bitfield</span>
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
                      {"\"Missing 'bitfield' field.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Invalid Bitfield</span>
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
                      {"\"Invalid bitfield value.\""}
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
                    {"\n  "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Unknown endpoint. Use /permissions/calculate or /permissions/decode\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3 mt-5">
                Example Usage
              </h3>
              <div className="code-block mb-5">
                <pre>
                  <span className="fn">
                    {"$httpPost"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/permissions/decode"}
                  </span>
                  {";"}
                  <span className="kw">
                    {"{"}
                  </span>
                  <span className="str">
                    {"\"bitfield\""}
                  </span>
                  {":"}
                  <span className="str">
                    {"\"14\""}
                  </span>
                  <span className="kw">
                    {"}"}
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
