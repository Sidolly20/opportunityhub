/** Saved listings are kept only in the visitor's own browser. */
const KEY = "saved-opportunities";

export function readSaved(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

/** Returns true if the listing is saved after the change. */
export function toggleSaved(slug: string): boolean {
  const now = readSaved();
  const next = now.includes(slug) ? now.filter((s) => s !== slug) : [slug, ...now].slice(0, 100);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  return next.includes(slug);
}
