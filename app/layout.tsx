import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Figtree } from "next/font/google";
import "./globals.css";
import Motion from "@/components/site/Motion";
import CookieConsent from "@/components/CookieConsent";
import { PRICE, SITE } from "@/lib/site";
import { services } from "@/lib/services";
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});
const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});
const hand = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-hand-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.publicName}: a small marketing team for one flat monthly fee`,
    template: `%s | ${SITE.publicName}`,
  },
  description: SITE.description,
  icons: {
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: SITE.url,
  },
  openGraph: {
    title: `${SITE.displayName} — ${SITE.headline}`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.publicName,
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE.displayName} — ${SITE.headline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.displayName} — ${SITE.headline}`,
    description: SITE.description,
    site: "@echelonfox",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: "2uafgQSWcTThnQUPMe3Mb0bkf0MgbRJ7htDgQU5VMfU",
  },
};

export const viewport: Viewport = {
  themeColor: "#14213d",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.publicName,
  url: SITE.url,
  logo: `${SITE.url}/brand/echelonfox-fox-logo.png`,
  description: SITE.description,
  email: SITE.email,
  sameAs: [SITE.linkedin],
  founder: { "@type": "Person", name: SITE.founder },
  areaServed: { "@type": "Country", name: "United States" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Marketing services, one flat monthly fee",
    itemListElement: [
      {
        "@type": "Offer",
        name: "EchelonFox monthly plan",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: PRICE.amount,
          priceCurrency: "USD",
          unitText: "MONTH",
        },
        priceCurrency: "USD",
        url: `${SITE.url}/pricing`,
        itemOffered: services.map((s) => ({
          "@type": "Service",
          name: s.name,
          url: `${SITE.url}/whats-included/${s.slug}`,
        })),
      },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.publicName,
  url: SITE.url,
  publisher: { "@type": "Organization", name: SITE.publicName, url: SITE.url },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        {children}
        <CookieConsent />
        <Motion />
      </body>
    </html>
  );
}
