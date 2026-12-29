import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";
import { docsConfigScript } from "@/components/page/docs";

export const metadata = pageMetadata("docs-others");

const config = {
  "PAGE_SECTIONS": [
    {
      "id": "overview",
      "label": "Overview"
    },
    {
      "id": "ep-random-word",
      "label": "GET /random-word"
    },
    {
      "id": "ep-validate-word",
      "label": "GET /validate-word"
    },
    {
      "id": "ep-random-pokemon",
      "label": "GET /random-pokemon"
    },
    {
      "id": "ep-number-shortener",
      "label": "GET /number-shortener"
    },
    {
      "id": "ep-json-validator",
      "label": "POST /json-validator"
    }
  ],
  "PREV_PAGE": {
    "url": "/docs/tools",
    "label": "Tools"
  },
  "NEXT_PAGE": {
    "url": "/docs",
    "label": "Back to Docs"
  }
};

export default function OthersDocsPage() {
  return (
    <Page
      kind="docs"
      slug="others"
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
          <span className="mobile-drawer-title">Other Endpoints</span>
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
          <a className="sidebar-link" data-onclick="showSection('ep-random-word')">GET /random-word</a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-validate-word')">
            GET /validate-word
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-random-pokemon')">
            GET /random-pokemon
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-number-shortener')">
            GET /number-shortener
          </a>
          {" "}
          <a className="sidebar-link" data-onclick="showSection('ep-json-validator')">
            POST /json-validator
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
            <span className="text-gray-300">Other Endpoints</span>
          </nav>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-9 h-9 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center flex-shrink-0 bdt-hide"
            >
              <svg
                className="w-4.5 h-4.5 text-yellow-400"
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
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <SplitTitle
              className="text-2xl sm:text-3xl font-black text-white dark-text tracking-tight bdt-title"
              text="Other Endpoints"
              aria-label="Other Endpoints"
              last
            />
          </div>
          <p className="text-gray-400 dark-text-2 text-sm max-w-xl leading-relaxed">
            Useful general-purpose utilities not directly related to BDFD. Generate random words,
            validate guesses, fetch Pokemon information, shorten numbers, and validate JSON for your
            Discord bots.
          </p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="docs-layout">
          <aside className="left-sidebar">
            <p className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-2 px-3">
              Other Endpoints
            </p>
            <nav className="space-y-0.5" id="leftNav">
              <a className="sidebar-link active" data-onclick="showSection('overview')">Overview</a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-random-word')">
                GET /random-word
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-validate-word')">
                GET /validate-word
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-random-pokemon')">
                GET /random-pokemon
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-number-shortener')">
                GET /number-shortener
              </a>
              {" "}
              <a className="sidebar-link" data-onclick="showSection('ep-json-validator')">
                POST /json-validator
              </a>
            </nav>
          </aside>
          <main className="min-w-0">
            <section id="overview" className="endpoint-section dark-surface fu scroll-fade">
              <h2 className="text-lg font-bold text-white dark-text mb-3">
                Overview
              </h2>
              <p className="text-sm text-gray-400 dark-text-3 leading-relaxed mb-4">
                Utility endpoints for building word games, Pokemon features, data formatting, and JSON
                validation in Discord bots. Generate random 5-letter words from a curated wordlist, validate
                player guesses against both the wordlist and an external dictionary, fetch random Pokemon
                data, shorten large numbers, and validate JSON payloads. All endpoints are public and
                require no authentication.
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
                    {"// Base URL for all endpoints"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"https://api.bdtools.xyz"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-random-word" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /random-word
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/random-word')"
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
                Returns a random 5-letter word from a curated wordlist. Perfect for starting a new Wordle
                game. The wordlist contains common English words suitable for word-guessing games.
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
                    {" "}
                    <span className="key">
                      {"\"word\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"apple\""}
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
                  500 Internal Server Error — Empty Wordlist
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
                      {"\"Word list is empty\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error — File Read</span>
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
                      {"\"Failed to load word list\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"details\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"ENOENT: no such file or directory\""}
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
                    {"https://api.bdtools.xyz/random-word"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-validate-word" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /validate-word
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/validate-word')"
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
                Validates whether a 5-letter word is a valid English word. First checks the curated
                wordlist, then falls back to an external dictionary. Returns the validation result and the
                source of validation (wordlist or dictionary).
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
                Query Parameters
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-4">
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
                      <td>word</td>
                      <td>
                        <span className="param-type">string</span>
                        <span className="param-required">required</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        The 5-letter word to validate. Must contain only letters (a-z, A-Z).
                      </td>
                    </tr>
                  </tbody>
                </table>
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
                    <strong className="text-gray-300">Example:</strong>
                    {" "}
                    <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                      /validate-word?word=apple
                    </code>
                  </div>
                </div>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK — Valid (Wordlist)</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"valid\""}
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
                      {"\"word\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"apple\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"source\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"wordlist\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge success">200 OK — Valid (Dictionary)</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"valid\""}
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
                      {"\"word\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"zebra\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"source\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"dictionary\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge success">200 OK — Invalid</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"valid\""}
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
                      {"\"word\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"xyzqw\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Missing Parameter</span>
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
                      {"\"Missing ?word= parameter\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Wrong Length</span>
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
                      {"\"Word must be exactly 5 letters\""}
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
                    {"\n  "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Failed to reach dictionary\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"details\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Network timeout\""}
                    </span>
                    {"\n"}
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
                    {"\n  "}
                    <span className="key">
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Dictionary error\""}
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
                    <span className="num">
                      {"503"}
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
                    {"https://api.bdtools.xyz/validate-word?word=apple"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-random-pokemon" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /random-pokemon
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/random-pokemon')"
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
                Returns a random Pokemon name from all generations (1-9, over 1000 Pokemon). Can optionally
                return the Pokemon sprite image by adding{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  ?image=true
                </code>
                . Images are sourced from PokeAPI's official artwork collection. You can also request a
                specific Pokemon by name using the{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  ?name=
                </code>
                {" "}parameter, or filter by generation using{" "}
                <code className="font-mono text-[#818cf8] bg-[#5865F2]/10 px-1 py-0.5 rounded">
                  ?gen=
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
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-4">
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
                      <td>gen</td>
                      <td>
                        <span className="param-type">integer</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Filter by generation (1-9). Examples:{" "}
                        <code className="font-mono text-[#818cf8]">?gen=1</code>
                        {" "}for Kanto,{" "}
                        <code className="font-mono text-[#818cf8]">?gen=2</code>
                        {" "}for Johto, etc.
                      </td>
                    </tr>
                    <tr>
                      <td>image</td>
                      <td>
                        <span className="param-type">string</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Set to{" "}
                        <code className="font-mono text-[#818cf8]">true</code>
                        {" "}to return the Pokemon sprite image instead of JSON
                      </td>
                    </tr>
                    <tr>
                      <td>name</td>
                      <td>
                        <span className="param-type">string</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        Specify a Pokemon name to get that specific Pokemon (e.g.,{" "}
                        <code className="font-mono text-[#818cf8]">?name=pikachu</code>
                        )
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Generations
              </h3>
              <div className="code-block mb-5">
                <pre>
                  <span className="cmt">
                    {"// Gen 1: Kanto (1-151)"}
                  </span>
                  {"\n"}
                  <span className="cmt">
                    {"// Gen 2: Johto (152-251)"}
                  </span>
                  {"\n"}
                  <span className="cmt">
                    {"// Gen 3: Hoenn (252-386)"}
                  </span>
                  {"\n"}
                  <span className="cmt">
                    {"// Gen 4: Sinnoh (387-493)"}
                  </span>
                  {"\n"}
                  <span className="cmt">
                    {"// Gen 5: Unova (494-649)"}
                  </span>
                  {"\n"}
                  <span className="cmt">
                    {"// Gen 6: Kalos (650-721)"}
                  </span>
                  {"\n"}
                  <span className="cmt">
                    {"// Gen 7: Alola (722-809)"}
                  </span>
                  {"\n"}
                  <span className="cmt">
                    {"// Gen 8: Galar (810-905)"}
                  </span>
                  {"\n"}
                  <span className="cmt">
                    {"// Gen 9: Paldea (906-1025)"}
                  </span>
                </pre>
              </div>
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-3">
                Responses
              </h3>
              <div className="response-block">
                <span className="status-badge success">200 OK — Name Only</span>
                <div className="code-block mt-2">
                  <pre>
                    <span className="kw">
                      {"{"}
                    </span>
                    {" "}
                    <span className="key">
                      {"\"pokemon\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"pikachu\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge success">200 OK — With Image (?image=true)</span>
                <p className="text-sm text-gray-400 dark-text-3 mt-2 mb-2">
                  Content-Type:{" "}
                  <code className="font-mono text-[#818cf8]">image/png</code>
                </p>
                <p className="text-sm text-gray-400 dark-text-3 mb-2">
                  Returns the Pokemon sprite image
                </p>
                <p className="text-sm text-gray-400 dark-text-3">
                  Cached for 24 hours
                </p>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Invalid Generation</span>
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
                      {"\"Invalid generation. Must be between 1 and 9.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">404 Not Found — Pokemon Not Found</span>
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
                      {"\"Pokemon not found\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">404 Not Found — Image Not Found</span>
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
                      {"\"Pokemon image not found\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"pokemon\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"pikachu\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">500 Internal Server Error — Empty List</span>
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
                      {"\"Pokemon list is empty\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-server">502 Bad Gateway — Image Fetch Failed</span>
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
                      {"\"Failed to fetch Pokemon image\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"details\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Network timeout\""}
                    </span>
                    {"\n"}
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
                  <span className="cmt">
                    {"// Random Pokemon from all generations"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/random-pokemon"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Random Pokemon from Gen 1 (Kanto)"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/random-pokemon?gen=1"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Random Pokemon from Gen 2 (Johto)"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/random-pokemon?gen=2"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Random Gen 1 Pokemon image"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$image"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/random-pokemon?gen=1&image=true"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Specific Pokemon name"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/random-pokemon?name=charizard"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Specific Pokemon image"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$image"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/random-pokemon?name=pikachu&image=true"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-number-shortener" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge get">GET</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /number-shortener
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/number-shortener')"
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
                Converts a large number string into a short, human-readable format. Use Case: Displaying
                large numbers concisely (e.g., 100k, 1M, 1B).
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
                Query Parameters
              </h3>
              <div className="dark-code bg-[#060810] border border-[#1e2130] rounded-xl overflow-hidden mb-4">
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
                      <td>n</td>
                      <td>
                        <span className="param-type">string</span>
                        <span className="param-required">required</span>
                      </td>
                      <td className="text-gray-400 dark-text-3">
                        The number string to shorten (commas allowed, e.g.,{" "}
                        <code className="font-mono text-[#818cf8]">100,000</code>
                        ).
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
                      {"\"original\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"100000\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"short\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"100k\""}
                    </span>
                    {"\n"}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Missing Parameter</span>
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
                      {"\"Missing number parameter 'n'.\""}
                    </span>
                    {" "}
                    <span className="kw">
                      {"}"}
                    </span>
                  </pre>
                </div>
              </div>
              <div className="response-block">
                <span className="status-badge error-client">400 Bad Request — Invalid Number</span>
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
                      {"\"Invalid number provided.\""}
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
                  <span className="cmt">
                    {"// Basic shortening"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/number-shortener?n=100000"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Comma-separated input"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/number-shortener?n=1,250,000"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Very large number"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpGet"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/number-shortener?n=9876543210"}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                </pre>
              </div>
            </section>
            <section id="ep-json-validator" className="endpoint-section dark-surface hidden scroll-fade">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="method-badge post">POST</span>
                {" "}
                <code className="font-mono text-sm text-gray-200 dark-text flex-1 min-w-0 break-all">
                  /json-validator
                </code>
                {" "}
                <button
                  data-onclick="copyUrl('/json-validator')"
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
                Validates a provided JSON payload. Returns{" "}
                <code className="font-mono text-[#818cf8]">valid: true</code>
                {" "}or{" "}
                <code className="font-mono text-[#818cf8]">valid: false</code>
                {" "}with specific error details if invalid.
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
              <div className="code-block mb-5">
                <pre>
                  <span className="kw">
                    {"{"}
                  </span>
                  {"\n    "}
                  <span className="key">
                    {"\"test\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="num">
                    {"123"}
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
                      {"\"valid\""}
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
                      {"\"message\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"JSON is valid.\""}
                    </span>
                    {"\n"}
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
                    {"\n  "}
                    <span className="key">
                      {"\"valid\""}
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
                      {"\"error\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Invalid JSON.\""}
                    </span>
                    <span className="kw">
                      {","}
                    </span>
                    {"\n  "}
                    <span className="key">
                      {"\"details\""}
                    </span>
                    <span className="kw">
                      {":"}
                    </span>
                    {" "}
                    <span className="str">
                      {"\"Expected ',' or '}' at position 10\""}
                    </span>
                    {"\n"}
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
              <h3 className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest mb-2 mt-6">
                Example Usage
              </h3>
              <div className="code-block">
                <pre>
                  <span className="cmt">
                    {"// Validate a simple JSON object"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpPost"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/json-validator"}
                  </span>
                  <span className="kw">
                    {";"}
                  </span>
                  {"\n"}
                  <span className="kw">
                    {"{"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"\"name\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  <span className="str">
                    {"\"BDTools\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"\"count\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  <span className="num">
                    {"3"}
                  </span>
                  {"\n"}
                  <span className="kw">
                    {"}]"}
                  </span>
                  {"\n\n"}
                  <span className="cmt">
                    {"// Validate a nested JSON payload"}
                  </span>
                  {"\n"}
                  <span className="fn">
                    {"$httpPost"}
                  </span>
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"https://api.bdtools.xyz/json-validator"}
                  </span>
                  <span className="kw">
                    {";"}
                  </span>
                  {"\n"}
                  <span className="kw">
                    {"{"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"\"user\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  <span className="kw">
                    {"{"}
                  </span>
                  {"\n "}
                  <span className="str">
                    {"\"id\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  <span className="num">
                    {"123"}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  {"\n "}
                  <span className="str">
                    {"\"tags\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  {" "}
                  <span className="kw">
                    {"["}
                  </span>
                  <span className="str">
                    {"\"api\""}
                  </span>
                  <span className="kw">
                    {","}
                  </span>
                  <span className="str">
                    {"\"docs\""}
                  </span>
                  <span className="kw">
                    {"]"}
                  </span>
                  {"\n  "}
                  <span className="kw">
                    {"},"}
                  </span>
                  {"\n"}
                  <span className="str">
                    {"\"active\""}
                  </span>
                  <span className="kw">
                    {":"}
                  </span>
                  <span className="kw">
                    {"true"}
                  </span>
                  {"\n"}
                  <span className="kw">
                    {"}]"}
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
