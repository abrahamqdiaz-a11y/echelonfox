import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, PageHero, SectionHead, ServiceCards, TrailSteps } from "@/components/site/sections";
import { PencilArrow } from "@/components/site/art";
import { BOOK_CALL, PRICE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "What’s included: 12 marketing services, one fee",
  "Growth strategy, lead generation, email, CRM, copy, creative, LinkedIn, websites, paid ads, SEO and AI search. All twelve, one flat monthly fee.",
  "/whats-included",
);

const how = [
  { title: "One monthly plan", body: "At the start of each month we agree the three to five things that matter most. That list drives the team’s time." },
  { title: "Effort follows need", body: "Launching a new service? Copy and ads get the lion’s share. Quiet season? We tidy the CRM and fix the website." },
  { title: "One place to ask", body: "Questions, ideas and ‘could you just…’ requests all go to the same shared board. Nothing gets lost in a DM." },
];

export default function WhatsIncluded() {
  return (
    <PageShell>
      <PageHero
        title="Everything in ((the backpack))"
        intro={`Twelve services a growing business needs, done by one small team for ${PRICE.label} ${PRICE.period}. No menu of add-ons. No surprise invoices.`}
        eyebrow="What’s included"
        trail={[["What’s included"]]}
        aside="Pick a notebook. Any notebook."
      >
        <div className="btn-row">
          <Link className="btn" href={BOOK_CALL.href}>
            {BOOK_CALL.label}
          </Link>
          <Link className="btn btn--ghost" href="/pricing">
            See pricing
          </Link>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="The twelve" title="Open a ((notebook))" id="all-title" />
          <ServiceCards />
        </div>
      </section>

      <Aside align="left">No, we don’t do all twelve at full speed at once. Nobody should.</Aside>

      <section className="section section--paper" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How the flat fee works" title="One team, ((shifting gears))" id="how-title" />
          <div className="grid-3">
            {how.map((h, i) => (
              <div key={h.title} className="card card--pastel" data-pastel={["peach", "mint", "sky"][i]}>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </div>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: "2.5rem" }}>
            <Link className="btn btn--navy" href="/pricing">
              How pricing works
            </Link>
            <PencilArrow label="it’s one number" flip />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From hello to ((rhythm))" id="steps-title" />
          <TrailSteps />
        </div>
      </section>

      <ClosingCta />
    </PageShell>
  );
}
