"use client";

import type { ReactNode } from "react";

export default function BackLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a
      href="#"
      className={className}
      onClick={(event) => {
        event.preventDefault();
        history.back();
      }}
    >
      {children}
    </a>
  );
}
