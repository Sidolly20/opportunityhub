import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import OpportunityCard from "@/components/OpportunityCard";
import { getActive } from "@/lib/data";
import { formatDate, statusOf } from "@/lib/dates";
import { SITE } from "@/lib/site";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Closing Soon: Deadlines in the Next 14 Days",
  description: "Scholarships, fellowships, internships and jobs whose deadlines fall within the next 14 days, soonest first.",
  alternates: { canonical: "/closing-soon" },
};

export default async function ClosingSoon() {
  const items = (await getActive())
    .filter((o) => statusOf(o) === "closing-soon")
    .sort((a, b) => (a.deadline ?? "").localeCompare(b.deadline ?? ""));
  const message = [
    `Closing soon on ${SITE.name}:`,
    ...items.slice(0, 7).map((o, i) => `${i + 1}. ${o.title} (${formatDate(o.deadline!)})\n${SITE.url}/opportunity/${o.slug}`),
    `Full list: ${SITE.url}/closing-soon`,
  ].join("\n\n");
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Closing soon" }]} />
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink">Closing soon</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Deadlines in the next 14 days, soonest first. Confirm each date on the official page.</p>
      {items.length > 0 ? (
        <>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            data-track="share_weekly_list"
            className="mt-5 inline-block rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
          >
            Share this list on WhatsApp
          </a>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((o) => <OpportunityCard key={o.id} o={o} />)}
          </div>
        </>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
          No listed deadlines fall in the next 14 days. Check back soon.
        </p>
      )}
    </div>
  );
}
