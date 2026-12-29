import type { MetadataRoute } from "next";
import { guides } from "@/content/guides";
import { hubs, products } from "@/content/products";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

// Last real content change per page; bump it when a page's content changes, not on every build.
const REDESIGN = "2026-11-11";
// Titles and product data changed on this day (price-led titles, delivery time in every offer).
const PRICE_TITLES = "2026-12-06";

// A guide's own date, never older than the redesign that rebuilt every page. Until 2026-12-15 every guide carried
// the redesign date, so the 64 guides published in December told Google nothing had changed since November.
const guideDate = (updatedAt: string) => (updatedAt > REDESIGN ? updatedAt : REDESIGN);

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuide = guides.reduce((latest, g) => (guideDate(g.updatedAt) > latest ? guideDate(g.updatedAt) : latest), REDESIGN);
  const pages = [
    { path: "/", priority: 1, lastModified: PRICE_TITLES },
    { path: "/products", priority: 0.9 },
    ...hubs.map((h) => ({ path: `/products/category/${h.slug}`, priority: 0.9 })),
    ...products.map((p) => ({ path: `/products/${p.slug}`, priority: 0.8, lastModified: PRICE_TITLES })),
    { path: "/prices", priority: 0.8, lastModified: "2026-11-21" },
    { path: "/en/parquet-flooring-riyadh", priority: 0.7, lastModified: "2026-12-29" },
    // The index lists every guide, so it changes whenever one is added.
    { path: "/guides", priority: 0.5, lastModified: latestGuide },
    ...guides.map((g) => ({ path: `/guides/${g.slug}`, priority: 0.6, lastModified: guideDate(g.updatedAt) })),
    { path: "/catalogs", priority: 0.5, lastModified: "2026-12-11" },
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.7 },
    { path: "/faq", priority: 0.5 },
    { path: "/privacy", priority: 0.2 },
  ];
  return pages.map((p) => ({ url: absoluteUrl(p.path), lastModified: ("lastModified" in p && p.lastModified) || REDESIGN, priority: p.priority }));
}
