"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import ScrollFade from "@/components/page/ScrollFade";
import SplitTitle from "@/components/page/SplitTitle";

type Tab = "tos" | "privacy";

const tabClass =
  "tab-btn px-4 py-1.5 text-sm font-semibold rounded-xl bg-[#1e2130] text-gray-300 border border-[#2e3350] dark-surface dark-border";

export default function LegalPage({ initial }: { initial: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);
  const panes = { tos: useRef<HTMLDivElement>(null), privacy: useRef<HTMLDivElement>(null) };
  const [toc, setToc] = useState<string[]>([]);

  useEffect(() => {
    const pane = panes[tab].current;
    setToc(Array.from(pane?.querySelectorAll("h2") ?? []).map((h) => (h.textContent ?? "").replace(/^\s*\d+\.\s*/, "").trim()));
  }, [tab]);

  const jump = (index: number) => (event: MouseEvent) => {
    event.preventDefault();
    const heading = panes[tab].current?.querySelectorAll("h2")[index];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    heading?.closest("div")?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
  };

  return (
    <>
      <div className="lowerNav border-b border-[#1e2130]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fu">
          <p className="text-xs font-mono text-[#5865F2] uppercase tracking-widest mb-3">// legal</p>
          <SplitTitle
            className="text-3xl font-black text-white tracking-tight dark-text mb-4 bdt-title"
            text="Terms & Privacy"
            aria-label="Terms & Privacy"
            last
          />
          <div className="flex gap-2">
            <button id="tabTos" className={tabClass + (tab === "tos" ? " active" : "")} onClick={() => setTab("tos")}>
              Terms of Service
            </button>{" "}
            <button
              id="tabPrivacy"
              className={tabClass + (tab === "privacy" ? " active" : "")}
              onClick={() => setTab("privacy")}
            >
              Privacy Policy
            </button>
          </div>
          <div className="bdt-toc">
            {toc.map((title, i) => (
              <a key={title} href="#" onClick={jump(i)}>
                {title}
              </a>
            ))}
          </div>
        </div>
      </div>
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div id="paneTos" ref={panes.tos} className="space-y-6 scroll-fade" style={tab === "tos" ? undefined : { display: "none" }}>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Acceptance of Terms
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                By using BDTools, you agree to these Terms of Service. If you do not agree with any part of
                these terms, you must stop using the platform immediately.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                User Responsibilities
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed mb-3">
                You agree not to misuse the tools or attempt to exploit BDTools or its services. This
                includes but is not limited to:
              </p>
              <ul className="space-y-1.5 text-sm text-gray-400 dark-text-3">
                <li className="flex items-start gap-2">
                  <span className="text-[#5865F2] mt-0.5">▸</span>
                  {" "}Attempting to bypass rate limits or authentication
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#5865F2] mt-0.5">▸</span>
                  {" "}Scraping or automated abuse of any endpoint
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#5865F2] mt-0.5">▸</span>
                  {" "}Using the platform for illegal or harmful purposes
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#5865F2] mt-0.5">▸</span>
                  {" "}Sharing your API key or allowing unauthorized access
                </li>
              </ul>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                API &amp; Security
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                API keys must be kept private. BDTools is not responsible for misuse of keys that have been
                shared or exposed. Keys may expire or be revoked at any time for security or abuse.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Service Availability
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                BDTools is provided “as is” without warranties of any kind. We do not guarantee that the
                service will be uninterrupted, error-free, or always available.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Limitation of Liability
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                BDTools and its creators are not responsible for any damages, data loss, or issues arising
                from the use or inability to use the platform.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Termination
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                We reserve the right to suspend or terminate access to BDTools at any time, without notice,
                if these terms are violated.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Changes to Terms
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                We may update these terms at any time. Continued usage of BDTools after changes are made
                implies acceptance of the updated terms. We encourage you to review this page periodically.
              </p>
            </div>
            <div
              className="bg-[#5865F2]/5 border border-[#5865F2]/15 rounded-xl p-4 text-xs text-gray-500 dark-text-3 font-mono"
            >
              Note: This is a community-made tool and is not affiliated with BDFD directly.
            </div>
        </div>
        <div
          id="panePrivacy"
          ref={panes.privacy}
          className="space-y-6 scroll-fade"
          style={tab === "privacy" ? undefined : { display: "none" }}
        >
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Data Collection
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                BDTools collects minimal data required for functionality. This may include API request
                metadata, tool usage analytics, and information you voluntarily provide through forms or
                interactions with the platform.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Cookies &amp; Local Storage
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                We use your browser’s{" "}
                <code className="font-mono text-[#818cf8]">localStorage</code>
                {" "}to save preferences such as theme settings and temporary session data. No tracking cookies
                or third-party advertising cookies are used.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">API Keys</h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                API keys are stored locally in your browser and are never intentionally shared. You are
                responsible for keeping your API keys secure. If a key is exposed or misused, it may be
                revoked or expired.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Data Usage
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                Collected data is used to improve performance, reliability, and features of BDTools. We do
                not sell, rent, or share your personal data with third parties.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Third-Party Services
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                Some features may rely on third-party services (such as APIs or Discord webhooks). Any data
                sent through these services is subject to their respective privacy policies.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Data Security
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                We take reasonable measures to protect your data. However, no method of transmission or
                storage is completely secure, and we cannot guarantee absolute security.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                User Responsibility
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                You are responsible for how you use BDTools and for any data you choose to submit. Do not
                share sensitive or confidential information through the platform.
              </p>
            </div>
            <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 section-card">
              <h2 className="text-lg font-bold text-white dark-text mb-2">
                Policy Updates
              </h2>
              <p className="text-gray-400 dark-text-3 text-sm leading-relaxed">
                This Privacy Policy may be updated at any time. Continued use of BDTools after changes means
                you accept the updated policy. We recommend reviewing this page periodically.
              </p>
            </div>
            <div
              className="bg-[#5865F2]/5 border border-[#5865F2]/15 rounded-xl p-4 text-xs text-gray-500 dark-text-3 font-mono"
            >
              Note: This is a community-made tool and is not affiliated with BDFD directly.
            </div>
        </div>
      </main>
      <ScrollFade />
    </>
  );
}
