import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { JsonLd } from "@/components/ui";
import { siteGraph } from "@/content/seo";
import { previewBase, site } from "@/content/site";
import "./tokens.css";
import "./globals.css";

const signFace = localFont({ src: "./fonts/barlow-condensed-latin-600-normal.woff2", weight: "600", variable: "--font-sign", display: "swap" });
const textFace = localFont({
  src: [{ path: "./fonts/barlow-latin-400-normal.woff2", weight: "400" }, { path: "./fonts/barlow-latin-600-normal.woff2", weight: "600" }],
  variable: "--font-text", display: "swap",
});

export const metadata: Metadata = { metadataBase: new URL(site.url), robots: previewBase ? { index: false, follow: false } : { index: true, follow: true } };
export const viewport: Viewport = { themeColor: "#e4e7eb" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GH" className={`${signFace.variable} ${textFace.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Motion />
        <JsonLd data={siteGraph} />
      </body>
    </html>
  );
}
