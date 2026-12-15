import Link from "next/link";
import type { Service } from "@/lib/content-types";
import { adChannels, services } from "@/lib/services";
import { BOOK_CALL, SITE } from "@/lib/site";
import Arrow from "./Arrow";
import PageShell from "./PageShell";
import { Aside, ClosingCta, FaqSchema, Faqs, PageHero, SectionHead } from "./sections";
import { PencilArrow, ServiceIcon, Tick, plainTitle } from "./art";

/** One template for every service and ad-channel page. Each gets its own pastel. */
export default function ServicePage({ service: s }: { service: Service }) {
  const parent = s.parent ? services.find((p) => p.slug === s.parent) : undefined;
  const base = parent ? `/whats-included/${parent.slug}` : "/whats-included";
  const path = parent ? `${base}/${s.slug}` : `/whats-included/${s.slug}`;
  const trail: [string, string?][] = parent
    ? [["What’s included", "/whats-included"], [parent.name, base], [s.name]]
    : [["What’s included", "/whats-included"], [s.name]];
  const i = services.findIndex((x) => x.slug === s.slug);
  const next = i >= 0 ? services[(i + 1) % services.length] : parent;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.metaDescription,
    url: `${SITE.url}${path}`,
    serviceType: s.name,
    provider: { "@type": "ProfessionalService", name: SITE.publicName, url: SITE.url },
    areaServed: { "@type": "Country", name: "United States" },
  };

  return (
    <PageShell>
      <div data-pastel={s.color}>
        <PageHero
          title={s.title}
          intro={s.intro}
          eyebrow={s.name}
          aside={s.aside}
          trail={trail}
          pastel={s.color}
          art={<ServiceIcon name={s.icon} />}
        >
          <div className="btn-row">
            <Link className="btn" href={BOOK_CALL.href}>
              {BOOK_CALL.label}
            </Link>
            <PencilArrow label="talk it through" flip />
          </div>
        </PageHero>

        {/* The problem */}
        <section className="section" aria-labelledby="problem-title">
          <div className="container split">
            <div className="sticky">
              <p className="eyebrow">The problem</p>
              <h2 className="h2" id="problem-title">
                {s.problem.heading}
              </h2>
              {s.problem.body.map((p) => (
                <p key={p} className="lead muted">
                  {p}
                </p>
              ))}
            </div>
            <div>
              <p className="margin-note">Sound familiar?</p>
              <ul className="signs">
                {s.problem.signs.map((sign) => (
                  <li key={sign}>
                    <Tick />
                    {sign}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Aside>Here’s what goes in the backpack.</Aside>

        {/* What's included */}
        <section className="section section--pastel" aria-labelledby="included-title">
          <div className="container">
            <SectionHead
              eyebrow="What’s included"
              title="What we ((actually do))"
              intro={`All of this is part of the one flat monthly fee, alongside the other ${services.length - 1} services.`}
              id="included-title"
            />
            <ol className="included">
              {s.included.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
            <div className="extras">
              <strong>Not included, or billed separately:</strong>
              <ul>
                {s.notIncluded.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
            {s.slug === "paid-ads" && (
              <div className="channel-links">
                {adChannels.map((c) => (
                  <Link key={c.slug} href={`/whats-included/paid-ads/${c.slug}`} className="card card--pastel" data-pastel={c.color}>
                    <ServiceIcon name={c.icon} className="notebook__icon" />
                    <h3>{c.name}</h3>
                    <p className="muted">{c.short}</p>
                    <span className="card__more">
                      Read the {c.name} notes <Arrow />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* FAQs */}
        <section className="section" aria-labelledby="faq-title">
          <div className="container container--narrow">
            <SectionHead eyebrow="FAQs" title={`${plainTitle(s.name)}: your ((questions))`} id="faq-title" />
            <Faqs items={s.faqs} />
            {next && (
              <p style={{ marginTop: "2.5rem" }}>
                <span className="margin-note" style={{ display: "inline-block", marginRight: "0.6rem" }}>
                  Next notebook:
                </span>
                <Link className="text-link" href={`/whats-included/${next.slug}`}>
                  {next.name} →
                </Link>
              </p>
            )}
          </div>
        </section>
      </div>

      <ClosingCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <FaqSchema items={s.faqs} />
    </PageShell>
  );
}
