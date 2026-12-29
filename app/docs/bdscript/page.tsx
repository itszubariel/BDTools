import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";
import { docsConfigScript } from "@/components/page/docs";

export const metadata = pageMetadata("docs-bdscript");

const config = {
  "PAGE_SECTIONS": [
    {
      "id": "overview",
      "label": "Overview"
    },
    {
      "id": "ep-bdscript-checker",
      "label": "POST /bdscript-checker"
    },
    {
      "id": "ep-function-check",
      "label": "GET /function-check"
    }
  ],
  "PREV_PAGE": {
    "url": "/docs/guild-list",
    "label": "Guild List"
  },
  "NEXT_PAGE": {
    "url": "/docs/ticket-transcript",
    "label": "Ticket Transcript"
  }
};

export default function BdscriptDocsPage() {
  return (
    <Page
      kind="docs"
      slug="bdscript"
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
          <span className="mobile-drawer-title">BDScript Checker</span>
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
          <a className="sidebar-link" data-onclick="showSection('ep-bdscript-checker')">
            POST /bdscript-checker
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-function-check')">
            GET /function-check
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
            <span className="text-gray-300">BDScript</span>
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
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <SplitTitle
              className="text-2xl sm:text-3xl font-black text-white dark-text tracking-tight bdt-title"
              text="BDScript"
              aria-label="BDScript"
              last
            />
          </div>
          <p className="text-gray-400 dark-text-2 text-sm max-w-xl leading-relaxed">
            Endpoints for working with BDScript, BDFD's scripting language. Includes a bdscript
            validator and function lookup.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="docs-layout">
          <aside className="left-sidebar">
            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-2 px-3">
              BDScript
            </p>
            <nav className="space-y-0.5" id="leftNav">
              <a className="sidebar-link active" data-onclick="showSection('overview')">Overview</a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-bdscript-checker')">
                POST /bdscript-checker
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-function-check')">
                GET /function-check
              </a>
            </nav>
          </aside>
          <main className="min-w-0">
            <section id="overview" className="endpoint-section dark-surface fu scroll-fade">
              <h2 className="text-lg font-bold text-white dark-text mb-3">
                Overview
              </h2>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Endpoints for working with BDScript, BDFD's scripting language. A code checker/validator
                that catches syntax errors before you run your code (used in `!run` in the BDFD Server), and
                a fuzzy function check/lookup to find the correct function name.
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
                    <strong className="text-gray-200">POST /bdscript-checker</strong>
                    {" "}is not rate limited.
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-sm text-gray-400 dark-text-3">
                  <span className="text-blue-400 mt-0.5 flex-shrink-0">▸</span>
                  {" "}
                  <span>
                    <strong className="text-gray-200">GET /function-check</strong>
                    {" "}is public and requires no authentication.
                  </span>
                </li>
              </ul>
              <div className="code-block">
                <pre>
                  <span className="cmt">
                    {"// Base URL for all BDScript endpoints"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"https://api.bdtools.xyz"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-bdscript-checker" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge post">POST</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /bdscript-checker
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/bdscript-checker')"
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
                Validates BDFD code for syntax errors, argument issues, and BDFD requirements. Returns
                detailed error messages with line numbers to help you fix issues quickly. Function
                definitions are loaded from a local JSON file for fast validation.
              </p>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                Input Sources
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-2">
                The API accepts code via two sources in the{" "}
                <code>code</code>
                {" "}field:
              </p>
              <ul className="text-sm text-gray-400 dark-text-3 list-disc list-inside mb-4 ml-2">
                <li>
                  <strong>Raw BDFD code:</strong>
                  {" "}Paste your code directly.
                </li>
                <li>
                  <strong>Pastebin URL:</strong>
                  {" "}Provide a link to a paste (standard or raw).
                </li>
              </ul>
              <div className="dark-surface bg-[#0a0c14] border border-[#2e3350] rounded-xl p-4 mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  Pastebin Support
                </h4>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-2">
                  <li>
                    •{" "}
                    <strong>Supported URLs:</strong>
                    {" "}Both standard (
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      https://pastebin.com/S6u3Ut7W
                    </code>
                    ) and raw (
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      https://pastebin.com/raw/S6u3Ut7W
                    </code>
                    ) formats are accepted.
                  </li>
                  <li>
                    •{" "}
                    <strong>Processing:</strong>
                    {" "}The API automatically converts standard URLs to raw URLs to fetch the content.
                  </li>
                  <li>
                    •{" "}
                    <strong>Safety:</strong>
                    {" "}Strict prefix checking, content size limited to 500KB, 5-second fetch timeout.
                  </li>
                </ul>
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
                  {" "}Rate limit: 60/min{" "}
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
              <div className="code-block mb-5">
                <pre>
                  <span className="kw">
                    {"{"}
                  </span>
                  {"\n  "}
                  <span className="key">
                    {"\"code\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="str">
                    {"\"$setUserVar[test;1;2;3;4]\""}
                  </span>
                  {"\n"}
                  <span className="kw">
                    {"}"}
                  </span>
                </pre>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Success Responses
              </h3>
              <div className="response-block mb-4">
                <span className="status-badge success">200 OK — With Errors</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"errors\""}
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
                      {"\"function\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$setUserVar\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n      "}
                    <span className="key">
                      {"\"line\""}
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
                      {"\"message\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$setUserVar - Too many arguments, expected up to 4, got 5\""}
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
                      {"\"hasErrors\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="kw">
                      {"true"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"statistics\""}
                    </span>
                    <span className="kw">
                      {": {"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"functions\""}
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
                      {"\"fakeFunctions\""}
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
                      {"\"arguments\""}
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
                    {"\n    "}
                    <span className="key">
                      {"\"variables\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    <span className="str">
                      {"\"points\""}
                    </span>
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
              <div className="response-block mb-5">
                <span className="status-badge success">200 OK — No Errors</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"errors\""}
                    </span>
                    <span className="kw">
                      {": [],"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"hasErrors\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="kw">
                      {"false"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"statistics\""}
                    </span>
                    <span className="kw">
                      {": {"}
                    </span>
                    {"\n    "}
                    <span className="key">
                      {"\"functions\""}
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
                    {"\n    "}
                    <span className="key">
                      {"\"fakeFunctions\""}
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
                      {"\"arguments\""}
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
                    {"\n    "}
                    <span className="key">
                      {"\"variables\""}
                    </span>
                    <span className="kw">
                      {": ["}
                    </span>
                    <span className="str">
                      {"\"level\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"points\""}
                    </span>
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
                    <strong className="text-gray-300">Statistics Object:</strong>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          functions
                        </code>
                        {" "}- Total number of{" "}
                        <strong>real</strong>
                        {" "}(known) function calls in the code
                      </li>
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          fakeFunctions
                        </code>
                        {" "}- Total number of{" "}
                        <strong>fake</strong>
                        {" "}(unknown) function calls that don't exist in BDFD
                      </li>
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          arguments
                        </code>
                        {" "}- Total number of arguments across all functions
                      </li>
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          variables
                        </code>
                        {" "}- Array of unique variable names used (sorted alphabetically). Includes variable get/set
                        functions, extracts only the first argument (variable name), deduplicates, and only includes
                        static names.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3 mt-6">
                Validation Features
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                The validator performs comprehensive checks to catch errors before your code runs:
              </p>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  1. Unknown Functions
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Warns if a function doesn't exist in the BDFD function list. All unknown functions show
                  warnings, including those nested inside other function arguments.
                </p>
                <p className="text-xs text-gray-500 italic mt-2">
                  <strong className="text-gray-300">Note:</strong>
                  {" "}Only{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">$</code>
                  {" "}by itself (without a function name) is treated as a literal string and won't trigger a
                  warning. Everything else that starts with{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">$</code>
                  {" "}followed by a name is treated as a function call.
                </p>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  2. Argument Count Validation
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Validates minimum and maximum argument counts. Handles functions with multiple signatures
                  (different argument patterns).
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">
                  Argument Counting Rules:
                </p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4">
                  <li>
                    • No brackets:{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $function
                    </code>
                    {" "}= 0 arguments
                  </li>
                  <li>
                    • Empty brackets:{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $function[]
                    </code>
                    {" "}= 1 empty argument
                  </li>
                  <li>
                    • Semicolons separate arguments:{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $function[A;B]
                    </code>
                    {" "}= 2 arguments
                  </li>
                  <li>
                    • Trailing semicolon counts:{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $function[A;]
                    </code>
                    {" "}= 2 arguments (second is empty)
                  </li>
                </ul>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  3. Empty Argument Validation
                </h4>
                <p className="text-sm text-gray-400 dark-text-3">
                  Checks if empty arguments are allowed based on function definition.
                </p>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  4. Enum Validation
                </h4>
                <p className="text-sm text-gray-400 dark-text-3">
                  Validates that enum arguments use valid values from the allowed list.
                </p>
                <div className="code-block mt-3">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"function\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$addButtonCV2\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"line\""}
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
                      {"\"message\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$addButtonCV2 - Expected valid enum value in position 3, got 'invalid'. Valid values: danger, link, primary, secondary, success\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  5. Type Validation
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Validates argument types including Number, Boolean, Integer, and Snowflake (Discord IDs).
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">
                  Type Rules:
                </p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4">
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Number/Integer:</strong>
                    {" "}Must be numeric (e.g.,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      123
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      -45
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      3.14
                    </code>
                    )
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Boolean:</strong>
                    {" "}Must be{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      true
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      false
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      yes
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      no
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      1
                    </code>
                    , or{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      0
                    </code>
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Snowflake:</strong>
                    {" "}Must be 17-19 digit Discord ID
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>
                        <strong className="text-gray-300">Special case - $roleGrant:</strong>
                        {" "}Requires{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          +
                        </code>
                        {" "}or{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          -
                        </code>
                        {" "}operator before role ID
                      </li>
                      <li>
                        •{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          +123456789012345678
                        </code>
                        {" "}adds the role
                      </li>
                      <li>
                        •{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          -123456789012345678
                        </code>
                        {" "}removes the role
                      </li>
                      <li>
                        •{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          123456789012345678
                        </code>
                        {" "}without operator will error
                      </li>
                      <li>
                        • Works with find functions:{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          +$findRole[Staff]
                        </code>
                      </li>
                    </ul>
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">URL:</strong>
                    {" "}Must be a valid{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      http://
                    </code>
                    {" "}or{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      https://
                    </code>
                    {" "}URL, only validated for pure{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      URL
                    </code>
                    {" "}type arguments, not{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      String | URL
                    </code>
                    {" "}unions.
                  </li>
                </ul>
                <p className="text-xs text-gray-400 dark-text-3 mt-2">
                  <strong className="text-gray-300">Special Value:</strong>
                  {" "}The BDFD special value{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    !unchanged
                  </code>
                  {" "}is recognized in{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $modifyChannel
                  </code>
                  ,{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $modifyRole
                  </code>
                  , and{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $editThread
                  </code>
                  {" "}only and skips type validation. This value indicates "keep the current value unchanged".
                </p>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  6. JSON Syntax Validation
                </h4>
                <p className="text-sm text-gray-400 dark-text-3">
                  Validates JSON syntax in{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $jsonParse
                  </code>
                  {" "}to catch malformed JSON.
                </p>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  7. Bracket Matching
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Detects unclosed brackets during function extraction.
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">Important:</p>
                <p className="text-xs text-gray-400 dark-text-3 mb-2">
                  Escaped brackets{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">\]</code>
                  {" "}don't count as closing brackets because they're part of the text content.
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">Examples:</p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4">
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $sendMessage[hello\]
                    </code>
                    {" "}→ Error (escaped bracket, missing actual closing bracket)
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $sendMessage[hello\]]
                    </code>
                    {" "}→ Valid (escaped bracket as content, then closing bracket)
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $sendMessage[hello
                    </code>
                    {" "}→ Error (missing closing bracket)
                  </li>
                </ul>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  7a. Invalid Bracket Wrapping
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Detects accidentally doubled brackets in function arguments.
                </p>
                <p className="text-xs text-gray-400 dark-text-3 mb-2">
                  <strong className="text-gray-300">Why this happens:</strong>
                  {" "}BDFD uses single brackets{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">[]</code>
                  {" "}with semicolons to separate arguments. Writing{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $function[[arg]]
                  </code>
                  {" "}instead of{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $function[arg]
                  </code>
                  {" "}is always invalid.
                </p>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  8. Unclosed Blocks
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Detects unclosed control flow blocks like{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $if
                  </code>
                  ,{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $try
                  </code>
                  , and{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $async
                  </code>
                  .
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">
                  Scope-aware matching:
                </p>
                <p className="text-xs text-gray-400 dark-text-3 mb-2">
                  Blocks are matched within their nesting scope. A{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $if
                  </code>
                  {" "}inside a function argument must be closed inside that same argument. The{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $endif
                  </code>
                  {" "}outside won't match it.
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">Examples:</p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4 mb-2">
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $description[$if[x==y]ok]$endif
                    </code>
                    {" "}- Error: $if inside $description is unclosed
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $description[$if[x==y]ok$endif]
                    </code>
                    {" "}- Valid: $if and $endif both inside $description
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $if[x==y]$sendMessage[ok]$endif
                    </code>
                    {" "}- Valid: both at top level
                  </li>
                </ul>
                <p className="text-xs font-semibold text-gray-300 mb-1">
                  Block Pairs:
                </p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4">
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $if
                    </code>
                    {" "}...{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $endif
                    </code>
                    {" "}(note:{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $else
                    </code>
                    {" "}is optional)
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $try
                    </code>
                    {" "}...{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $endtry
                    </code>
                    {" "}(note:{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $catch
                    </code>
                    {" "}is optional)
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $async
                    </code>
                    {" "}...{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $endasync
                    </code>
                  </li>
                </ul>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  9. Multiple $else and $catch Detection
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">Detects:</p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4 mb-2">
                  <li>
                    • Multiple{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $else
                    </code>
                    {" "}statements in the same{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $if
                    </code>
                    {" "}block (only one allowed)
                  </li>
                  <li>
                    • Multiple{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $catch
                    </code>
                    {" "}statements in the same{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $try
                    </code>
                    {" "}block (only one allowed)
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $elseif
                    </code>
                    {" "}appearing after{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $else
                    </code>
                    {" "}in the same{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $if
                    </code>
                    {" "}block
                  </li>
                </ul>
                <p className="text-xs text-gray-400 dark-text-3 mb-2">
                  The correct order for{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $if
                  </code>
                  {" "}blocks is:{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $if
                  </code>
                  {" "}→{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $elseif
                  </code>
                  {" "}(optional) →{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $else
                  </code>
                  {" "}(optional)
                </p>
                <div className="space-y-2">
                  <div className="code-block mb-2">
                    <pre>
                      <span className="kw">
                        {"{"}
                      </span>
                      {"\n  "}
                      <span className="key">
                        {"\"function\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"$else\""}
                      </span>
                      <span className="kw">
                        {","}
                      </span>
                      {"\n  "}
                      <span className="key">
                        {"\"line\""}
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
                        {"\"message\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"Multiple $else statements in the same $if block (started on line 1). Only one $else is allowed per $if block.\""}
                      </span>
                      {"\n"}
                      <span className="kw">
                        {"}"}
                      </span>
                    </pre>
                  </div>
                  <div className="code-block mb-2">
                    <pre>
                      <span className="kw">
                        {"{"}
                      </span>
                      {"\n  "}
                      <span className="key">
                        {"\"function\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"$catch\""}
                      </span>
                      <span className="kw">
                        {","}
                      </span>
                      {"\n  "}
                      <span className="key">
                        {"\"line\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="num">
                        {"4"}
                      </span>
                      <span className="kw">
                        {","}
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
                        {"\"Multiple $catch statements in the same $try block (started on line 1). Only one $catch is allowed per $try block.\""}
                      </span>
                      {"\n"}
                      <span className="kw">
                        {"}"}
                      </span>
                    </pre>
                  </div>
                  <div className="code-block">
                    <pre>
                      <span className="kw">
                        {"{"}
                      </span>
                      {"\n  "}
                      <span className="key">
                        {"\"function\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"$elseif\""}
                      </span>
                      <span className="kw">
                        {","}
                      </span>
                      {"\n  "}
                      <span className="key">
                        {"\"line\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="num">
                        {"6"}
                      </span>
                      <span className="kw">
                        {","}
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
                        {"\"$elseif cannot appear after $else in the same $if block (started on line 1). Use $elseif before $else.\""}
                      </span>
                      {"\n"}
                      <span className="kw">
                        {"}"}
                      </span>
                    </pre>
                  </div>
                </div>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  10. Context Validation (Parent-Child Relationships)
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Ensures context-dependent functions have their required parent functions defined{" "}
                  <strong className="text-gray-300">before</strong>
                  {" "}use.
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">
                  Order Checking:
                </p>
                <p className="text-xs text-gray-400 dark-text-3 mb-2">
                  Parent must be defined before child, checking both line number and position within the line.
                  This allows multiple related functions on the same line:
                </p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4 mb-3">
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $jsonParse[&#123;&#125;] $jsonArray[eLog] $jsonPretty[3]
                    </code>
                    {" "}- Valid: Correct order
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $jsonArray[eLog] $jsonParse[&#123;&#125;]
                    </code>
                    {" "}- Error: Wrong order
                  </li>
                </ul>
                <div className="ml-4 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-gray-300 mb-1">
                      Modal Components:
                    </p>
                    <p className="text-xs text-gray-400 dark-text-3">
                      •{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $addTextInput
                      </code>
                      {" "}requires{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $newModal
                      </code>
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-300 mb-1">
                      Select Menus:
                    </p>
                    <p className="text-xs text-gray-400 dark-text-3">
                      •{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $addSelectMenuOption
                      </code>
                      {" "}requires{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $newSelectMenu
                      </code>
                      {" "}or{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $editSelectMenu
                      </code>
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-300 mb-1">
                      Components v2:
                    </p>
                    <ul className="text-xs text-gray-400 dark-text-3 space-y-1">
                      <li>
                        •{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addThumbnail
                        </code>
                        {" "}requires{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addSection
                        </code>
                      </li>
                      <li>
                        •{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addMediaGalleryItem
                        </code>
                        {" "}requires{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addMediaGallery
                        </code>
                      </li>
                      <li>
                        •{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addButtonCV2
                        </code>
                        {" "}requires{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addActionRow
                        </code>
                        {" "}or{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addSection
                        </code>
                      </li>
                      <li>
                        •{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addUserSelect
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addRoleSelect
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addMentionableSelect
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addChannelSelect
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addStringSelect
                        </code>
                        {" "}require{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addActionRow
                        </code>
                      </li>
                      <li>
                        •{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addStringSelectOption
                        </code>
                        {" "}requires{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addStringSelect
                        </code>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-300 mb-1">
                      Text Splitting:
                    </p>
                    <p className="text-xs text-gray-400 dark-text-3">
                      •{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $splitText
                      </code>
                      ,{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $getTextSplitLength
                      </code>
                      ,{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $joinSplitText
                      </code>
                      , etc. require{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $textSplit
                      </code>
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-300 mb-1">
                      JSON Functions:
                    </p>
                    <p className="text-xs text-gray-400 dark-text-3">
                      •{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $json
                      </code>
                      ,{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $jsonUnset
                      </code>
                      ,{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $jsonArray
                      </code>
                      , etc. require{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $jsonParse
                      </code>
                      {" "}or{" "}
                      <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                        $jsonSet
                      </code>
                    </p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2 italic">
                  <strong className="text-gray-300">Note:</strong>
                  {" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $addTextDisplay
                  </code>
                  {" "}and{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $addSeparator
                  </code>
                  {" "}can exist without a parent (optional).
                </p>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  11. Components v2 Validation Rules
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Validates BDFD's requirements for Components v2 to catch errors before running code.
                </p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4">
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Sections:</strong>
                    {" "}Must have at least 1 Text Display and 1 accessory (thumbnail or button); Duplicate section
                    IDs are not allowed (each section needs a unique ID)
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Containers:</strong>
                    {" "}Must have at least 1 child component
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Media Galleries:</strong>
                    {" "}Must have at least 1 media item
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Action Rows:</strong>
                    {" "}Cannot mix buttons and select menus
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Limits:</strong>
                    {" "}Maximum 5 buttons or 1 select menu per action row
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Parent-Child Order:</strong>
                    {" "}Parents must be defined before children reference them; Empty required parent IDs trigger
                    errors
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">Select Menus:</strong>
                    {" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $newSelectMenu
                    </code>
                    {" "}and{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $editSelectMenu
                    </code>
                    {" "}must have at least 1 option;{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $addStringSelect
                    </code>
                    {" "}must have at least 1 option; Max value cannot exceed the number of options (you can't select
                    25 items if you only have 1 option)
                  </li>
                </ul>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  12. Modal Text Input Validation
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Validates{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $addTextInput
                  </code>
                  {" "}arguments beyond just requiring{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $newModal
                  </code>
                  .
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">Rules:</p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4 mb-2">
                  <li>
                    • Min and max length must be integers between 0 and 4000
                  </li>
                  <li>• Min cannot exceed max</li>
                  <li>
                    • Value cannot exceed 4000 characters (resolved after escape sequences)
                  </li>
                  <li>• Placeholder cannot exceed 100 characters</li>
                  <li>
                    • All checks skipped when values contain variable or number-returning functions
                  </li>
                </ul>
                <p className="text-xs font-semibold text-gray-300 mb-1">
                  Example Errors:
                </p>
                <div className="code-block mb-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"function\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$addTextInput\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"line\""}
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
                      {"\"message\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$addTextInput - Minimum length must be between 0 and 4000, got 5000\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
                <div className="code-block mb-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"function\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$addTextInput\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"line\""}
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
                      {"\"message\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$addTextInput - Minimum length (10) cannot be greater than Maximum length (5)\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
                <div className="code-block">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"function\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$addTextInput\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"line\""}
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
                      {"\"message\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$addTextInput - Placeholder cannot exceed 100 characters, got 150\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  13. Negative Number Validation
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Validates that functions which don't accept negative numbers receive valid values.
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">
                  Functions checked:
                </p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4">
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $random
                    </code>
                    {" "}- Both min and max must be &gt;= 0
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $cropText
                    </code>
                    {" "}- Cannot accept negative values
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $sqrt
                    </code>
                    {" "}- Cannot accept negative values
                  </li>
                </ul>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  14. Min/Max Value Validation
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Validates min and max value constraints for select menus.
                </p>
                <div className="ml-4 space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-gray-300 mb-1">
                      $newSelectMenu / $editSelectMenu:
                    </p>
                    <ul className="text-xs text-gray-400 dark-text-3 space-y-1">
                      <li>
                        • Min must be &gt;= 0
                      </li>
                      <li>
                        • Max must be &lt;= 25
                      </li>
                      <li>
                        • Min must be &lt; Max (strict inequality)
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-300 mb-1">
                      CompV2 Select Menus ($addUserSelect, $addRoleSelect, $addChannelSelect,
                      $addMentionableSelect, $addStringSelect):
                    </p>
                    <ul className="text-xs text-gray-400 dark-text-3 space-y-1">
                      <li>
                        • Min must be &gt;= 0
                      </li>
                      <li>
                        • Max must be &lt;= 25
                      </li>
                      <li>
                        • Min must be &lt;= Max (can be equal)
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  15. Variable Name Validation
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Validates that "Variable name" arguments contain literal string names, not function calls.
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">
                  Affected functions:
                </p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4 mb-2">
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $userLeaderboard[Variable name;Sort]
                    </code>
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $serverLeaderboard[Variable name;Sort]
                    </code>
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $globalUserLeaderboard[Variable name;Sort]
                    </code>
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $getLeaderboardPosition[Variable type;Variable name;Sort;ID]
                    </code>
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $getLeaderboardValue[Variable type;Variable name;Sort;Position;Return type]
                    </code>
                  </li>
                </ul>
                <p className="text-xs text-gray-400 dark-text-3">
                  <strong className="text-gray-300">Why?</strong>
                  {" "}These functions expect a literal variable name (like{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    "points"
                  </code>
                  {" "}or{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    "level"
                  </code>
                  ), not a dynamic value. Even variable functions like{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    $getUserVar[]
                  </code>
                  {" "}are not allowed.
                </p>
              </div>
              <div className="mb-5">
                <h4 className="text-sm font-bold text-gray-200 mb-2">
                  16. Function Context Compatibility
                </h4>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Validates that functions are used in compatible contexts.
                </p>
                <p className="text-xs font-semibold text-gray-300 mb-1">Rules:</p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4 mb-2">
                  <li>
                    •{" "}
                    <strong className="text-gray-300">
                      Embed builders cannot be inside message senders:
                    </strong>
                    <ul className="ml-4 mt-1 space-y-1">
                      <li>
                        - Embed builders:{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $description
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $title
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $footer
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $author
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $addField
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $color
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $thumbnail
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $image
                        </code>
                        , etc.
                      </li>
                      <li>
                        - Message senders:{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $sendMessage
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $channelSendMessage
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $dm
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $reply
                        </code>
                        ,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $replyIn
                        </code>
                      </li>
                    </ul>
                  </li>
                  <li>
                    •{" "}
                    <strong className="text-gray-300">
                      Message senders cannot be nested inside other functions
                    </strong>
                    {" "}(except control flow like{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $if
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $else
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $try
                    </code>
                    , etc.): Message senders are actions that send messages, they don't return values
                  </li>
                </ul>
                <p className="text-xs font-semibold text-gray-300 mb-1">
                  Valid examples:
                </p>
                <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4">
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $if[x==y]$sendMessage[yes]$endif
                    </code>
                    {" "}- Valid: control flow is allowed
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $setUserVar[x;$sendMessage[hi]]
                    </code>
                    {" "}- Valid: variable functions can contain anything
                  </li>
                  <li>
                    •{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $setUserVar[x;$description[hello]]
                    </code>
                    {" "}- Valid: variable functions can contain anything
                  </li>
                </ul>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                Variable Bypass System
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-3">
                When arguments contain{" "}
                <strong className="text-gray-300">variables</strong>
                ,{" "}
                <strong className="text-gray-300">ID-returning functions</strong>
                ,{" "}
                <strong className="text-gray-300">number-returning functions</strong>
                ,{" "}
                <strong className="text-gray-300">boolean-returning functions</strong>
                , or the{" "}
                <strong className="text-gray-300">special value !unchanged</strong>
                , the validator automatically skips certain validations because their values are dynamic,
                unknown at validation time, or have special meaning.
              </p>
              <div className="ml-4 mb-5 space-y-3">
                <div>
                  <p className="text-xs font-semibold text-gray-300 mb-1">
                    Variable functions that trigger bypass:
                  </p>
                  <p className="text-xs text-gray-400 dark-text-3">
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $var[]
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $getUserVar[]
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $getServerVar[]
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $getChannelVar[]
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $getVar[]
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $message[]
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $noMentionMessage
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $mentioned[]
                    </code>
                    {" "}
                    <span className="text-gray-500">(user input)</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-300 mb-1">
                    ID-returning functions (skip snowflake validation):
                  </p>
                  <p className="text-xs text-gray-400 dark-text-3">
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $authorID
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $channelID
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $messageID
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $guildID
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $findChannel
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $findRole
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $findUser
                    </code>
                    , and 20+ more ID functions
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-300 mb-1">
                    Number-returning functions (skip number validation):
                  </p>
                  <p className="text-xs text-gray-400 dark-text-3">
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $sum
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $random
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $membersCount
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $boostCount
                    </code>
                    , and 30+ more count/math functions
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-300 mb-1">
                    Boolean-returning functions (skip boolean validation):
                  </p>
                  <p className="text-xs text-gray-400 dark-text-3">
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $isBot
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $checkCondition
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $hasRole
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $channelExists
                    </code>
                    , and 20+ more check/is functions
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-300 mb-1">
                    Special values:
                  </p>
                  <p className="text-xs text-gray-400 dark-text-3">
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      !unchanged
                    </code>
                    {" "}- Works in{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $modifyChannel
                    </code>
                    ,{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $modifyRole
                    </code>
                    , and{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $editThread
                    </code>
                    {" "}only
                  </p>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-5">
                Escape Sequences
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-3">
                The validator properly handles BDFD escape sequences:
              </p>
              <div className="overflow-x-auto mb-5">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#2e3350]">
                      <th className="text-left py-2 px-3 text-gray-300 font-semibold">
                        Escape
                      </th>
                      <th className="text-left py-2 px-3 text-gray-300 font-semibold">
                        Result
                      </th>
                      <th className="text-left py-2 px-3 text-gray-300 font-semibold">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-400 dark-text-3">
                    <tr className="border-b border-[#1e2130]">
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $c[]
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        Escaped dollar sign (displays $ as text)
                      </td>
                    </tr>
                    <tr className="border-b border-[#1e2130]">
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          \;
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          ;
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        Escaped semicolon (includes ; in argument)
                      </td>
                    </tr>
                    <tr className="border-b border-[#1e2130]">
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          \]
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          ]
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        Escaped closing bracket (includes ] in argument)
                      </td>
                    </tr>
                    <tr className="border-b border-[#1e2130]">
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          \\
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          \
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        Escaped backslash (displays \ as text)
                      </td>
                    </tr>
                    <tr className="border-b border-[#1e2130]">
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          %&#123;DOL&#125;%
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $
                        </code>
                      </td>
                      <td className="py-2 px-3">Alternative dollar escape</td>
                    </tr>
                    <tr className="border-b border-[#1e2130]">
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          %&#123;-SEMICOL-&#125;%
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          ;
                        </code>
                      </td>
                      <td className="py-2 px-3">Alternative semicolon escape</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          %ESCAPED%
                        </code>
                      </td>
                      <td className="py-2 px-3">
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          ]
                        </code>
                      </td>
                      <td className="py-2 px-3">Alternative bracket escape</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Multi-line Code Support
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-5">
                The API automatically handles multi-line code with line breaks. Users can type their code
                naturally with proper formatting, and the API will parse it correctly.
              </p>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Error Sorting
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-5">
                Errors are automatically sorted by line number for easier debugging. This helps you fix
                issues from top to bottom.
              </p>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3 mt-6">
                Error Responses
              </h3>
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
                      {"\"Missing or invalid 'code' field\""}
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
                    Paste this into a BDFD command to validate user-provided code. Capture the code with{" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      $message
                    </code>
                    {" "}and store it in a variable to prevent BDFD from executing it.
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
                        {"$message"}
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
                        {"Bearer BDTools-YOUR_API_KEY_HERE"}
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
                        {"https://api.bdtools.xyz/bdscript-checker"}
                      </span>
                      <span className="kw">
                        {";"}
                      </span>
                      {"\n"}
                      <span className="kw">
                        {"{"}
                      </span>
                      {"\n  "}
                      <span className="str">
                        {"\"code\""}
                      </span>
                      <span className="kw">
                        {":"}
                      </span>
                      {" "}
                      <span className="str">
                        {"\"$var[code]\""}
                      </span>
                      {"\n"}
                      <span className="kw">
                        {"}"}
                      </span>
                      {"\n"}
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
                        <strong className="text-gray-300">How it works:</strong>
                        <ol className="list-decimal list-inside mt-2 space-y-1">
                          <li>
                            User types:{" "}
                            <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                              !run $sendMessage[Hello World!]
                            </code>
                          </li>
                          <li>
                            <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                              $message
                            </code>
                            {" "}captures the raw code after the command
                          </li>
                          <li>
                            Store it in{" "}
                            <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                              $var[code]
                            </code>
                            {" "}to prevent execution
                          </li>
                          <li>Send to API for validation</li>
                          <li>
                            Display the result with{" "}
                            <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                              $httpResult
                            </code>
                          </li>
                        </ol>
                      </div>
                    </div>
                  </div>
                  <div className="dark-surface bg-[#0a0c14] border border-[#2e3350] rounded-xl p-4 mt-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-5 h-5 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center flex-shrink-0 mt-0.5"
                      >
                        <svg
                          className="w-3 h-3 text-yellow-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                          />
                        </svg>
                      </div>
                      <div className="text-xs text-gray-400 dark-text-3 leading-relaxed">
                        <strong className="text-yellow-400">Important:</strong>
                        {" "}Always store the code in a{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $var
                        </code>
                        {" "}before using it in JSON. If you use{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $message
                        </code>
                        {" "}directly in the JSON, BDFD will execute the code instead of sending it as text.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section id="ep-function-check" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /function-check
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/function-check')"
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
                Looks up a BDFD function by name using fuzzy matching. Useful for finding the correct
                function name when you're unsure of the exact spelling. Accepts the function name with or
                without the{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">$</code>
                {" "}prefix, with or without brackets.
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
                Input Methods
              </h3>
              <p className="text-xs text-gray-400 dark-text-3 mb-1">
                In priority order:
              </p>
              <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4 mb-5">
                <li>
                  • Path parameter:{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    /function-check/sendMessage
                  </code>
                </li>
                <li>
                  • Query parameter:{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    ?input=sendMessage
                  </code>
                </li>
                <li>
                  • POST body:{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    &#123; "input": "sendMessage" &#125;
                  </code>
                </li>
              </ul>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Query Parameters
              </h3>
              <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4 mb-5">
                <li>
                  •{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    input
                  </code>
                  {" "}(string, optional). The function name to look up
                </li>
              </ul>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Success Response
              </h3>
              <div className="response-block mb-4">
                <span className="status-badge success">200 OK</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"input\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"sendmesage\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"normalizedInput\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"sendmesage\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"matchedFunction\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$sendMessage\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"suggestedFunction\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"$sendMessage[]\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"exact\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="kw">
                      {"false"}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"confidence\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"82%\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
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
                    <strong className="text-gray-300">Response Fields:</strong>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          input
                        </code>
                        {" "}- The raw input you provided
                      </li>
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          normalizedInput
                        </code>
                        {" "}- Input after stripping{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          $
                        </code>
                        , brackets, and whitespace
                      </li>
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          matchedFunction
                        </code>
                        {" "}- The best matching BDFD function name
                      </li>
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          suggestedFunction
                        </code>
                        {" "}- Same but with empty brackets appended
                      </li>
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          exact
                        </code>
                        {" "}is{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          true
                        </code>
                        {" "}if exact match,{" "}
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          false
                        </code>
                        {" "}if fuzzy
                      </li>
                      <li>
                        <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                          confidence
                        </code>
                        {" "}- How confident the matcher is (100% = exact match)
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                Example Requests
              </h3>
              <ul className="text-xs text-gray-400 dark-text-3 space-y-1 ml-4 mb-5">
                <li>
                  •{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    /function-check/sendMessage
                  </code>
                  {" "}- exact match
                </li>
                <li>
                  •{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    /function-check/sendmesage
                  </code>
                  {" "}- fuzzy match
                </li>
                <li>
                  •{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    /function-check/$getUserVar
                  </code>
                  {" "}- strips $ automatically
                </li>
                <li>
                  •{" "}
                  <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                    /function-check/$setUserVar[name;value]
                  </code>
                  {" "}- strips brackets automatically
                </li>
              </ul>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Error Responses
              </h3>
              <div className="response-block mb-2">
                <span className="status-badge error-client">400 Bad Request</span>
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
                      {"\"Missing function input.\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"hint\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Call /function-check/<function-name> or provide ?input=<function-name>\""}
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
                    {"\n  "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"No matching function found.\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"input\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"xyzqwerty\""}
                    </span>
                    {"\n"}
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
                    {"https://api.bdtools.xyz/function-check/sendMessage"}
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
