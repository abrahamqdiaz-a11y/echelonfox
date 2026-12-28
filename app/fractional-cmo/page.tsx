import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import GuideNav from "@/components/site/GuideNav";
import { Aside, ClosingCta, FaqSchema, Faqs, PageHero, SectionHead } from "@/components/site/sections";
import { Cross, Tick } from "@/components/site/art";
import type { Faq } from "@/lib/content-types";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Fractional CMO guide for small businesses",
  "What a fractional CMO does, when part-time senior marketing help makes sense, what to look for, and how it compares with an agency or a full-time hire.",
  "/fractional-cmo",
);

const does = [
  { title: "Sets direction", body: "Decides who you’re selling to, what you’re saying and which channels deserve your money this year." },
  { title: "Builds the plan", body: "Turns direction into a quarter-by-quarter plan with budgets, owners and a few numbers worth watching." },
  { title: "Runs the team", body: "Briefs and manages whoever does the work: staff, freelancers or an agency. Keeps them pointed the same way." },
  { title: "Reports honestly", body: "Tells leadership what’s working, what isn’t and what should change, in language a board can follow." },
];

const signs = [
  "Marketing is happening, but nobody owns the overall plan",
  "You’re spending real money and can’t say what it returns",
  "Your team or agency is busy, but busy on what?",
  "You need senior thinking, not a full-time senior salary",
];
const notYet = [
  "You haven’t yet sold to enough customers to know who buys",
  "What you need is hands to do the work, not a strategy",
  "Nobody internally has time to act on recommendations",
];

const faqs: Faq[] = [
  { q: "What does ‘fractional’ mean?", a: "Part-time, ongoing and senior. A fractional CMO works with several businesses at once, giving each a slice of their week rather than a full-time seat." },
  { q: "How is that different from a consultant?", a: "A consultant typically advises and leaves. A fractional CMO stays, owns the plan and is accountable for the results alongside your team." },
  { q: "Do I still need people to do the work?", a: "Usually, yes. Most fractional CMOs lead rather than do. That’s the gap EchelonFox fills: our founder, Abe Quinn, leads the strategy and our team does the work, under one flat fee." },
  { q: "How long should I keep one?", a: "As long as they’re useful. Some businesses use one for a year to build the engine, then hire full-time. Others keep the arrangement for good." },
];

export default function FractionalCmoGuide() {
  return (
    <PageShell>
      <PageHero
        title="The fractional CMO ((field guide))"
        intro="A plain-English look at part-time senior marketing help: what it is, when it’s worth it and how to pick well."
        eyebrow="Guide"
        trail={[["Resources", "/resources"], ["Fractional CMO guide"]]}
        aside="Spotting one in the wild: look for a calendar with three companies in it."
      >
        <GuideNav current="/fractional-cmo" />
      </PageHero>

      <section className="section" aria-labelledby="what-title">
        <div className="container">
          <SectionHead
            eyebrow="What they do"
            title="A senior marketer, ((part-time))"
            intro="A fractional chief marketing officer gives you the judgement of a senior leader for a few days a month. The job usually looks like this:"
            id="what-title"
          />
          <ol className="included" data-pastel="peach">
            {does.map((d) => (
              <li key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="when-title">
        <div className="container grid-2">
          <div>
            <p className="eyebrow">When it makes sense</p>
            <h2 className="h3" id="when-title">
              Good signs
            </h2>
            <ul className="signs">
              {signs.map((s) => (
                <li key={s}>
                  <Tick />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">When to wait</p>
            <h2 className="h3">Probably not yet</h2>
            <ul className="signs">
              {notYet.map((s) => (
                <li key={s}>
                  <Cross />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Aside>Ask every candidate the same five questions. Compare the answers, not the CVs.</Aside>

      <section className="section" aria-labelledby="pick-title">
        <div className="container container--narrow prose">
          <h2 id="pick-title">How to choose one</h2>
          <ul>
            <li><strong>Ask what they’d do in month one.</strong> A good answer involves listening and looking at data before changing anything big.</li>
            <li><strong>Ask who does the work.</strong> If the answer is “your team”, check your team has the time.</li>
            <li><strong>Ask how they report.</strong> You want a short monthly view you can understand without a translator.</li>
            <li><strong>Ask about a business like yours.</strong> Not to hear a success story, but to hear how they think.</li>
            <li><strong>Ask how you’d end it.</strong> Good partners make leaving easy, which is usually why people stay.</li>
          </ul>
          <h2>Where EchelonFox fits</h2>
          <p>
            We sit between a fractional CMO and an agency. Our founder, Abe Quinn, leads the strategy like a fractional CMO would, and
            our team does the work across all twelve services. One plan, one fee, month to month. See{" "}
            <Link href="/fractional-cmo/cost">what that costs compared with the alternatives</Link>, or{" "}
            <Link href="/fractional-cmo/first-90-days">what the first 90 days look like</Link>.
          </p>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="FAQs" title="Fractional ((questions))" id="faq-title" />
          <Faqs items={faqs} />
        </div>
        <FaqSchema items={faqs} />
      </section>
      <ClosingCta variant="custom" />
    </PageShell>
  );
}
