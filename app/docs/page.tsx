import Page from "@/components/page/Page";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("docs");

export default function DocsPage() {
  return (
    <Page
      kind="docs-index"
      slug="docs"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap",
        "/docs/shared.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="configured"
      scripts={[{ src: "/dist/docs/shared.js" }]}
    >
      <div hidden data-shell-stubs="">
        <span id="themeLabel" className="tog-track on" />
        <span id="themeToggle" className="tog-track on" />
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <section className="fu mb-12 text-center scroll-fade">
          <div className="flex items-center justify-center gap-3 mb-4">
            <SplitTitle
              className="text-4xl sm:text-5xl font-black text-white dark-text tracking-tight bdt-title"
              text="BDTools API"
              aria-label="BDTools API"
              last
            />
            <span
              className="text-xs font-mono bg-[#5865F2]/10 text-[#818cf8] border border-[#5865F2]/20 px-2 py-1 rounded-lg font-bold"
            >
              v2.0
            </span>
          </div>
          <p className="text-gray-400 dark-text-3 text-base leading-relaxed max-w-2xl mx-auto mb-6">
            A public API for Bot Designer for Discord tools, node status monitoring, guild list
            management, and more.
          </p>
          <div className="code-block text-left max-w-xl mx-auto">
            <pre>
              <span className="cmt">
                {"// Base URL"}
              </span>
              {"\n"}
              <span className="str">
                {"https://api.bdtools.xyz"}
              </span>
            </pre>
          </div>
        </section>
        <section className="bdt-block fu">
          <div>
            <p className="bdt-label">// step one</p>
            <h2>Get Your API Key</h2>
            <a className="bdt-cta" href="https://api.bdtools.xyz/login" target="_blank">
              {" "}
              <span>api.bdtools.xyz</span>
              <em>↗</em>
              {" "}
            </a>
          </div>
          <div>
            <ol className="bdt-steps">
              <li>
                <b>Visit</b>
                {" "}
                <span>
                  <a href="https://api.bdtools.xyz/login" target="_blank">api.bdtools.xyz</a>
                </span>
              </li>
              <li>
                <b>Sign in</b>
                {" "}
                <span>with your Discord account</span>
              </li>
              <li>
                <b>Copy</b>
                {" "}
                <span>your personal API key from the dashboard</span>
              </li>
            </ol>
            <div className="code-block">
              <pre>
                <span className="cmt">
                  {"// Using your API key in BDFD"}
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
                  {"Bearer YOUR_API_KEY"}
                </span>
                <span className="kw">
                  {"]"}
                </span>
              </pre>
            </div>
          </div>
        </section>
        <section id="auth" className="bdt-block fu">
          <div>
            <p className="bdt-label">// step two</p>
            <h2>Authentication</h2>
            <p>
              Guild List endpoints require authentication via JWT Bearer token. Include your API key in
              the{" "}
              <code>Authorization</code>
              {" "}header.
            </p>
          </div>
          <div>
            <div className="bdt-header-line">
              <span>Authorization:</span>
              {" "}Bearer{" "}
              <mark>YOUR_API_KEY_HERE</mark>
            </div>
            <div className="bdt-access">
              <div>
                <h3>Needs your key</h3>
                <code>/submit-server</code>
                {" "}
                <code>/get-servers</code>
                {" "}
                <code>/bdscript-checker</code>
                {" "}
                <code>/ticket-transcript</code>
              </div>
              <div>
                <h3>Public</h3>
                <p>All other endpoints are public.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="fu mb-8 scroll-fade">
          <h2 className="text-xl font-bold text-white dark-text mb-4">
            API Documentation
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <a
              href="/docs/node-status"
              className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-xl p-5 hover:border-[#5865F2]/40 transition-all group flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    className="w-5 h-5 text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                    />
                  </svg>
                </div>
                <span className="text-xs font-mono text-gray-500">8 endpoints</span>
              </div>
              <h3
                className="text-base font-bold text-white dark-text mb-2 group-hover:text-[#818cf8] transition-colors"
              >
                Node Status
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 mb-3 leading-relaxed">
                Monitor BDFD node availability and status across all regions.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#818cf8] font-semibold mt-auto">
                <span>View Docs</span>
                {" "}
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span className="bdt-eps">
                <code>{"/node-status"}</code>
                <code>{"/summary"}</code>
                <code>{"/nodes"}</code>
                <code>{"/node/:id"}</code>
                <code>{"/high-performance"}</code>
                <code>{"/offline"}</code>
                <code>{"/history"}</code>
                <code>{"/images/:id.png"}</code>
              </span>
            </a>
            {" "}
            <a
              href="/docs/guild-list"
              className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-xl p-5 hover:border-[#5865F2]/40 transition-all group flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    className="w-5 h-5 text-green-400"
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
                <span className="text-xs font-mono text-gray-500">2 endpoints</span>
              </div>
              <h3
                className="text-base font-bold text-white dark-text mb-2 group-hover:text-[#818cf8] transition-colors"
              >
                Guild List
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 mb-3 leading-relaxed">
                Submit and retrieve bot guild lists with pagination support.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#818cf8] font-semibold mt-auto">
                <span>View Docs</span>
                {" "}
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span className="bdt-eps">
                <code>{"/submit-server"}</code>
                <code>{"/get-servers"}</code>
              </span>
            </a>
            {" "}
            <a
              href="/docs/bdscript"
              className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-xl p-5 hover:border-[#5865F2]/40 transition-all group flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    className="w-5 h-5 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
                <span className="text-xs font-mono text-gray-500">2 endpoints</span>
              </div>
              <h3
                className="text-base font-bold text-white dark-text mb-2 group-hover:text-[#818cf8] transition-colors"
              >
                BDScript
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 mb-3 leading-relaxed">
                Validate BDScript code and look up BDFD functions.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#818cf8] font-semibold mt-auto">
                <span>View Docs</span>
                {" "}
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span className="bdt-eps">
                <code>{"/bdscript-checker"}</code>
                <code>{"/function-check"}</code>
              </span>
            </a>
            {" "}
            <a
              href="/docs/ticket-transcript"
              className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-xl p-5 hover:border-[#5865F2]/40 transition-all group flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    className="w-5 h-5 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <span className="text-xs font-mono text-gray-500">2 endpoints</span>
              </div>
              <h3
                className="text-base font-bold text-white dark-text mb-2 group-hover:text-[#818cf8] transition-colors"
              >
                Ticket Transcript
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 mb-3 leading-relaxed">
                Generate and host ticket transcripts for BDFD bots.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#818cf8] font-semibold mt-auto">
                <span>View Docs</span>
                {" "}
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span className="bdt-eps">
                <code>{"/ticket-transcript"}</code>
                <code>{"/t/{hash}"}</code>
              </span>
            </a>
            {" "}
            <a
              href="/docs/tools"
              className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-xl p-5 hover:border-[#5865F2]/40 transition-all group flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    className="w-5 h-5 text-orange-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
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
                <span className="text-xs font-mono text-gray-500">4 endpoints</span>
              </div>
              <h3
                className="text-base font-bold text-white dark-text mb-2 group-hover:text-[#818cf8] transition-colors"
              >
                Tools
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 mb-3 leading-relaxed">
                Escape/unescape BDFD characters and calculate Discord permission bitfields.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#818cf8] font-semibold mt-auto">
                <span>View Docs</span>
                {" "}
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span className="bdt-eps">
                <code>{"/character-escape"}</code>
                <code>{"/character-unescape"}</code>
                <code>{"/permissions/calculate"}</code>
                <code>{"/permissions/decode"}</code>
              </span>
            </a>
            {" "}
            <a
              href="/docs/others"
              className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-xl p-5 hover:border-[#5865F2]/40 transition-all group flex flex-col"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    className="w-5 h-5 text-yellow-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <span className="text-xs font-mono text-gray-500">5 endpoints</span>
              </div>
              <h3
                className="text-base font-bold text-white dark-text mb-2 group-hover:text-[#818cf8] transition-colors"
              >
                Other Endpoints
              </h3>
              <p className="text-sm text-gray-400 dark-text-3 mb-3 leading-relaxed">
                Useful general-purpose utilities not directly related to BDFD.
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#818cf8] font-semibold mt-auto">
                <span>View Docs</span>
                {" "}
                <svg
                  className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <span className="bdt-eps">
                <code>{"/random-word"}</code>
                <code>{"/validate-word"}</code>
                <code>{"/random-pokemon"}</code>
                <code>{"/number-shortener"}</code>
                <code>{"/json-validator"}</code>
              </span>
            </a>
          </div>
        </section>
        <section className="bdt-fresh fu">
          <h2 className="text-lg font-bold text-white dark-text mb-4">
            Data Freshness
          </h2>
          <div className="space-y-2">
            <div className="flex items-center gap-3 py-2.5 border-b border-[#1e2130] last:border-0">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400 flex-shrink-0" />
              {" "}
              <span className="text-sm text-gray-300 dark-text font-medium w-28 flex-shrink-0">
                Node Status
              </span>
              {" "}
              <span className="text-sm text-gray-400 dark-text-3">
                Updates every{" "}
                <strong className="text-gray-300">2 minutes</strong>
                {" "}via scheduled scraper
              </span>
            </div>
            <div className="flex items-center gap-3 py-2.5 border-b border-[#1e2130] last:border-0">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 flex-shrink-0" />
              {" "}
              <span className="text-sm text-gray-300 dark-text font-medium w-28 flex-shrink-0">
                Guild List
              </span>
              {" "}
              <span className="text-sm text-gray-400 dark-text-3">
                Cached until a new submission replaces the data
              </span>
            </div>
            <div className="flex items-center gap-3 py-2.5 border-b border-[#1e2130] last:border-0">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 flex-shrink-0" />
              {" "}
              <span className="text-sm text-gray-300 dark-text font-medium w-28 flex-shrink-0">
                BDScript
              </span>
              {" "}
              <span className="text-sm text-gray-400 dark-text-3">
                Function list cached and refreshed periodically
              </span>
            </div>
            <div className="flex items-center gap-3 py-2.5 border-b border-[#1e2130] last:border-0">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 flex-shrink-0" />
              {" "}
              <span className="text-sm text-gray-300 dark-text font-medium w-28 flex-shrink-0">
                Ticket Transcript
              </span>
              {" "}
              <span className="text-sm text-gray-400 dark-text-3">
                Stored permanently on the server. Manual deletion only.
              </span>
            </div>
            <div className="flex items-center gap-3 py-2.5 border-b border-[#1e2130] last:border-0">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-400 flex-shrink-0" />
              {" "}
              <span className="text-sm text-gray-300 dark-text font-medium w-28 flex-shrink-0">
                Tools
              </span>
              {" "}
              <span className="text-sm text-gray-400 dark-text-3">
                Stateless, no server-side caching. Results computed on demand.
              </span>
            </div>
            <div className="flex items-center gap-3 py-2.5 border-b border-[#1e2130] last:border-0">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 flex-shrink-0" />
              {" "}
              <span className="text-sm text-gray-300 dark-text font-medium w-28 flex-shrink-0">
                Other Endpoints
              </span>
              {" "}
              <span className="text-sm text-gray-400 dark-text-3">
                Results computed on demand; Pokemon images cached for 24 hours.
              </span>
            </div>
          </div>
        </section>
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
