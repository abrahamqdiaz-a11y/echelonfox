# EchelonFox

Marketing website for EchelonFox, run by Abe Quinn. It sells one productized service: an AI assistant (Foxy) answers a small business's website and missed calls in English and Spanish, captures leads, follows up until they book and sends a Monday report. Plans: Capture $300, Convert $500, Grow $1,000 a month. The older custom growth offer (twelve services) lives at /custom. Built with Next.js 16, React and TypeScript.

The look is "field notes from a fox": deep navy, fox orange, warm cream and moss green, with soft pastels for the notebook pages. Headlines use Bricolage Grotesque, body text uses Figtree and side comments use Caveat. All three are bundled at build time by `next/font/google`, so no font requests reach Google from a visitor's browser. Every illustration is hand-built SVG in `components/site/art.tsx`.

## Development

```sh
npm ci
npm run dev
```

Production remains hosted on Netlify. Contact and newsletter submissions depend on Netlify Forms; a local server does not prove notification delivery.

## Where things live

- `lib/offer.ts`: **the website-leads plans and prices**, features, FAQs, the demo script and `FACEBOOK_URL` (still TK). Change a price here and it changes everywhere, structured data included.
- `lib/site.ts`: contact details, the custom growth price (`PRICE`, shown on /custom), the Book a call link and the main navigation.
- `components/site/offer.tsx`: homepage and pricing sections for the service, plus `<Tk>` placeholders (shown on previews, hidden when Netlify's `CONTEXT` is `production`).
- `components/site/JourneyDemo.tsx`: the scripted demo on /how-it-works. No AI, no backend.
- `components/site/AuditForm.tsx`: the free audit form (Netlify form `audit`).
- `components/site/ChatWidget.tsx`: empty slot for the future live chat; loads `NEXT_PUBLIC_CHAT_WIDGET_SRC` only when set.
- `lib/services.ts`: the 12 services and 3 ad-channel pages (problem, what’s included, exclusions, FAQs, pastel colour, icon). Pages are generated from this file.
- `lib/articles.ts`: Resources articles and their categories.
- `lib/workshops.ts`: the two workshops.
- `lib/faqs.ts`: homepage FAQs.
- `lib/testimonials.ts`: client quotes. **Empty on purpose.** The homepage quotes section renders nothing until real, approved quotes are added.
- `lib/work-data.ts`: documented client projects shown on Results.
- `components/site/sections.tsx`: shared sections (page hero, postcard, notebook cards, ticket, map-pin steps, FAQs, closing call to action).
- `components/site/ServicePage.tsx`: the one template for every service page.
- `components/site/FitChecklist.tsx`, `AiSearchCheck.tsx`, `ResourceList.tsx`, `NewsletterSignup.tsx`: the interactive pieces.
- `app/globals.css`: design tokens and all styles, including the reduced-motion rules.
- `next.config.ts`: 301 redirects from every retired URL.

## Forms

- The contact form is named `contact`. Keep its fields in sync in `components/ContactForm.tsx`, the hidden form in `app/page.tsx` and `public/netlify-forms.html`.
- The audit form is named `audit`. Keep its fields in sync in `components/site/AuditForm.tsx` and `public/netlify-forms.html`.
- The newsletter form is named `newsletter`. If `NEXT_PUBLIC_NEWSLETTER_CAMPAIGN_ID` is set at build time, sign-ups go to that Supabase campaign through `/api/subscribe` instead, which also sends the first email.
- The AI search check runs entirely in the browser and sends nothing.

## Validation

```sh
npm run build
npm run test:site
```

The checks inspect every sitemap page in the production build (one H1, unique titles and descriptions, canonicals, social metadata, structured data, internal links and anchors, one closing call to action, a consistent price, redirects, form definitions) and run React/JSDOM tests on the contact form, navigation and motion. They do not replace real-browser, screen-reader or performance testing.

## Content rules

- Use British spelling and plain English.
- All wording, images and code are original. Don’t copy from other agencies’ sites.
- Don’t publish client names, quotes or performance figures without evidence and written permission.
- Every public page except Contact and the legal pages ends with the shared `ClosingCta`.

No analytics or advertising trackers are installed. Adding them requires consent behaviour and privacy-policy changes. Production deployment requires separate approval.
