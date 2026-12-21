import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, FaqSchema, Faqs, PageHero, SectionHead } from "@/components/site/sections";
import { PlanCards, PlanTerms, ServiceSchema } from "@/components/site/offer";
import { Tick } from "@/components/site/art";
import { AUDIT, addOn, plans, pricingFaqs } from "@/lib/offer";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Pricing: Capture $300, Convert $500, Grow $1,000 a month",
  "Three plans for catching and booking the customers on your website. $500 one-time setup, 3-month minimum, then month to month. Full feature list for each plan.",
  "/pricing",
);

export default function Pricing() {
  return (
    <PageShell>
      <PageHero
        title="Three plans. ((Real)) prices."
        intro="Pick the plan that fits today and move up when you’re ready. Every plan works on the website you already have."
        eyebrow="Pricing"
        trail={[["Pricing"]]}
        aside="Yes, the actual numbers are on the actual page."
      />

      <section className="section section--paper" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="The plans" title="Pick ((your)) plan" id="plans-title" center />
          <PlanCards />
        </div>
      </section>

      <Aside align="left">Here’s everything in each plan, line by line.</Aside>

      <section className="section" aria-labelledby="detail-title">
        <div className="container">
          <SectionHead eyebrow="In detail" title="What each plan ((includes))" id="detail-title" />
          <div className="plan-detail-list">
            {plans.map((p, n) => {
              const all = plans.slice(0, n + 1);
              return (
                <article key={p.id} id={p.id} className="card card--pastel plan-detail" data-pastel={p.pastel}>
                  <div className="plan-detail__head">
                    <h3>{p.name}</h3>
                    <p className="plan-detail__price">
                      {p.priceLabel}
                      <small>/month</small>
                    </p>
                  </div>
                  <p>{p.line}</p>
                  {all.map((q) => (
                    <div key={q.id}>
                      {q.id !== p.id && <p className="label">From {q.name}</p>}
                      {q.id === p.id && n > 0 && <p className="label">Added in {p.name}</p>}
                      <ul className="included-plan__list clean-list">
                        {q.adds.map((a) => (
                          <li key={a.title}>
                            <Tick />
                            <span>
                              <strong>{a.title}.</strong> {a.body}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <p style={{ marginTop: "1.2rem" }}>
                    <Link className="text-link" href={AUDIT.href}>
                      {AUDIT.label}
                      <span className="sr-only"> (for the {p.name} plan)</span>
                    </Link>
                  </p>
                </article>
              );
            })}
            <article id="hiring-capture" className="card plan-detail">
              <div className="plan-detail__head">
                <h3>
                  <span className="pill">Add-on</span> {addOn.name}
                </h3>
                <p className="plan-detail__price">
                  {addOn.priceLabel}
                  <small>/month</small>
                </p>
              </div>
              <p>{addOn.body} Works with any plan.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="terms-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="The terms" title="The ((small print)), in big print" id="terms-title" />
          <PlanTerms />
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="FAQ" title="Money ((questions))" id="faq-title" />
          <Faqs items={pricingFaqs} />
          <p style={{ marginTop: "2rem" }}>
            Need more than this? We also take on a few <Link className="text-link" href="/custom">custom growth clients</Link>.
          </p>
        </div>
        <FaqSchema items={pricingFaqs} />
      </section>

      <ClosingCta />
      <ServiceSchema />
    </PageShell>
  );
}
