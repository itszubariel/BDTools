"use client";

import { useEffect } from "react";

export type PageScript = { src: string } | { code: string };

declare global {
  interface Window {
    __pageScriptsRan?: boolean;
  }
}

type Listener = EventListenerOrEventListenerObject;

function call(listener: Listener, target: EventTarget, type: string) {
  const ev = new Event(type);
  if (typeof listener === "function") listener.call(target, ev);
  else listener.handleEvent(ev);
}

function load(script: PageScript) {
  return new Promise<void>((resolve) => {
    const el = document.createElement("script");
    if ("src" in script) {
      el.src = script.src;
      el.async = false;
      el.onload = () => resolve();
      el.onerror = () => resolve();
      document.body.appendChild(el);
    } else {
      el.textContent = script.code;
      document.body.appendChild(el);
      resolve();
    }
  });
}

export default function PageScripts({ scripts }: { scripts: PageScript[] }) {
  useEffect(() => {
    if (window.__pageScriptsRan) return;
    window.__pageScriptsRan = true;
    const winAdd = window.addEventListener;
    const docAdd = document.addEventListener;
    window.addEventListener = function (this: Window, type: string, listener: Listener, opts?: boolean | AddEventListenerOptions) {
      if (type === "load" && document.readyState === "complete") {
        setTimeout(() => call(listener, window, "load"), 0);
        return;
      }
      return winAdd.call(this, type, listener, opts);
    } as typeof window.addEventListener;
    document.addEventListener = function (this: Document, type: string, listener: Listener, opts?: boolean | AddEventListenerOptions) {
      if (type === "DOMContentLoaded" && document.readyState !== "loading") {
        setTimeout(() => call(listener, document, "DOMContentLoaded"), 0);
        return;
      }
      return docAdd.call(this, type, listener, opts);
    } as typeof document.addEventListener;
    (async () => {
      for (const script of scripts) await load(script);
      window.addEventListener = winAdd;
      document.addEventListener = docAdd;
    })();
  }, [scripts]);
  return null;
}
