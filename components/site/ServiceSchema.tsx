import { SITE } from "@/lib/site";
import type { Offer } from "@/lib/offers";

/** Anything with a name and summary can be described as an offer. */
type OfferLike = Pick<Offer, "name" | "summary">;

/**
 * Schema.org offer for one rung of the ladder. Prices are not published, so it
 * carries no price, priceCurrency or priceSpecification.
 */
export function offerSchema(o: OfferLike, url: string) {
  return {
    "@type": "Offer",
    name: o.name,
    description: o.summary,
    url,
  };
}

/** Service structured data for a page that sells one or more offers. */
export default function ServiceSchema({
  name,
  description,
  path,
  offers,
  serviceType = "Go-to-market strategy and revenue operations consulting",
}: {
  name: string;
  description: string;
  path: string;
  offers: OfferLike[];
  serviceType?: string;
}) {
  const url = `${SITE.url}${path}`;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name,
          serviceType,
          description,
          url,
          provider: {
            "@type": "Organization",
            name: SITE.publicName,
            url: SITE.url,
          },
          areaServed: { "@type": "Country", name: "United States" },
          offers: offers.map((o) => offerSchema(o, url)),
        }),
      }}
    />
  );
}
