/**
 * Arabic pages that have an English twin under /en (the owner, 2026-12-28: «ركز علي الانجليزي»). The hreflang tags
 * of both pages and the link from the Arabic page read this one list, so the pair always matches.
 */
const ENGLISH_TWINS: Record<string, string> = {
  "/products/category/parquet": "/en/parquet-flooring-riyadh",
};

/** The Arabic and English paths of the pair a page belongs to (either side), or null for a page without a twin. */
export function languagePair(path: string): { ar: string; en: string } | null {
  for (const [ar, en] of Object.entries(ENGLISH_TWINS)) if (path === ar || path === en) return { ar, en };
  return null;
}
