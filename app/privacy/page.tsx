import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} handles your data.`,
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy policy" }]} />
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink">Privacy policy</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-slate-700">
        <p><strong>Saved opportunities.</strong> When you tap “Save”, the list is kept in your own browser. It is not sent to us.</p>
        <p><strong>Analytics.</strong> If analytics is switched on, we ask first. If you allow it, Google Analytics uses cookies to count visits and clicks, such as clicks on apply and share buttons. You can clear this choice by clearing the site’s data in your browser.</p>
        <p><strong>Email list.</strong> If we offer one and you join, your email address is used to send you the list. You can unsubscribe at any time.</p>
        <p><strong>Third-party links.</strong> Listings link to other websites, which have their own privacy practices.</p>
        <p><strong>Sponsorship.</strong> Paid placements are labelled “Sponsored”.</p>
        {SITE.sponsorEmail && <p><strong>Contact.</strong> Questions or deletion requests: {SITE.sponsorEmail}.</p>}
      </div>
    </div>
  );
}
