## Outsourced Sales & Revenue Operations (30 November 2026)

- Added a managed monthly service at `/services/outsourced-sales-revenue-operations`, alongside the existing consulting offers. Covers business development, inside sales, RFQ and quotation management, customer account development, revenue operations, and distributor and channel development; the ideal customer profile; three engagement models; a five-step process; a comparison with the Embedded Growth Team and Build, then Run; and FAQs. No prices, guarantees or claimed industry experience.
- Structured data: Service (three engagement models as offers, no price fields), BreadcrumbList and FAQPage. The organization offer catalog lists the new service.
- `next.config.ts`: the `/services/:path` catch-all redirect now excludes the new slug. All retired service URLs still 301 to `/what-we-do`.
- Homepage: new "Strategy is only valuable when someone executes it." section after the two capabilities. Hero, offers and the rest of the page unchanged.
- Navigation (What We Do dropdown), footer, How It Works, the industry template and Contact now link to the new page.
- Contact form: optional "What are you interested in?" field (`interest`), synchronised across the component, the hidden homepage form and `public/netlify-forms.html`, and preselected from `?interest=`.
- Sitemap entry, `llms.txt` entry and extended site, contact and navigation checks.

## Prices removed (17 November 2026)

- Removed every published price from the site: offer cards, How It Works details, closing call to action, Contact, Our Approach, About, Embedded Growth Team, industry pages, meta descriptions, Open Graph text, JSON-LD offers and `llms.txt`. Offer cards now read "Book a call to scope your project".
- The site check now fails if price text or JSON-LD price fields appear on any sitemap page.

# Revenue operations positioning — 14 November 2026

- Repositioned EchelonFox as a revenue operations consultancy. New homepage headline: "Find the revenue your business already earned and lost." AI moved below the offers.
- Published one offer ladder with public prices, kept in `lib/offers.ts`: Revenue Leak Diagnostic (from $2,000), then Build (from $6,000) and Run (from $1,000 a month), or the Embedded Growth Team (from $4,200 a month).
- Replaced the nine service pages with `/what-we-do` (How It Works) and added `/embedded-growth-team`.
- Added a reusable industry template at `/industries/[slug]` with one page: industrial manufacturers and distributors. No case study is shown there because none is from that industry.
- New navigation: What We Do and Industries dropdowns. The nine-item Services dropdown is gone.
- Reframed the three case studies around the revenue problem found. Facts are unchanged.
- Every page ends with the same single call to action: "Book a Revenue Leak Diagnostic".
- Renamed the brand to "EchelonFox" everywhere (wordmark, titles, metadata, schema, OG image). New name-only logo files in `public/brand/`.
- Redirected every `/services` URL, `/pricing`, `/ecommerce`, `/saas` and `/industries` to `/what-we-do` with 301s; repointed older chained redirects so nothing hops twice.
- The insurance search article keeps its content; its links and closing call to action now follow the new structure.
- Updated titles, descriptions, Open Graph text, structured data (offers with USD starting prices), sitemap, `llms.txt` and the site checks.
- Privacy Policy and Terms of Service unchanged. No production deployment performed.

---

# EchelonFox Consulting identity — 11 November 2026

- Replaced active illustrated fox branding with a medium-weight Manrope wordmark and regular, letter-spaced CONSULTING descriptor across header, footer and utility surfaces.
- Added navy and white outlined SVG/PNG variants, a noindex brand asset review page and geometric EF SVG/ICO/PNG favicon sizes.
- Set full public organisation metadata/schema to EchelonFox AI Consulting while the visible identity reads EchelonFox Consulting. Updated social imagery, publisher logos and accessibility labels.
- Set the visible positioning to Business Strategy. Technology. Execution. Broadened main-page framing and navigation to commercial strategy, marketing, technology and operations while retaining every existing AI and business service page.
- Kept Inter body typography and existing Manrope font licensing; refined large hero/page headings to regular weight. Added no paid font or dependency.
- Preserved domain, routes, redirects, case-study data, legal entity wording, form fields/handlers and integrations. Kept legacy public image URLs only for historical external compatibility.
- See docs/BRAND-IDENTITY.md for the asset catalogue and grouped file list. No production deployment performed.

---

# Company positioning — 11 November 2026

- Removed founder-led labels and personal-brand messaging from the homepage, About, privacy policy, README and llms.txt.
- Replaced first-person founder biography on About with company-level delivery principles: commercial priorities, connected implementation and practical adoption.
- Updated About title, description and social metadata to AI Strategy & Implementation.
- Emphasised clear scope, accountable delivery, testing, handover and human oversight without inventing team size, credentials or company achievements.
- Retained accurate case-study data, service descriptions, imagery and all functional integrations.

---

# Distinct photography — 11 November 2026

