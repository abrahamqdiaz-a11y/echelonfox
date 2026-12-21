import PageShell from "@/components/site/PageShell";
import GuideNav from "@/components/site/GuideNav";
import { Aside, ClosingCta, PageHero, SectionHead } from "@/components/site/sections";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "A fractional CMO’s first 90 days",
  "What a good first three months with a fractional CMO looks like: listening, a focused plan, early wins and a steady rhythm by day 90.",
  "/fractional-cmo/first-90-days",
);

const phases = [
  {
    when: "Days 1 to 30",
    title: "Listen and look",
    color: "peach",
    items: [
      "Interviews with leadership, sales and a handful of customers",
      "Access to analytics, ad accounts, CRM and email tools",
      "An honest audit of the website, messaging and spend",
      "One or two quick fixes that clearly can’t wait",
      "A short written summary: what we found and what we think it means",
    ],
  },
  {
    when: "Days 31 to 60",
    title: "Plan and start",
    color: "mint",
    items: [
      "A one-page plan: audience, message, channels and three numbers to watch",
      "Budgets agreed for the quarter, including ad spend",
      "The first campaign or fix shipped end to end",
      "Tracking set up so results can be measured, not guessed",
      "A weekly check-in that takes half an hour, not half a day",
    ],
  },
  {
    when: "Days 61 to 90",
    title: "Find the rhythm",
    color: "sky",
    items: [
      "First results reviewed: what to keep, change or stop",
      "A monthly planning cycle everyone understands",
      "Roles clear: who owns what, inside and outside the business",
      "A plain-English report leadership actually reads",
      "A plan for the next quarter, built on what the first one taught us",
    ],
  },
];

export default function First90() {
  return (
    <PageShell>
      <PageHero
        title="The first ((90 days))"
        intro="What a good start looks like with a fractional CMO, or with us. Less fireworks, more foundations, and something real shipped every month."
        eyebrow="Guide"
        trail={[["Resources", "/resources"], ["Fractional CMO guide", "/fractional-cmo"], ["First 90 days"]]}
        aside="Beware anyone who promises a rebrand in week two."
      >
        <GuideNav current="/fractional-cmo/first-90-days" />
      </PageHero>
      <section className="section" aria-labelledby="phases-title">
        <div className="container">
          <SectionHead eyebrow="Three stretches of trail" title="Month by ((month))" id="phases-title" />
          <div className="phases">
            {phases.map((p) => (
              <div key={p.title} className="phase" data-pastel={p.color}>
                <span className="hand">{p.when}</span>
                <h3>{p.title}</h3>
                <ul>
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Aside>By day 90 you should know what’s working. Not everything, but enough to steer.</Aside>
      <section className="section section--paper" aria-labelledby="red-title">
        <div className="container container--narrow prose">
          <h2 id="red-title">Red flags in the first three months</h2>
          <ul>
            <li>Big changes before anyone has looked at the data</li>
            <li>A long strategy deck and nothing shipped</li>
            <li>Reports full of activity with no link to leads or sales</li>
            <li>Nobody can tell you who is doing what next week</li>
          </ul>
          <p>If you spot two or more of these, it’s fair to ask some direct questions. A good partner will welcome them.</p>
        </div>
      </section>
      <ClosingCta variant="custom" />
    </PageShell>
  );
}
