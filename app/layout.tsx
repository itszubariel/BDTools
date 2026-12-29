import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./shell.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InlineHandlers from "@/components/page/InlineHandlers";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://bdtools.xyz"),
  title: "BDTools - Free Tools, Guides and API for BDFD",
  description:
    "Free tools, guides and an API for Bot Designer for Discord (BDFD): embed builder, CompV2 builder, canvas builder, code indenter, escaper, highlighter and more.",
  alternates: { canonical: "/" },
  openGraph: { title: "BDTools", description: "Free tools, guides and an API for BDFD bots.", url: "https://bdtools.xyz", siteName: "BDTools", type: "website" },
  icons: { icon: "/favicon.ico" },
};
export const viewport: Viewport = { colorScheme: "light dark" };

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
