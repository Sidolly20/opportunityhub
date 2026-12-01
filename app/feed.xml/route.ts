import { getActive } from "@/lib/data";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS feed, so readers and automation tools can follow new listings. Job board posts are left out (their terms). */
export async function GET() {
  const items = (await getActive())
    .filter((o) => !["Remotive", "Jobicy", "Himalayas"].includes(o.sourceName))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 30);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${x(SITE.name)}</title><link>${x(SITE.url)}</link><description>${x(SITE.description)}</description>
${items.map((o) => `<item><title>${x(o.title)}</title><link>${x(`${SITE.url}/opportunity/${o.slug}`)}</link><guid>${x(`${SITE.url}/opportunity/${o.slug}`)}</guid><pubDate>${new Date(o.createdAt).toUTCString()}</pubDate><description>${x(o.summary)}</description></item>`).join("\n")}
</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
