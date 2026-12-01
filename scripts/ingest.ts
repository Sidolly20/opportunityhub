import { createClient } from "@supabase/supabase-js";
import { runFetcher } from "../lib/fetcher";

/** Stops the run (red cross on GitHub) with a message in plain words. */
function stop(message: string): never {
  console.error(`\nSTOPPED: ${message}\n`);
  process.exit(1);
}

async function main() {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  // On GitHub, a missing secret would otherwise save listings to a temporary file that is thrown away.
  if (process.env.GITHUB_ACTIONS) {
    const missing = ["GEMINI_API_KEY", "SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"].filter((n) => !process.env[n]?.trim());
    if (missing.length) stop(`these GitHub secrets are missing or empty: ${missing.join(", ")}. Add them under Settings > Secrets and variables > Actions.`);
  }

  const r = await runFetcher();
  console.log(JSON.stringify(r, null, 2));

  if (url && key) {
    const sb = createClient(url, key, { auth: { persistSession: false } });
    const { count, error } = await sb.from("opportunities").select("id", { count: "exact", head: true });
    if (error) stop(`could not count the rows in Supabase. ${error.message}`);
    console.log(`\nSAVED THIS RUN: ${r.added} new, ${r.refreshed} re-checked`);
    console.log(`LISTINGS IN SUPABASE NOW: ${count}`);
    if (!count) stop("Supabase has no listings. Look at 'errors', 'skipped' and 'fetchProblems' above. Also make sure SUPABASE_SERVICE_ROLE_KEY is the service_role (secret) key, not the public one.");
  }

  if (r.errors.length > 0 && r.added === 0) stop(`nothing new was added. First error: ${r.errors[0]}`);
}

main().catch((e) => stop(e instanceof Error ? e.message : String(e)));
