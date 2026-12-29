import type { ReactNode } from "react";
import NextPage from "./NextPage";
import PageScripts, { type PageScript } from "./PageScripts";
import { bodyClasses, type PageKind } from "./nav";

const tailwindConfig = `tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "sans-serif"],
        mono: ["Geist Mono", "monospace"],
      },
    },
  },
};`;

type Props = {
  kind: PageKind;
  slug: string;
  css?: string[];
  tailwind?: "plain" | "configured";
  scripts?: PageScript[];
  children: ReactNode;
};

export default function Page({ kind, slug, css = [], tailwind, scripts = [], children }: Props) {
  const classes = bodyClasses(kind, slug);
  return (
    <>
      {classes.length > 0 && (
        <script
          dangerouslySetInnerHTML={{
            __html: `document.body.classList.add(${classes.map((c) => JSON.stringify(c)).join(",")})`,
          }}
        />
      )}
      {css.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      {tailwind && <script src="https://cdn.tailwindcss.com" />}
      {tailwind === "configured" && <script dangerouslySetInnerHTML={{ __html: tailwindConfig }} />}
      <div className="site-page">
        {children}
        <NextPage kind={kind} slug={slug} />
      </div>
      {scripts.length > 0 && <PageScripts scripts={scripts} />}
    </>
  );
}