- Added four different stock scenes: a code review, a business conversation, a close-up laptop review and a small group sharing ideas.
- Replaced the near-duplicate hero photo and removed repeated uses of the original office scene. The homepage, Our Approach and About now use five distinct photographs, with each used once.
- Added an editorial photograph beside the existing About closing copy; no founder, staff or client identities are inferred from stock images.
- Kept images local, compressed as WebP, explicitly sized and responsive. Only hero images are eager-loaded; editorial images remain lazy-loaded.
- Updated image sources and removed the unused portrait asset. Site copy, forms, backend behaviour and routes are unchanged.

---

# AI consultancy direction — 11 November 2026

- Repositioned EchelonFox as a founder-led AI strategy and implementation consultancy, retaining the commercial diagnosis-first approach.
- Rebuilt the homepage around AI opportunities, implementation, human oversight and adoption. Added illustrative applications for enquiries, knowledge access and operations, clearly separated from client results.
- Added dedicated AI Strategy & Readiness, AI Assistants & Integrations, and AI Adoption & Improvement routes. Reframed the existing automation page as AI Workflow & Automation.
- Made the four AI capabilities primary in navigation, service overview, footer and organisation schema. Retained all five supporting business service pages and all existing redirects.
- Updated About, Contact, Our Approach, shared CTAs, metadata, sitemap, Open Graph imagery and llms.txt to the AI positioning.
- Kept case-study data and founder biographical claims unchanged. Selected Work explicitly identifies historical business-system projects as separate from AI implementation claims.
- Added locally hosted WebP workplace photography in staggered hero panels and editorial sections. Images illustrate collaboration, not EchelonFox staff or clients. Sources are recorded in docs/IMAGE-CREDITS.md.
- Added brief one-time section reveals, subtle hero panel reveals and restrained hover feedback. Content remains visible without JavaScript. Reduced-motion preferences are respected, including changes during a session.
- Extended tests to all 22 sitemap pages, local image references and motion behaviour. Production build, TypeScript, metadata/schema/link checks and mocked contact/navigation/motion tests passed.
- Contact integration, backend code, database, email delivery and authentication infrastructure are unchanged. No production deployment performed for this branch.

---

# Consultancy redesign

## Positioning and content

- Adopted the approved growth strategy and business systems positioning, with diagnosis preceding service recommendations.
- Rebuilt the complete homepage around growth constraints, connected capabilities, methodology, documented work and a consultation path.
- Reframed `/services` as What We Do, with four connected capability groups.
- Retained and redesigned all four existing service URLs for strategy, acquisition, sales systems and automation.
- Added `/services/technology-operations` and `/services/websites-digital-infrastructure` with distinct commercial and search intent.
- Added `/our-approach` with Diagnose, Design, Build, Improve and a review loop.
- Reworked Selected Work and all three published cases around context, challenge, diagnosis, strategy, implementation and documented outcomes/completed improvements.
- Retained anonymisation, existing claims and the unpublished fourth case. Added no client metrics, testimonials or new biographical claims.
- Reworked About using existing founder-led experience and Contact using the approved challenge-led copy.
- Preserved the insurance search guide and its URL, softened the highest-ROI heading and fixed-timeline claims, applied British spellings, and restyled Insights and utility/legal pages.

## Design and navigation

- Replaced the red-pen system with midnight navy, warm off-white, charcoal, slate, white and copper.
- Added compressed, self-hosted variable Manrope and Inter fonts with their licences.
- Replaced decorative gradients with editorial layouts, restrained rules and contextual diagrams.
- Added reusable section introductions, capability layouts, process and commercial-system diagrams.
- Rebuilt the header with desktop capability disclosure, mobile navigation, Escape dismissal, focus return and route-change reset.
- Rebuilt the footer and contextual consultation sections.
- Updated administration UI accents while retaining its workflows and configured email brand settings.
- Updated Open Graph imagery and reduced-motion behaviour.

## Contact and privacy

- Added optional website input and synchronised all three Netlify form definitions.
- Retained field names, form name, static POST target, consent, honeypot, delivery mechanism and success/error states.
- Preserved direct email and Cal.com booking links.
- Updated privacy wording for consultancy positioning and the optional website field. Added no analytics or advertising scripts.

## SEO

- Preserved all existing public routes and legacy redirect configuration.
- Added new pages to the sitemap, using unique titles, descriptions, canonical and social metadata.
- Preserved ProfessionalService, WebSite, Service, BlogPosting and visible-content FAQ structured data where applicable. Removed the former automation FAQ schema with its removed FAQ content.
- Corrected `/subscribe`'s inherited homepage canonical while retaining noindex.
- Added noindex to the static Netlify form-definition page.
- Updated the service offer catalogue, Open Graph image and `llms.txt`.

## Operational preservation

- No changes to API implementations, Supabase client/server helpers, database schema, drip function, authentication middleware or legacy redirects.
- Preserved subscriptions, opt-out behaviour, campaign administration, contact import and email sending.
- No production deployment performed.

## Checks

- Added a production HTML audit and mocked React interaction checks for contact and navigation.
- Added the `test:site` command and jsdom development dependency.
- Production build, TypeScript, page metadata/link/schema checks and interaction tests pass; see VALIDATION.md for limits.
