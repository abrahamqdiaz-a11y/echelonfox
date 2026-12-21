import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import {
  Aside,
  ClosingCta,
  FlatFee,
  PageHero,
  PricingTicket,
  SectionHead,
  ServiceCards,
  TrailSteps,
} from "@/components/site/sections";
import { PencilArrow } from "@/components/site/art";
import { BOOK_CALL, PRICE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Custom growth work: a small marketing team, one monthly fee",
  "For businesses that need more than the website-leads service: twelve marketing services from strategy to SEO, starting at $3,200 a month, month to month.",
  "/custom",
);

const how = [
  { title: "One monthly plan", body: "At the start of each month we agree the three to five things that matter most. That list drives the team’s time." },
  { title: "Effort follows need", body: "Launching a new service? Copy and ads get most of the time. Quiet season? We fix the website and tidy your contact lists." },
  { title: "One place to ask", body: "Questions, ideas and ‘could you just…’ requests all go to the same shared board. Nothing gets lost in a DM." },
];

const extras = [
  { title: "Software", body: "Your email platform, hosting, design tools and so on. You hold the accounts, so you keep everything if we ever part ways." },
  { title: "Ad spend", body: "Paid straight to Google, Reddit or OpenAI from your card. We never mark it up or take a cut." },
  { title: "Big one-off builds", body: "A full custom web app or a location photo shoot sits outside the plan. We’ll quote it separately, and only if you ask." },
];

export default function Custom() {
  return (
    <PageShell>
      <PageHero
        title="Custom ((growth)) work"
        intro="Need more than the website-leads service? We also take on a few custom growth clients."
        eyebrow="Custom growth work"
        trail={[["Custom growth work"]]}
        aside="Twelve tools in the box. We pick the right one for the job."
      >
        <div className="btn-row">
          <Link className="btn" href={BOOK_CALL.href}>
            {BOOK_CALL.label}
          </Link>
          <Link className="btn btn--ghost" href="#custom-pricing">
            See the price
          </Link>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <SectionHead
            eyebrow="The twelve"
            title="What we ((build with))"
            intro={`Twelve services a growing business needs, done by one small team ${PRICE.phrase}. We find what’s really holding you back first, then pull from these.`}
            id="services-title"
          />
          <ServiceCards />
          <FlatFee />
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
        </div>
      </section>

      <section
        className="section section--sand"
        id="custom-pricing"
        aria-labelledby="price-title"
        style={{ ["--ticket-bg" as string]: "var(--cream-deep)" }}
      >
        <div className="container">
          <SectionHead eyebrow="Pricing" title="One pass for ((the whole trail))" center />
          <PricingTicket />
        </div>
      </section>

      <section className="section" aria-labelledby="extras-title">
        <div className="container">
          <SectionHead eyebrow="What’s extra" title="Paid by you, ((owned by you))" id="extras-title" />
          <div className="grid-3">
            {extras.map((e, i) => (
              <div key={e.title} className="card card--pastel" data-pastel={["butter", "rose", "sky"][i]}>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--orange" aria-labelledby="try-title">
        <div className="container split split--even" style={{ alignItems: "center" }}>
          <div>
            <p className="eyebrow" style={{ color: "var(--navy)" }}>Not ready for the full plan?</p>
            <h2 className="h2" id="try-title">
              Try us for one task.
            </h2>
          </div>
          <div>
            <p className="lead">
              Pick one job. We agree a fixed price up front. If you’re not happy with what we hand over, you get your
              money back.
            </p>
            <div className="btn-row">
              <Link className="btn btn--cream" href="/try-one-task">
                How the trial works
              </Link>
              <PencilArrow label="low risk" flip />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <SectionHead
            eyebrow="After you say yes"
            title="What happens ((next))"
            intro="Four stops on the trail, from hello to a steady monthly rhythm."
            id="steps-title"
          />
          <TrailSteps />
        </div>
      </section>

      <ClosingCta variant="custom" />
    </PageShell>
  );
}
