"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Opportunity } from "@/lib/types";
import { readSaved } from "@/lib/saved";
import OpportunityCard from "./OpportunityCard";

export default function SavedList({ items }: { items: Opportunity[] }) {
  const [slugs, setSlugs] = useState<string[] | null>(null);
  useEffect(() => setSlugs(readSaved()), []);
  if (slugs === null) return <p className="mt-8 text-slate-500">Loading your list…</p>;
  const shown = slugs.map((s) => items.find((o) => o.slug === s)).filter((o): o is Opportunity => !!o);
  if (shown.length === 0)
    return (
      <p className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
        Nothing saved yet, or your saved items have closed. Open any listing and tap “Save”.{" "}
        <Link href="/" className="font-semibold text-emerald-700 underline">Browse opportunities</Link>
      </p>
    );
  return <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{shown.map((o) => <OpportunityCard key={o.id} o={o} />)}</div>;
}
