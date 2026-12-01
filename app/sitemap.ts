import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getActive } from "@/lib/data";
import { CATEGORY_INFO } from "@/lib/categories";
import { readyCollections } from "@/lib/collections";
import { GUIDES } from "@/lib/guides";
import { isIndexable } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items = await getActive();
  // Only claim an update date when something really changed.
  const newest = (list: typeof items) => (list.length ? new Date(list.reduce((m, o) => (o.createdAt > m ? o.createdAt : m), list[0].createdAt)) : undefined);
  const fixed = ["/about", "/sponsor", "/privacy", "/guides"].map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));
  return [
    { url: SITE.url, lastModified: newest(items), changeFrequency: "daily", priority: 1 },
    ...CATEGORY_INFO.filter((c) => c.name !== "News" || items.some((o) => o.category === "News")).map((c) => ({
      url: `${SITE.url}/category/${c.slug}`,
      lastModified: newest(items.filter((o) => o.category === c.name)),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...GUIDES.map((g) => ({
      url: `${SITE.url}/guides/${g.slug}`,
      lastModified: new Date(g.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...fixed,
    { url: `${SITE.url}/closing-soon`, changeFrequency: "daily" as const, priority: 0.7 },
    ...readyCollections(items).map((c) => ({
      url: `${SITE.url}/collections/${c.slug}`,
      lastModified: newest(items.filter(c.match)),
      changeFrequency: "daily" as const,
      priority: 0.7,
    })),
    ...items.filter(isIndexable).map((o) => ({
      url: `${SITE.url}/opportunity/${o.slug}`,
      lastModified: new Date(o.checkedAt ?? o.createdAt),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
