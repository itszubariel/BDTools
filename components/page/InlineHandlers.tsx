"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

function restore() {
  document.querySelectorAll("*").forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      if (!/^data-on[a-z]+$/.test(attr.name)) continue;
      el.setAttribute(attr.name.slice(5), attr.value);
    }
    if (el instanceof HTMLImageElement && el.complete && el.naturalWidth === 0 && el.hasAttribute("onerror")) {
      el.dispatchEvent(new Event("error"));
    }
  });
}

export default function InlineHandlers() {
  const pathname = usePathname();
  useLayoutEffect(restore, [pathname]);
  return null;
}
