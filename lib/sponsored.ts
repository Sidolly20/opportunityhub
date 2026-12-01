import type { Opportunity } from "./types";

/** A listing is sponsored until the end of the date in "sponsoredUntil" (set by hand in Supabase). */
export const isSponsored = (o: Opportunity) =>
  !!o.sponsoredUntil && Date.parse(`${o.sponsoredUntil}T23:59:59Z`) >= Date.now();
