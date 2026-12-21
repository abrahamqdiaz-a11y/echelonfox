import type { MetadataRoute } from "next";
import { services, adChannels } from "@/lib/services";
import { articles } from "@/lib/articles";
import { workshops } from "@/lib/workshops";
import { offerServices } from "@/lib/offer";

const BASE = "https://echelonfox.com";
const REDESIGN = "2026-12-21";

type Entry = [path: string, priority: number, changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"], lastModified?: string];

const entries: Entry[] = [
  ["", 1],
  ...offerServices.map((s): Entry => [`/services/${s.slug}`, 0.9]),
  ["/how-it-works", 0.9],
  ["/about", 0.7],
  ["/website-check", 0.8],
  ["/audit", 0.9],
  ["/custom", 0.7],
  ...services.map((s): Entry => [`/whats-included/${s.slug}`, 0.8]),
  ...adChannels.map((s): Entry => [`/whats-included/paid-ads/${s.slug}`, 0.7]),
  ["/pricing", 0.9],
  ["/try-one-task", 0.7],
  ["/results", 0.7],
  ["/workshops", 0.6],
  ...workshops.map((w): Entry => [`/workshops/${w.slug}`, 0.6]),
  ["/resources", 0.6, "weekly"],
  ...articles.map((a): Entry => [`/resources/${a.slug}`, 0.5, "yearly", a.date]),
  ["/resources/search-visibility-for-insurance-agencies", 0.5, "yearly", "2026-09-23"],
  ["/fractional-cmo", 0.6],
  ["/fractional-cmo/cost", 0.6],
  ["/fractional-cmo/first-90-days", 0.6],
  ["/tools", 0.5],
  ["/tools/ai-search-check", 0.7],
  ["/nonprofits", 0.6],
  ["/newsletter", 0.5],
  ["/contact", 0.9],
  ["/privacy", 0.3, "yearly"],
  ["/terms", 0.3, "yearly", "2026-06-15"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map(([path, priority, changeFrequency = "monthly", lastModified = REDESIGN]) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(lastModified),
    changeFrequency,
    priority,
  }));
}
