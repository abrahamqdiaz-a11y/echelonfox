import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import { ClosingCta, FaqSchema, Faqs } from "@/components/site/sections";
import { ServiceSchema } from "@/components/site/offer";
import { CoreBenefits, HomepagePricing, ManagedImplementation, ProductShowcase } from "@/components/site/home";
import { BrushTail, Circled, FoxDetective, Stars } from "@/components/site/art";
import { AUDIT, homepageFaqs } from "@/lib/offer";
import { SITE } from "@/lib/site";

const TITLE = "EchelonFox | Turn Website Visitors Into Customers";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: SITE.description,
  alternates: { canonical: SITE.url },
  openGraph: {
    title: TITLE,
    description: SITE.description,
    url: SITE.url,
    type: "website",
    locale: "en_US",
    siteName: SITE.publicName,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `Foxy, the EchelonFox fox. ${SITE.headline}` }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: SITE.description, images: ["/opengraph-image"] },
};

export default function Home() {
  return (
    <PageShell>
      {/* Static definition so Netlify keeps detecting the contact form. */}
      <form name="contact" data-netlify="true" netlify-honeypot="bot-field" method="POST" hidden>
        <input type="hidden" name="form-name" value="contact" />
        <input name="bot-field" type="text" />
        <input name="name" type="text" />
        <input name="email" type="email" />
        <input name="company" type="text" />
        <input name="website" type="text" />
        <textarea name="message" />
        <input name="consent" type="checkbox" />
      </form>

      {/* 1. Hero */}
      <section className="hero hero--home" aria-labelledby="hero-title">
        <Stars className="hero__stars" />
        <BrushTail className="hero__brush" />
        <div className="container hero__grid">
          <div className="hero__inner">
            <h1 className="h1 hero__title" id="hero-title">
              Turn your website into your <Circled>best salesperson.</Circled>
            </h1>
            <p className="lead">
              EchelonFox helps small businesses attract visitors, capture leads and turn more conversations into
              customers. All on the website you already have.
            </p>
            <div className="btn-row">
              <Link className="btn" href={AUDIT.href}>
                {AUDIT.label}
              </Link>
              <a className="btn btn--ghost" href="#product">
                Explore the platform
              </a>
            </div>
            <p className="hero__small">We set it up. We manage it. You run your business.</p>
          </div>
          <div className="hero__visual">
            <FoxDetective className="hero__fox-main" title="Foxy, the EchelonFox fox, searching with a magnifying glass" />
          </div>
        </div>
      </section>

      {/* 2. Three core benefits */}
      <CoreBenefits />

      {/* 3. Product capabilities */}
      <ProductShowcase />

      {/* 4. Managed implementation */}
      <ManagedImplementation />

      {/* 5. Pricing */}
      <HomepagePricing />

      {/* 6. FAQ */}
      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <div className="section-head">
            <h2 className="h2" id="faq-title">
              Frequently asked questions.
            </h2>
          </div>
          <Faqs items={homepageFaqs} />
          <p className="faq-more">
            More answers on the <Link className="text-link" href="/pricing#faq-title">pricing page</Link> and in{" "}
            <Link className="text-link" href="/how-it-works#faq">how it works</Link>.
          </p>
        </div>
        <FaqSchema items={homepageFaqs} />
      </section>

      {/* 7. Final call to action */}
      <ClosingCta />

      <ServiceSchema />
    </PageShell>
  );
}
