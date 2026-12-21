import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/site/PageShell";
import ExampleScreen from "@/components/site/ExampleScreen";
import { ClosingCta, FaqSchema, Faqs, PageHero, SectionHead } from "@/components/site/sections";
import { AltCtas, FoxyNote } from "@/components/site/offer";
import { Tick } from "@/components/site/art";
import Arrow from "@/components/site/Arrow";
import { AUDIT, addOns, offerServices, passes, serviceBySlug } from "@/lib/offer";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return offerServices.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMetadata(s.metaTitle, s.metaDescription, `/services/${s.slug}`);
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const i = offerServices.findIndex((x) => x.slug === s.slug);
  const next = offerServices[(i + 1) % offerServices.length];
  const addOn = addOns.find((a) => a.slug === s.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.metaDescription,
    url: `${SITE.url}/services/${s.slug}`,
    serviceType: s.title,
    provider: { "@type": "Organization", name: SITE.publicName, url: SITE.url },
    areaServed: { "@type": "Country", name: "United States" },
    availableLanguage: ["English", "Spanish"],
    ...(addOn
      ? { offers: { "@type": "Offer", price: addOn.price, priceCurrency: "USD", name: `${s.title} add-on, per month` } }
      : {}),
  };

  return (
    <PageShell>
      <div data-pastel={s.pastel}>
        <PageHero
          title={s.title}
          intro={s.description}
          eyebrow={`Service ${i + 1} of 7`}
          trail={[["Services", "/#services"], [s.title]]}
          pastel={s.pastel}
        >
          <FoxyNote className="service-hero__note">{s.note}</FoxyNote>
          <div className="btn-row">
            <Link className="btn" href={AUDIT.href}>
              {AUDIT.label}
            </Link>
          </div>
        </PageHero>

        <section className="section" aria-labelledby="does-title">
          <div className="container split split--even service-split">
            <div>
              <SectionHead eyebrow="What it does" title={`${s.title}, ((in plain words))`} id="does-title" />
              <ul className="signs">
                {s.whatItDoes.map((w) => (
                  <li key={w}>
                    <Tick />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ExampleScreen kind={s.screen} large />
          </div>
        </section>

        <section className="section section--paper" aria-labelledby="included-title">
          <div className="container split split--even">
            <div>
              <h2 className="h2" id="included-title">
                What’s included
              </h2>
              <ul className="included-list clean-list">
                {s.included.map((x) => (
                  <li key={x}>
                    <Tick />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card card--pastel" data-pastel={s.pastel}>
              <h2 className="h3" style={{ marginTop: 0 }}>
                Which passes include it
              </h2>
              {addOn ? (
                <p>
                  An add-on for <strong>{addOn.priceLabel}/month</strong>, on top of any pass.
                </p>
              ) : (
                <ul className="pass-chips clean-list">
                  {passes.map((p) => {
                    const yes = s.passes.includes(p.id);
                    return (
                      <li key={p.id} className={yes ? "is-in" : "is-out"}>
                        <strong>{p.name}</strong> {p.priceLabel}/month: {yes ? "included" : "not included"}
                      </li>
                    );
                  })}
                </ul>
              )}
              {s.slug === "answer-day-and-night" && <p className="muted">Website chat is in every pass. Phone answering starts with Plus.</p>}
              <p style={{ margin: 0 }}>
                <Link className="text-link" href="/pricing">
                  Compare the passes <Arrow />
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-title">
          <div className="container container--narrow">
            <SectionHead eyebrow="Questions" title="About ((this one))" id="faq-title" />
            <Faqs items={s.faqs} />
            <div className="btn-row" style={{ marginTop: "2rem" }}>
              <Link className="btn" href={AUDIT.href}>
                {AUDIT.label}
              </Link>
            </div>
            <AltCtas />
            <p style={{ marginTop: "2rem" }}>
              Next service:{" "}
              <Link className="text-link" href={`/services/${next.slug}`}>
                {next.title} <Arrow />
              </Link>
            </p>
          </div>
          <FaqSchema items={s.faqs} />
        </section>
      </div>
      <ClosingCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </PageShell>
  );
}
