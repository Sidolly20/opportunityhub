import { createHash } from "crypto";
import slugify from "slugify";
import type { Opportunity } from "../types";
import { looksLikeScam } from "./remotive";

/**
 * Two more public job feeds whose terms allow showing their jobs on your own site.
 * Their rules: name them as the source, send "apply" clicks to their link, and do not pass the
 * jobs on to Google Jobs or other job boards. So: no JobPosting data, and these pages are never
 * upgraded or submitted to Google (they have no "checkedAt", which keeps them noindex).
 * Jobicy: https://github.com/Jobicy/remote-jobs-api
 * Himalayas: https://himalayas.app/docs/remote-jobs-api
 */

const MAX_PER_SOURCE = 8;
const TECH = /developer|engineer|software|\bdata\b|devops|design|product|front.?end|back.?end|full.?stack|mobile|cloud|security|\bqa\b|machine learning|analyst|technical|\bweb\b|\bIT\b/i;
const AFRICA = /nigeria|africa|ghana|kenya|rwanda|uganda|tanzania|egypt|morocco|senegal|ethiopia|cameroon/i;
const OPEN = /anywhere|worldwide|global|nigeria|\bafrica\b/i;

interface Job {
  source: "Jobicy" | "Himalayas";
  title: string;
  company: string;
  link: string;
  location: string;
  type: string;
  published?: number;
  expires?: number;
}

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#0?38;/g, "&").replace(/&#8211;/g, "–").replace(/&#8217;|&#039;/g, "’").replace(/&quot;/g, '"');
/** Accepts seconds, milliseconds or a date string. */
const toMs = (v: unknown) => {
  const n = typeof v === "number" ? (v < 1e12 ? v * 1000 : v) : Date.parse(String(v ?? ""));
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

async function getJson(url: string): Promise<any> {
  try {
    const res = await fetch(url, { headers: { "User-Agent": "OpportunityHubBot/1.0" }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) {
      console.warn(`[feeds] HTTP ${res.status} from ${new URL(url).hostname}`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.warn(`[feeds] could not reach ${new URL(url).hostname}:`, err instanceof Error ? err.message : err);
    return null;
  }
}

async function jobicy(): Promise<Job[]> {
  const body = await getJson("https://jobicy.com/api/jobs?count=100");
  return (body?.jobs ?? [])
    .filter((j: any) => j?.jobTitle && j?.companyName && j?.url && OPEN.test(String(j.jobGeo ?? "")))
    .map((j: any): Job => ({
      source: "Jobicy",
      title: decode(String(j.jobTitle)),
      company: decode(String(j.companyName)),
      link: String(j.url),
      location: decode(String(j.jobGeo)).trim(),
      type: [j.jobType].flat().filter(Boolean).join(", "),
      published: toMs(j.pubDate),
    }));
}

async function himalayas(): Promise<Job[]> {
  const out: Job[] = [];
  for (const query of ["country=NG&sort=recent", "worldwide=true&sort=recent"]) {
    const body = await getJson(`https://himalayas.app/jobs/api/search?${query}`);
    for (const j of body?.jobs ?? []) {
      const places: string[] = (j?.locationRestrictions ?? []).map((p: any) => (typeof p === "string" ? p : p?.name)).filter(Boolean);
      const african = places.filter((p) => AFRICA.test(p));
      if (!j?.title || !j?.companyName || !j?.applicationLink || (places.length > 0 && african.length === 0)) continue;
      const named = african.find((p) => /nigeria/i.test(p)) ?? african[0];
      out.push({
        source: "Himalayas",
        title: String(j.title),
        company: String(j.companyName),
        link: String(j.applicationLink),
        location: places.length === 0 ? "Worldwide" : places.length > 1 ? `${named} and ${places.length - 1} other countries` : named,
        type: String(j.employmentType ?? ""),
        published: toMs(j.pubDate),
        expires: toMs(j.expiryDate),
      });
    }
  }
  return out;
}

const sameJob = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export async function fetchFeedJobs(existing: Opportunity[]): Promise<Opportunity[]> {
  const knownIds = new Set(existing.map((o) => o.id));
  const knownTitles = new Set(existing.map((o) => sameJob(o.title)));
  const out: Opportunity[] = [];

  for (const jobs of await Promise.all([jobicy(), himalayas()])) {
    let taken = 0;
    for (const job of jobs) {
      if (taken >= MAX_PER_SOURCE) break;
      const title = clip(`${job.title} at ${job.company}`, 150);
      const id = createHash("sha256").update(`${job.source}|${job.link.split("?")[0]}`).digest("hex").slice(0, 24);
      const now = Date.now();
      if (knownIds.has(id) || knownTitles.has(sameJob(title))) continue;
      if (!TECH.test(job.title) || looksLikeScam(`${job.title} ${job.company}`)) continue;
      if ((job.expires && job.expires < now) || (job.published && now - job.published > 30 * 86_400_000)) continue;
      knownIds.add(id);
      knownTitles.add(sameJob(title));
      taken++;
      const type = job.type.replace(/[_-]/g, " ") || "not stated";
      out.push({
        id,
        slug: `${slugify(job.title, { lower: true, strict: true }).slice(0, 70)}-${id.slice(0, 6)}`,
        title,
        category: /\bintern(ship)?\b/i.test(job.title) ? "Internships" : "Remote Jobs",
        deadline: job.expires ? new Date(job.expires).toISOString().slice(0, 10) : null,
        eligibility: [clip(`Location listed: ${job.location}`, 120)],
        location: clip(job.location, 80),
        summary: clip(`${job.company} is hiring for ${job.title}. Location listed: ${job.location}. Job type: ${type}. Read the full description and apply through ${job.source}.`, 400),
        keyTakeaways: [`Job type: ${type}`, "Confirm the location rules on the listing before you apply"],
        sourceName: job.source,
        sourceUrl: job.link,
        publishedAt: new Date(job.published ?? now).toISOString(),
        createdAt: new Date(now).toISOString(),
      });
    }
    console.log(`[feeds] added ${taken} of ${jobs.length} listings read`);
  }
  return out;
}
