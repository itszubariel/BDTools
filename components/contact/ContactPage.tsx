"use client";

import { useRef, useState, type ChangeEvent } from "react";
import ScrollFade from "@/components/page/ScrollFade";
import SplitTitle from "@/components/page/SplitTitle";

const COOLDOWN = 5 * 60 * 1000;
const labelClass = "block text-xs font-semibold text-gray-400 dark-text-2 mb-1.5 uppercase tracking-widest";

type Toast = { id: number; type: "e" | "s"; message: string };
type Fields = { discord: string; email: string; topic: string; subject: string; message: string };

const empty: Fields = { discord: "", email: "", topic: "", subject: "", message: "" };

export default function ContactPage() {
  const [fields, setFields] = useState<Fields>(empty);
  const [sent, setSent] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const lastSent = useRef(0);
  const nextId = useRef(0);

  const toast = (message: string, type: "e" | "s" = "e") => {
    const id = nextId.current++;
    setToasts((list) => [...list, { id, type, message }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 4500);
  };

  const bind = (name: keyof Fields) => ({
    value: fields[name],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFields((f) => ({ ...f, [name]: e.target.value })),
  });

  async function send() {
    const now = Date.now();
    if (now - lastSent.current < COOLDOWN) {
      toast(`Wait ${Math.ceil((COOLDOWN - (now - lastSent.current)) / 1000)}s before sending again.`);
      return;
    }
    const discord = fields.discord.trim();
    const email = fields.email.trim();
    const topic = fields.topic;
    const subject = fields.subject.trim();
    const msg = fields.message.trim();
    if (!discord || !email || !topic || !subject || !msg) {
      toast("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast("Please enter a valid email.");
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ discord, email, topic, subject, msg }),
      });
      if (!res.ok) {
        toast("Failed to send message.");
        return;
      }
      lastSent.current = now;
      setSent(true);
      toast("Message sent!", "s");
    } catch {
      toast("Error sending message.");
    }
  }

  function reset() {
    setFields(empty);
    setSent(false);
  }

  return (
    <>
      <div className="lowerNav border-b border-[#1e2130]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10 fu">
          <p className="text-xs font-mono text-[#5865F2] uppercase tracking-widest mb-3">// contact</p>
          <SplitTitle
            className="text-3xl font-black text-white tracking-tight dark-text mb-2 bdt-title"
            text="Contact Us"
            aria-label="Contact Us"
            last
          />
          <p className="text-gray-400 text-sm dark-text-2">
            Fill out the form below to send us a message via Discord, or email us directly at contact@bdtools.xyz or
            developer@bdtools.xyz.
          </p>
        </div>
      </div>
      <main className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="dark-surface bg-[#0f1117] border border-[#1e2130] rounded-2xl p-6 sm:p-8 scroll-fade">
          <div id="formWrap" className={"space-y-5" + (sent ? " hidden" : "")}>
            <div>
              <label className={labelClass}>
                Discord Info{" "}
                <span className="normal-case font-normal text-gray-600 ml-1">— your display name &amp; username</span>
              </label>
              <input id="discordInfo" type="text" placeholder="e.g. Zubariel (@zubariel)" className="input-field" {...bind("discord")} />
            </div>
            <div>
              <label className={labelClass}>
                Email{" "}
                <span className="normal-case font-normal text-gray-600 ml-1">— where we&apos;ll send our reply</span>
              </label>
              <input id="email" type="email" placeholder="you@example.com" className="input-field" {...bind("email")} />
            </div>
            <div>
              <label className={labelClass}>Topic</label>
              <select id="topic" className="input-field" {...bind("topic")}>
                <option value="" disabled>
                  Select topic
                </option>
                <option value="Question">Question</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Suggestion">Suggestion</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Subject</label>
              <input id="subject" type="text" placeholder="Brief subject line" className="input-field" {...bind("subject")} />
            </div>
            <div>
              <label className={labelClass}>Message</label>
              <textarea
                id="message"
                rows={5}
                placeholder="Your message…"
                className="input-field resize-none"
                {...bind("message")}
              />
            </div>
            <button
              onClick={send}
              className="w-full py-3 bg-[#5865F2] hover:bg-[#4752c4] text-white font-bold rounded-xl transition-colors text-sm tracking-wide"
            >
              Send Message
            </button>
          </div>
          <div id="successMsg" className={"text-center py-8" + (sent ? "" : " hidden")}>
            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white dark-text mb-2">Message Sent!</h3>
            <p className="text-gray-500 dark-text-3 text-sm">
              Thanks for reaching out. We&apos;ll get back to you at the email you provided.
            </p>
            <button onClick={reset} className="mt-4 text-sm text-[#818cf8] hover:text-white transition-colors">
              Send another message
            </button>
          </div>
        </div>
        <p className="text-center text-xs text-gray-600 mt-6 font-mono">Not affiliated with BDFD directly.</p>
      </main>
      <div
        id="toasts"
        style={{
          position: "fixed",
          top: "1rem",
          right: "1rem",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          gap: "0.4rem",
          pointerEvents: "none",
        }}
      >
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>
            <span>{t.message}</span>
            <div className="tbar" />
          </div>
        ))}
      </div>
      <ScrollFade />
    </>
  );
}
