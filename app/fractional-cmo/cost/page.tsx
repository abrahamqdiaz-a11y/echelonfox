import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import GuideNav from "@/components/site/GuideNav";
import { Aside, ClosingCta, PageHero, SectionHead } from "@/components/site/sections";
import { PRICE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "What does a fractional CMO cost?",
  "How fractional CMOs charge, what pushes the price up or down, the hidden costs of doing the work, and how to compare it with an all-in team.",
  "/fractional-cmo/cost",
);

const models = [
  { title: "Monthly retainer", body: "A set fee for a set number of days or hours each month. The most common model, and the easiest to budget." },
  { title: "Day rate", body: "Pay per day used. Flexible, but harder to plan, and you may hesitate to ask for help when you need it." },
  { title: "Project fee", body: "A fixed price for a defined piece of work, such as a strategy and plan. Good for a start, but it ends when the document does." },
  { title: "Retainer plus results", body: "A lower base with a bonus tied to agreed numbers. Aligns incentives if, and only if, the numbers are fair and measurable." },
];

const drivers = [
  "How many days a month you need them",
  "Seniority and sector experience",
  "Whether they manage a team or are the team",
  "How complex your market and sales cycle are",
  "Whether budgets for tools, ads and freelancers are included (usually not)",
];

export default function CmoCost() {
  return (
    <PageShell>
      <PageHero
        title="What a fractional CMO ((costs))"
        intro="How the pricing usually works, what moves the number, and the costs people forget until the second month."
        eyebrow="Guide"
        trail={[["Resources", "/resources"], ["Fractional CMO guide", "/fractional-cmo"], ["Cost"]]}
        aside="Spoiler: the fee is rarely the whole bill."
      >
        <GuideNav current="/fractional-cmo/cost" />
      </PageHero>

      <section className="section" aria-labelledby="models-title">
        <div className="container">
          <SectionHead eyebrow="Pricing models" title="Four ways they ((charge))" id="models-title" />
          <div className="grid-2">
            {models.map((m, i) => (
              <div key={m.title} className="card card--pastel" data-pastel={["peach", "mint", "sky", "lilac"][i]}>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="drivers-title">
        <div className="container split">
          <div>
            <p className="eyebrow">What moves the number</p>
            <h2 className="h2" id="drivers-title">
              Price drivers
            </h2>
            <p className="lead muted">Rates vary a lot between people and markets, so treat any figure you see online as a rough guide and ask for written quotes.</p>
          </div>
          <ul className="signs">
            {drivers.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <Aside align="left">The fee buys the thinking. Somebody still has to do the doing.</Aside>

      <section className="section" aria-labelledby="hidden-title">
        <div className="container container--narrow prose">
          <h2 id="hidden-title">The costs people forget</h2>
          <p>
            Most fractional CMOs plan and lead. The plan then needs people: a copywriter, a designer, someone to run ads,
            someone to keep the website alive, someone to send the emails. If you don’t have them, you’ll hire freelancers
            or an agency, and their fees sit on top of the CMO’s.
          </p>
          <p>When you compare options, add up the whole picture for a typical month:</p>
          <ul>
            <li>The strategist’s fee</li>
            <li>Everyone who does the work, in-house or outside</li>
            <li>Your own time coordinating them</li>
            <li>Software and ad spend (the same whichever route you pick)</li>
          </ul>
          <h2>How our price compares</h2>
          <p>
            EchelonFox’s custom growth work starts at {PRICE.label} {PRICE.period}, month to month. That covers the strategic lead and the team doing
            the work across all twelve services. Software and ad spend are extra, paid by you directly. It isn’t the
            cheapest way to get a strategy document. It’s designed to be a sensible way to get strategy and execution
            from one place. Full details are on the <Link href="/custom">custom growth work page</Link>.
          </p>
        </div>
      </section>
      <ClosingCta variant="custom" note="We’ll happily walk through the sums for your business, even if the answer isn’t us." />
    </PageShell>
  );
}
