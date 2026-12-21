import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, FaqSchema, Faqs, PageHero, SectionHead } from "@/components/site/sections";
import { EveryPass, FoxyNote, PassCards, PassTerms, ServiceSchema } from "@/components/site/offer";
import { Cross, Tick } from "@/components/site/art";
import { AUDIT, addOns, offerServices, passes, pricingFaqs } from "@/lib/offer";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Trail Pass pricing: Starter $300, Plus $500, Pro $1,000 a month",
  "Three Trail Passes and two add-ons. $500 setup, half to start and half at go-live. Your monthly fee starts when it’s live. Cancel any month with one email.",
  "/pricing",
);

export default function Pricing() {
  const core = offerServices.filter((s) => !s.addOn);
  return (
    <PageShell>
      <PageHero
        title="Simple monthly ((plans))"
        intro="Three plans, two add-ons and no long contract. Each plan is a Trail Pass, and your monthly fee starts when it’s live, not before."
        eyebrow="Pricing"
        trail={[["Pricing"]]}
        aside="Yes, the actual numbers are on the actual page."
      />

      <section className="section section--paper" id="passes" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="The plans" title="Three ((plans))" id="plans-title" center />
          <PassCards withTerms={false} />
        </div>
      </section>

      <Aside align="left">Here’s every service, plan by plan.</Aside>

      <section className="section" aria-labelledby="compare-title">
        <div className="container">
          <SectionHead eyebrow="In detail" title="What each plan ((includes))" id="compare-title" />
          <div className="table-scroll">
            <table className="compare pass-compare">
              <caption className="sr-only">Which services each plan includes</caption>
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  {passes.map((p) => (
                    <th scope="col" key={p.id} id={p.id}>
                      {p.name}
                      <br />
                      <small>{p.priceLabel}/month</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {core.map((s) => (
                  <tr key={s.slug}>
                    <th scope="row">
                      <Link href={`/services/${s.slug}`}>{s.title}</Link>
                    </th>
                    {passes.map((p) => (
                      <td key={p.id}>
                        {s.passes.includes(p.id) ? (
                          <>
                            <Tick className="pass-compare__yes" />
                            <span className="sr-only">Included</span>
                          </>
                        ) : (
                          <>
                            <Cross className="pass-compare__no" />
                            <span className="sr-only">Not included</span>
                          </>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row">Phone answering</th>
                  {passes.map((p) => (
                    <td key={p.id}>
                      {p.id === "starter" ? (
                        <>
                          <Cross className="pass-compare__no" />
                          <span className="sr-only">Not included</span>
                        </>
                      ) : (
                        <>
                          <Tick className="pass-compare__yes" />
                          <span className="sr-only">Included</span>
                        </>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Monday Field Report, support from Abe, regular improvements</th>
                  {passes.map((p) => (
                    <td key={p.id}>
                      <Tick className="pass-compare__yes" />
                      <span className="sr-only">Included</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ marginTop: "1rem" }}>
            Answer day and night includes website chat in every plan. Phone answering starts with Plus.
          </p>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="addons-title">
        <div className="container">
          <SectionHead eyebrow="Add-ons" title="Add to ((any)) plan" id="addons-title" />
          <div className="grid-2">
            {addOns.map((a) => {
              const s = offerServices.find((x) => x.slug === a.slug)!;
              return (
                <div key={a.slug} className="card card--pastel" data-pastel={s.pastel}>
                  <h3>
                    {s.title} <span className="addon-price">{a.priceLabel}/month</span>
                  </h3>
                  <p>{s.description}</p>
                  <FoxyNote>{s.note}</FoxyNote>
                  <Link className="text-link" href={`/services/${s.slug}`}>
                    How {s.title.toLowerCase()} works
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="terms-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="The terms" title="The ((small print)), in big print" id="terms-title" />
          <PassTerms />
          <h3 style={{ marginTop: "2.4rem" }}>In every plan</h3>
          <EveryPass />
          <div className="btn-row" style={{ marginTop: "2rem" }}>
            <Link className="btn" href={AUDIT.href}>
              {AUDIT.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="FAQ" title="Money ((questions))" id="faq-title" />
          <Faqs items={pricingFaqs} />
          <p style={{ marginTop: "2rem" }}>
            Need something bigger than a Trail Pass? We take on a few{" "}
            <Link className="text-link" href="/custom">
              custom growth clients
            </Link>
            .
          </p>
        </div>
        <FaqSchema items={pricingFaqs} />
      </section>

      <ClosingCta />
      <ServiceSchema />
    </PageShell>
  );
}
