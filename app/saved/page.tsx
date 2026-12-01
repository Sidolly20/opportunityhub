import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import SavedList from "@/components/SavedList";
import { getActive } from "@/lib/data";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Saved Opportunities",
  description: "The opportunities you saved on this device.",
  alternates: { canonical: "/saved" },
  robots: { index: false, follow: true },
};

export default async function Saved() {
  const items = await getActive();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Saved" }]} />
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink">Saved opportunities</h1>
      <p className="mt-3 text-slate-600">Kept in this browser only. No account needed.</p>
      <SavedList items={items} />
    </div>
  );
}
