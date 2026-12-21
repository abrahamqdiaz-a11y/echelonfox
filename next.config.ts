import type { NextConfig } from "next";

/**
 * Permanent (301) redirects.
 *
 * Next.js answers `permanent: true` with 308, which search engines treat the same
 * as a 301 but which some checkers report differently. `statusCode: 301` sends a
 * literal 301, as specified for the September 2026 restructure.
 *
 * Every rule points straight at its final destination, so no URL hops twice.
 */
const moved = (source: string, destination: string) => ({ source, destination, statusCode: 301 as const });

/** Nov 2026: nine service pages, retired before the December redesign. */
const retiredServices = [
  "commercial-diagnosis",
  "customer-acquisition",
  "sales-process-crm",
  "technology-operations",
  "ai-automation",
  "websites-digital-infrastructure",
  "ai-strategy",
  "ai-assistants",
  "ai-adoption",
];

/** Sep 2026: single-channel service pages, retired earlier. */
const olderServices = [
  "analytics-growth",
  "brand-identity",
  "seo-content",
  "paid-media",
  "social-media",
  "email-crm",
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Sep 2026: the local SEO and AI search guides were merged into one.
      moved("/insights/local-seo-for-insurance-agents", "/resources/search-visibility-for-insurance-agencies"),
      moved("/insights/ai-search-for-insurance-agencies", "/resources/search-visibility-for-insurance-agencies"),
      moved("/blog/local-seo-for-insurance-agents", "/resources/search-visibility-for-insurance-agencies"),
      moved("/blog/ai-search-for-insurance-agencies", "/resources/search-visibility-for-insurance-agencies"),

      // Dec 2026: Insights became Resources. Old /blog URLs go straight there too.
      moved("/insights", "/resources"),
      moved("/insights/:slug*", "/resources/:slug*"),
      moved("/blog", "/resources"),
      moved("/blog/:slug*", "/resources/:slug*"),

      // Dec 2026 relaunch (website-leads, then Trail Pass): the 12-service overview moved to /custom.
      // The individual service pages stay at /whats-included/<service>.
      moved("/whats-included", "/custom"),
      moved("/custom-growth", "/custom"),
      moved("/free-audit", "/audit"),
      moved("/check", "/website-check"),

      // Dec 2026 homepage redesign: /about is a live page again (founder, team and fit checklist).
      // Dec 2026 "field notes" redesign: service URLs now live under /whats-included.
      // Dec 2026 Trail Pass: /services/<slug> are live again for the seven services.
      moved("/services", "/#product"),
      ...retiredServices.map((s) => moved(`/services/${s}`, "/custom")),
      ...olderServices.map((s) => moved(`/services/${s}`, "/custom")),
      moved("/what-we-do", "/custom"),
      moved("/websites", "/whats-included/website-design"),
      moved("/ai-agents", "/how-it-works"),
      moved("/embedded-growth-team", "/custom"),
      moved("/our-approach", "/custom"),
      moved("/work", "/results"),
      moved("/work/:slug", "/results"),
      moved("/ecommerce", "/custom"),
      moved("/saas", "/custom"),
      moved("/industries", "/custom"),
      moved("/industries/:slug", "/custom"),
    ];
  },
};

export default nextConfig;
