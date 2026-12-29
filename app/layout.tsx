import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { profile } from "@/src/data";
import { pageMetadata, siteName } from "@/src/lib/metadata";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${profile.name} — Software engineer and AI researcher`,
    description:
      "Mithun Arun is a computer science student at the University of Illinois Urbana-Champaign with published healthcare-AI research, a shipped iOS app, and research turned into tools people can use.",
  }),
  applicationName: siteName,
  authors: [{ name: profile.name }],
  creator: profile.name,
  category: "technology",
  keywords: [
    "Mithun Arun",
    "software engineer portfolio",
    "AI researcher",
    "AI healthcare researcher",
    "computer science",
    "signal processing",
    "student founder",
  ],
  robots: { follow: true, index: true },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { color: "#f4f1ea", media: "(prefers-color-scheme: light)" },
    { color: "#14151c", media: "(prefers-color-scheme: dark)" },
  ],
};

/**
 * Applies a saved theme choice before first paint so there is no flash.
 * With no saved choice nothing is set and CSS follows the system preference.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <main className="flex-1" id="main-content">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
