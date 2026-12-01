"use client";

import { useEffect, useState } from "react";
import { readSaved, toggleSaved } from "@/lib/saved";

const btn = "rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-emerald-300";

/** Save, share and deadline reminder buttons for one listing. */
export default function ListingTools({ slug, title, url, deadline }: { slug: string; title: string; url: string; deadline: string | null }) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setSaved(readSaved().includes(slug)), [slug]);

  // The reminder is set 3 days before the closing date, or on the day if that has already passed.
  let calendar = "";
  if (deadline) {
    const end = Date.parse(`${deadline}T00:00:00Z`);
    const day = (t: number) => new Date(t).toISOString().slice(0, 10).replace(/-/g, "");
    const when = end - 3 * 86_400_000 > Date.now() ? end - 3 * 86_400_000 : end;
    const q = new URLSearchParams({
      action: "TEMPLATE",
      text: `Apply: ${title}`,
      dates: `${day(when)}/${day(when + 86_400_000)}`,
      details: `Closing date: ${deadline}\n${url}`,
    });
    calendar = `https://calendar.google.com/calendar/render?${q}`;
  }
  const share = `https://wa.me/?text=${encodeURIComponent(`${title}${deadline ? ` (closes ${deadline})` : ""}\n${url}`)}`;

  return (
    <div className="mt-5 flex flex-wrap gap-2">
      <button type="button" className={btn} aria-pressed={saved} onClick={() => setSaved(toggleSaved(slug))}>
        {saved ? "★ Saved" : "☆ Save"}
      </button>
      <a className={btn} href={share} target="_blank" rel="noopener noreferrer" data-track="share_whatsapp">Share on WhatsApp</a>
      {calendar && <a className={btn} href={calendar} target="_blank" rel="noopener noreferrer" data-track="add_reminder">Add deadline reminder</a>}
      <button
        type="button"
        className={btn}
        onClick={() => navigator.clipboard?.writeText(url).then(() => setCopied(true)).catch(() => {})}
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
