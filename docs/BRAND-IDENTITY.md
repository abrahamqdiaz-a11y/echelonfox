# EchelonFox identity

## Naming

- The name is **EchelonFox** everywhere: wordmark, navigation, page titles, Open Graph text and structured data. The "CONSULTING" descriptor and the "EchelonFox AI Consulting" / "EchelonFox Consulting" names were retired on 14 November 2026.
- Positioning: **a revenue operations consultancy.** Headline: *Find the revenue your business already earned and lost.*
- The Privacy Policy and Terms of Service keep their existing legal entity wording.

## Wordmark

`components/site/Wordmark.tsx` pairs the fox head (`FoxHead` in `components/site/art.tsx`) with "Echelon**Fox**" set in Bricolage Grotesque ExtraBold, with "Fox" in fox orange. Navy #14213d, fox #e8692c, cream #fbf4e6.

### Downloadable assets

- `public/brand/echelonfox-fox-logo.png`: the fox head on cream, 512 × 512. Used as the logo in structured data.

The old text-only wordmarks, the EF monogram and the `identity.html` review page were deleted on 16 December 2026.

## Favicon

The fox head, drawn on a 48-unit grid. `app/icon.svg` is the source; `app/favicon.ico` (16, 32, 48), `public/favicon-16.png`, `public/favicon-32.png` and `public/apple-touch-icon.png` (fox on cream) are rendered from it.

## Share thumbnail

`app/opengraph-image.tsx` renders the 1200 × 630 Open Graph and Twitter image: cream card, fox, wordmark and headline, using the fonts in `app/_og/`. The price comes from `lib/site.ts`.
