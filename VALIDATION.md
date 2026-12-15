# Redesign validation

Updated for the "field notes from a fox" redesign on 15 December 2026.

## Passing checks

- Next.js production build and TypeScript compilation.
- `npm run test:site` across all 45 sitemap pages: one H1, unique titles and descriptions, self-canonicals, Open Graph and social metadata, valid JSON-LD, internal links and anchors, Service schema and a Book a call link on every service page, exactly one closing call to action per page (except Contact and legal), banned-phrase check, the only price shown is $3,200 (as "Starting at"), the quotes section is hidden while `lib/testimonials.ts` is empty, redirects present for retired URLs, contact and newsletter form definitions, reduced-motion rule.
- Contact form, navigation (What’s included dropdown with 13 links, every nav item, Book a call) and motion component tests in JSDOM.
- ESLint is clean for every new and changed file. Lint errors that remain are in the admin pages and the Node test scripts, and predate this change.
- Headless Chromium at 1440px and 390px: no horizontal overflow and no console errors on the homepage, a service page, Pricing, Resources, a workshop page, the paid ads page and the AI search check. The fit checklist moves the fox and updates its verdict. Resource filters update the list and the URL. The AI search check scores answers. With reduced motion on, animations are switched off.

## Not verified

Real keyboard traversal, screen readers, other browsers and Core Web Vitals. Netlify form delivery, newsletter delivery, Supabase and booking were not exercised: no credentials were available here. No production deployment has been made.
