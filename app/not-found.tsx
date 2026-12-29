import BackLink from "@/components/page/BackLink";
import Page from "@/components/page/Page";
import ScrollFade from "@/components/page/ScrollFade";
import SplitTitle from "@/components/page/SplitTitle";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("not-found");

export default function NotFound() {
  return (
    <Page
      kind="notfound"
      slug="not-found"
      css={[
        "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700;800;900&family=Geist+Mono:wght@400;500&display=swap",
        "/assets/page-not-found.css",
        "/assets/theme.css",
        "/assets/pages.css",
      ]}
      tailwind="configured"
    >
      <div hidden data-shell-stubs="">
        <span id="themeLabel" className="tog-track on" />
        <span id="themeToggle" className="tog-track on" />
      </div>
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center fu scroll-fade">
          <div
            className="float text-8xl font-black text-[#5865F3]/60 select-none mb-4"
            style={{ fontFamily: "\"Geist Mono\", monospace" }}
          >
            404
          </div>
          <div
            className="w-16 h-16 rounded-2xl bg-[#5865F2]/10 border border-[#5865F2]/20 flex items-center justify-center mx-auto mb-6"
          >
            <svg className="w-8 h-8 text-[#5865F2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <SplitTitle
            className="text-3xl font-black text-white mb-3 tracking-tight dark-text bdt-title"
            text="Page Not Found"
            aria-label="Page Not Found"
            last
          />
          <p className="text-gray-500 dark-text-2 mb-8 max-w-sm mx-auto">
            Looks like this page doesn't exist, it may have been moved, deleted, or you might have the
            wrong URL.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="/"
              className="px-5 py-2.5 bg-[#5865F2] hover:bg-[#4752c4] text-white text-sm font-semibold rounded-xl transition-colors"
            >
              {" "}Go Home{" "}
            </a>
            {" "}
            <BackLink className="px-5 py-2.5 bg-[#1e2130] hover:bg-[#252840] text-gray-300 text-sm font-semibold rounded-xl border border-[#2e3350] transition-colors dark-surface">
              {" "}Go Back{" "}
            </BackLink>
          </div>
        </div>
      </main>
      <ScrollFade />
    </Page>
  );
}
