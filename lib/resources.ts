import { articles, CATEGORY_LABELS } from "./articles";
import type { ResourceCard } from "@/components/site/ResourceList";

/** The longer guide kept from the old Insights section. */
export const legacyGuide: ResourceCard = {
  href: "/resources/search-visibility-for-insurance-agencies",
  title: "Search visibility for insurance agencies: local SEO and AI search in one plan",
  excerpt: "A ten-step plan for independent agencies to show up in the map pack, organic results and AI answers.",
  category: "ai",
  categoryLabel: CATEGORY_LABELS.ai,
  date: "2026-09-23",
  readMinutes: 24,
};

export const resourceCards: ResourceCard[] = [
  ...articles.map((a) => ({
    href: `/resources/${a.slug}`,
    title: a.title,
    excerpt: a.excerpt,
    category: a.category,
    categoryLabel: CATEGORY_LABELS[a.category],
    date: a.date,
    readMinutes: a.readMinutes,
  })),
  legacyGuide,
].sort((a, b) => b.date.localeCompare(a.date));

export const categoryList = Object.entries(CATEGORY_LABELS) as [string, string][];
