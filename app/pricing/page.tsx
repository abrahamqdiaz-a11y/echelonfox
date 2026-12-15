import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, FaqSchema, Faqs, PageHero, PricingTicket, SectionHead } from "@/components/site/sections";
import { PencilArrow } from "@/components/site/art";
import type { Faq } from "@/lib/content-types";
import { PRICE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Pricing: one flat monthly fee",
  "EchelonFox starts at $3,200 a month, month to month. All 12 marketing services included. Software and ad spend are paid separately, straight to the provider.",
  "/pricing",
);

const extras = [
  { title: "Software", body: "Your email platform, CRM, hosting, design tools and so on. You hold the accounts, so you keep everything if we ever part ways." },
  { title: "Ad spend", body: "Paid straight to Google, Reddit or OpenAI from your card. We never mark it up or take a cut." },
  { title: "Big one-off builds", body: "A full custom web app or a location photo shoot sits outside the plan. We’ll quote it separately, and only if you ask." },
];

const compare = [
  ["Hiring in-house", "Salary, benefits, recruiting time and tools, for one person who can’t be expert at everything.", "Months to hire and ramp up"],
  ["A string of freelancers", "Each one is good at their bit. You become the project manager holding it together.", "Quick to start, slow to join up"],
  ["A traditional agency", "Often priced per channel, with retainers that grow as the scope does.", "Usually a longer contract"],
  ["EchelonFox", `${PRICE.from} ${PRICE.label} ${PRICE.period} for all twelve services, one plan and one point of contact.`, "Start this month, stop any month"],
];

const faqs: Faq[] = [
  {
    q: "Why one flat fee instead of hourly billing?",
    a: "Hourly billing makes people nervous to ask questions. A flat fee means you can send the ‘quick thought’ email without doing maths first, and we can focus on outcomes rather than timesheets.",
  },
  {
    q: "How do you decide what gets done each month?",
    a: "Together. On the monthly planning call we look at what’s working, what’s stuck and what’s coming up, then agree a short list of priorities. You can change your mind mid-month and we’ll reshuffle.",
  },
  {
    q: "How do I cancel?",
    a: "Tell us before your next month starts. We finish the month’s work, hand over anything in progress and make sure every login and file is in your name.",
  },
  {
    q: "Is there a setup fee?",
    a: "No. The first month includes getting set up: kick-off, access, audit and the plan.",
  },
  {
    q: "Do nonprofits pay the same?",
    a: "The plan is the same. Have a look at our nonprofit page for how we usually shape the work around donor and volunteer goals.",
  },
];

export default function Pricing() {
  return (
    <PageShell>
      <PageHero
        title="One price. ((No small print))."
        intro={`${PRICE.from} ${PRICE.label} ${PRICE.period}, month to month. Every service included. Software and ad spend are extra, paid by you directly.`}
        eyebrow="Pricing"
        trail={[["Pricing"]]}
        aside="Yes, the actual number is on the actual page."
      />

      <section className="section section--sand" aria-labelledby="price-title" style={{ ["--ticket-bg" as string]: "var(--cream-deep)" }}>
        <div className="container">
          <PricingTicket />
        </div>
      </section>

      <Aside align="left">The things you pay for separately, and why.</Aside>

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

      <section className="section section--paper" aria-labelledby="compare-title">
        <div className="container">
          <SectionHead eyebrow="Compared with" title="The other ((paths))" intro="Every route works for someone. Here’s how they tend to stack up." id="compare-title" />
          <div className="table-scroll">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">Option</th>
                  <th scope="col">What you get</th>
                  <th scope="col">Speed and commitment</th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([name, what, speed]) => (
                  <tr key={name} className={name === "EchelonFox" ? "us" : undefined}>
                    <th scope="row">{name}</th>
                    <td>{what}</td>
                    <td>{speed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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

      <section className="section" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="FAQs" title="Money ((questions))" id="faq-title" />
          <Faqs items={faqs} />
        </div>
        <FaqSchema items={faqs} />
      </section>

      <ClosingCta />
    </PageShell>
  );
}
