import { appendFileSync } from "fs";
import { addByLink, type AddResult } from "../lib/fetcher";

const MAX_LINKS = 5;

function say(line: string) {
  console.log(line);
  // Shows the same text on the front page of the GitHub run, which is easy to read on a phone.
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${line}\n\n`);
}

function stop(message: string): never {
  say(`STOPPED: ${message}`);
  process.exit(1);
}

async function main() {
  if (process.env.GITHUB_ACTIONS) {
    const missing = ["GEMINI_API_KEY", "SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"].filter((n) => !process.env[n]?.trim());
    if (missing.length) stop(`these GitHub secrets are missing or empty: ${missing.join(", ")}.`);
  }

  // Only split before "http", because some web addresses contain commas.
  const links = [...new Set((process.env.LINKS ?? "").split(/[\s,]+(?=https?:\/\/)|\s+/i).map((s) => s.trim().replace(/,$/, "")).filter(Boolean))];
  if (links.length === 0) stop("no link was given.");
  if (links.length > MAX_LINKS) stop(`please give ${MAX_LINKS} links or fewer at a time.`);

  const site = (process.env.SITE_URL ?? "").replace(/\/$/, "");
  let saved = 0;
  for (let i = 0; i < links.length; i++) {
    if (i > 0) await new Promise((r) => setTimeout(r, 4500)); // stays within the free AI limits
    let r: AddResult;
    try {
      r = await addByLink(links[i]);
    } catch (e) {
      r = { link: links[i], ok: false, message: e instanceof Error ? e.message : String(e) };
    }
    if (r.ok) saved++;
    say(`${r.ok ? "✅" : "❌"} ${r.message}`);
    say(r.slug ? `${site}/opportunity/${r.slug}` : r.link);
  }

  say(`SAVED: ${saved} of ${links.length}. New listings can take up to an hour to show in lists.`);
  if (saved === 0) process.exit(1);
}

main().catch((e) => stop(e instanceof Error ? e.message : String(e)));
