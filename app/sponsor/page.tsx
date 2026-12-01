import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Advertise or Submit an Opportunity",
  description: `Submit a genuine opportunity or sponsor ${SITE.name} to reach African students, developers and founders.`,
  alternates: { canonical: "/sponsor" },
};

const OPTIONS = [
  { t: "Submit an opportunity (free)", d: "Genuine jobs, fellowships, scholarships and programmes. Send the official link, deadline and who can apply." },
  { t: "Featured listing", d: "Your opportunity shown first in the directory and its category for an agreed period, marked “Sponsored”." },
  { t: "Sidebar sponsor", d: "Your message beside opportunity pages, clearly labelled." },
  { t: "Community shout-out", d: "A labelled mention in our shared deadline list, for opportunities that fit our readers." },
];

const RULES = [
  "Every paid placement is labelled.",
  "We do not accept pay-to-apply schemes, betting, loans or “guaranteed” offers.",
  "Payment does not buy a positive review or change what we say about eligibility.",
  "Traffic figures are shared on request, taken from our analytics. We do not guess them.",
];

const SEND = ["Organisation name and website", "The official page for the opportunity", "Who can apply, and the closing date", "The placement and dates you want"];

export default function Sponsor() {
  const mail = SITE.sponsorEmail
    ? `mailto:${SITE.sponsorEmail}?subject=${encodeURIComponent(`Sponsorship or submission: ${SITE.name}`)}&body=${encodeURIComponent(SEND.map((s) => `${s}:\n`).join("\n"))}`
    : "";
  const button = "mt-8 inline-block rounded-xl bg-emerald-600 px-6 py-3.5 font-bold text-white hover:bg-emerald-700";
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Advertise / Submit" }]} />
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink">Advertise or submit</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Reach African students, developers and founders while they are looking for their next step.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {OPTIONS.map((o) => (
          <div key={o.t} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-ink">{o.t}</h2>
            <p className="mt-2 text-sm text-slate-600">{o.d}</p>
          </div>
        ))}
      </div>
      <h2 className="mt-10 text-2xl font-bold text-ink">Our rules</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">{RULES.map((r) => <li key={r}>{r}</li>)}</ul>
      <h2 className="mt-10 text-2xl font-bold text-ink">What to send us</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">{SEND.map((r) => <li key={r}>{r}</li>)}</ul>
      {mail ? (
        <a href={mail} data-track="sponsor_email" className={button}>Email us: {SITE.sponsorEmail}</a>
      ) : SITE.whatsapp ? (
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" data-track="sponsor_whatsapp" className={button}>Contact us on WhatsApp</a>
      ) : (
        <p className="mt-8 text-slate-600">Contact details are coming soon.</p>
      )}
    </div>
  );
}
