import type { Metadata } from "next";
import meta from "./pages.json";

type Meta = {
  title: string;
  description: string | null;
  canonical: string | null;
};

export const accent = "#5865f2";
export const logo = { url: "/images/bdtools_christmas.png", width: 1000, height: 1000, alt: "BDTools logo" };

const pages = meta as Record<string, Meta>;

export function pageMetadata(key: string): Metadata {
  const page = pages[key];
  const description = page.description ?? undefined;
  return {
    title: page.title,
    description,
    alternates: page.canonical ? { canonical: page.canonical } : undefined,
    openGraph: {
      title: page.title,
      description,
      url: page.canonical ?? undefined,
      siteName: "BDTools",
      type: "website",
      images: [logo],
    },
    twitter: { card: "summary" },
    robots: key === "not-found" ? { index: false } : undefined,
  };
}
