import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./shell.css";
import { accent, logo } from "@/lib/pages";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InlineHandlers from "@/components/page/InlineHandlers";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = "BDTools - Free Tools, Guides and API for BDFD";
const description =
  "Free tools, guides and an API for Bot Designer for Discord (BDFD): embed builder, CompV2 builder, canvas builder, code indenter, escaper, highlighter and more.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bdtools.xyz"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "https://bdtools.xyz", siteName: "BDTools", type: "website", images: [logo] },
  twitter: { card: "summary" },
  icons: { icon: "/favicon.ico" },
};
export const viewport: Viewport = { colorScheme: "light dark", themeColor: accent };

const init = `(function(){try{var s=localStorage.getItem("darkMode");var l=s?s==="disabled":localStorage.getItem("theme")==="light";var r=document.documentElement;r.classList.toggle("light",l);r.classList.toggle("dark",!l)}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: init }} />
      </head>
      <body suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
        <InlineHandlers />
      </body>
    </html>
  );
}
