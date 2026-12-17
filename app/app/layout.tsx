import "katex/dist/katex.min.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Suspense } from "react";
import {
  NavLinks,
  NavList,
  ProgressIO,
  Ready,
  Settings,
} from "@/components/client";

const cmu = localFont({
  src: [
    {
      path: "../fonts/cmu-serif-500-roman.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/cmu-serif-500-italic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../fonts/cmu-serif-700-roman.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/cmu-serif-700-italic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-cmu",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Calculus Ace", template: "%s · Calculus Ace" },
  description:
    "Calculus 1 final prep: theorems with proofs, past finals with solutions, homework tracker and a one-page cheatsheet.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

/** Runs before paint: restores language + theme so nothing flashes. */
const boot = `(function(){try{var d=document.documentElement,l=localStorage.getItem('ca-lang'),t=localStorage.getItem('ca-theme');if(l!=='en'&&l!=='ru'){l=(navigator.language||'').toLowerCase().indexOf('ru')===0?'ru':'en'}d.dataset.lang=l;d.lang=l;if(t)d.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="system"
      className={cmu.variable}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static boot script, no user input */}
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Ready />
        <header className="no-print sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 pt-3 md:px-6">
            <Link
              href="/"
              className="press flex items-baseline gap-1.5 font-serif text-[19px] font-bold tracking-tight"
            >
              <span aria-hidden className="italic">
                ∫
              </span>
              Calculus Ace
            </Link>
            <div className="ml-auto">
              <Settings />
            </div>
          </div>
          <div className="mx-auto max-w-5xl px-4 pt-1 pb-1 md:px-6">
            <Suspense fallback={<NavList />}>
              <NavLinks />
            </Suspense>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 md:px-6 md:py-10">
          {children}
        </main>
        <footer className="no-print border-t border-line">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 text-[12px] text-muted md:flex-row md:items-center md:justify-between md:px-6">
            <p>
              <span className="en">
                Progress is saved in this browser only — no login.
              </span>
              <span className="ru">
                Прогресс хранится только в этом браузере — без входа.
              </span>{" "}
              <span className="font-serif italic">
                Thomas’ Calculus 14e (SI).
              </span>
            </p>
            <ProgressIO />
          </div>
        </footer>
      </body>
    </html>
  );
}
