# Company voice and setup fee (28 December 2026)

- The site now speaks as a company: "we" and "our team" do the work. Abe Quinn is presented as the founder clients can reach (homepage, About, Contact, pricing), not as the person doing every task.
- About: "My AI and I" is now "A team on it. A founder you can reach." with three cards, and the founder note is rewritten to match.
- The setup fee amount and its half-and-half split are no longer published. The site says "One-time setup fee". Monthly prices are unchanged.

---

# Homepage and navigation redesign (21 December 2026)

- Homepage cut from 14 sections to 7: hero, three core benefits, a tabbed product showcase, managed implementation, plans, five FAQs and a closing audit call to action. Roughly half the words.
- New hero: "Turn your website into your best salesperson." with the fox detective on the right. "See the demo" removed; the secondary button scrolls to the product showcase.
- Product showcase (`components/site/home.tsx`, `ProductTabs.tsx`, `ProductScreens.tsx`): five product areas, accessible tabs (arrow keys, Home and End), panels rendered on the server, no layout shift. Every interface is labelled as an example with a made-up business.
- Navigation is now Product, Solutions, Pricing, About and "Get a free audit". Product areas and solutions live in `lib/offer.ts` (`productAreas`, `solutions`).
- /about is live again (it redirected to /): team, founder note and the fit checklist. The homepage's longer FAQ list moved to /how-it-works#faq; the Monday report section there is /how-it-works#report. The scripted walkthrough is described as an illustrative example, not a live demo.
- The closing call to action is navy with Foxy and asks "How much business is your website missing?" on every audit page. The newsletter signup moved into the footer.
- Plans use "plan" language first (Trail Pass stays as a small label). Each plan has an outcome line; `SETUP` and `keyTerms` sit beside the prices in `lib/offer.ts`. No price or term changed.
- Locale is now en-US. Homepage title and description updated. Site checks updated for the new homepage, menu, FAQ schema and /about. No production deployment performed.

---

# "Field notes from a fox" redesign (15 December 2026)

- Rebuilt the site as a multi-page marketing-team site with a quirky, handmade look: deep navy, fox orange, warm cream, moss green and pastels; Bricolage Grotesque, Figtree and Caveat; paper grain, soft shadows, small hover wiggles and full reduced-motion support.
- New homepage in twelve sections: hero with brush-stroke fox tail and hand-circled words, a postcard note from Abe, 12 notebook service cards, an interactive fit checklist that walks a fox along a trail, before and after, client quotes (hidden until real ones exist), a trail-pass pricing ticket at $3,450 a month, four map-pin steps, FAQs, closing call to action, Field Notes signup and a campfire night-sky footer.
- New navigation: What’s included dropdown, Pricing, Results, Workshops, Resources, Tools, Newsletter and an orange Book a call button, in a floating rounded bar.
- New pages: What’s included plus 12 service pages and Google, Reddit and ChatGPT ads pages; Pricing; Results; Workshops (sales, and AI for teams); Resources with topic filters and 10 new articles; the fractional CMO guide, cost and first 90 days; Tools with a free AI search check; Try us for one task; Nonprofit marketing; Newsletter; Contact.
- Prices are public again: one plan, $3,450 a month, month to month, software and ad spend extra.
- Retired /what-we-do, /embedded-growth-team, /industries, /our-approach, /about, /work and /insights with 301 redirects. The insurance search guide moved to /resources.
- Privacy policy updated for newsletter sign-ups and the in-browser AI search check. Terms unchanged.
- Site checks rewritten for the new structure. No production deployment performed.

---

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
