"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const ID = process.env.NEXT_PUBLIC_GA_ID || "";
const KEY = "analytics-choice";

/**
 * Google Analytics, only if NEXT_PUBLIC_GA_ID is set, and only after the visitor agrees.
 * Counts clicks on "apply" and share buttons, which is what sponsors ask to see.
 */
export default function Analytics() {
  const [choice, setChoice] = useState<string | null>(null);

  useEffect(() => {
    try {
      setChoice(localStorage.getItem(KEY) || "ask");
    } catch {
      setChoice("ask");
    }
  }, []);

  useEffect(() => {
    if (choice !== "yes") return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      (window as any).gtag?.("event", el.dataset.track, { item_name: el.dataset.item, source: el.dataset.source, page_path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [choice]);

  if (!ID || choice === null) return null;
  const decide = (v: "yes" | "no") => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    setChoice(v);
  };

  if (choice === "yes")
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID)}`} strategy="afterInteractive" />
        <Script id="ga-start" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(ID)});`}
        </Script>
      </>
    );
  if (choice === "no") return null;
  return (
    <div role="region" aria-label="Analytics choice" className="fixed inset-x-3 bottom-20 z-[60] mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:bottom-4">
      <p className="text-sm text-slate-700">
        May we count visits and clicks with Google Analytics, to improve the site? <a href="/privacy" className="underline">Privacy policy</a>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => decide("yes")} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">Allow</button>
        <button type="button" onClick={() => decide("no")} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">No thanks</button>
      </div>
    </div>
  );
}
