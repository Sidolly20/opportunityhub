import { getAll } from "./store";
import { statusOf } from "./dates";
import { isSponsored } from "./sponsored";
import type { Opportunity } from "./types";

/** All items that are not closed: sponsored ones first, then newest. */
export async function getActive(): Promise<Opportunity[]> {
  const all = await getAll();
  return all.filter((o) => statusOf(o) !== "closed").sort((a, b) => Number(isSponsored(b)) - Number(isSponsored(a)));
}
