import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import DirectoryFilter from "@/components/DirectoryFilter";
import { COLLECTIONS, MIN_FOR_COLLECTION } from "@/lib/collections";
import { getActive } from "@/lib/data";

export const revalidate = 3600;
export const generateStaticParams = () => COLLECTIONS.map((c) => ({ slug: c.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  if (!c) return { title: "Not found", robots: { index: false } };
  const thin = (await getActive()).filter(c.match).length < MIN_FOR_COLLECTION;
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: `/collections/${c.slug}` },
    ...(thin ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const c = COLLECTIONS.find((x) => x.slug === slug);
  if (!c) notFound();
  const items = (await getActive()).filter(c.match);
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: c.h1 }]} />
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink">{c.h1}</h1>
      <p className="mb-8 mt-3 max-w-3xl text-slate-600">{c.intro}</p>
      <DirectoryFilter items={items} />
    </div>
  );
}
