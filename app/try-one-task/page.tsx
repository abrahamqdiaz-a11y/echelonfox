import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, FaqSchema, Faqs, PageHero, SectionHead } from "@/components/site/sections";
import { FlagIcon, MapPin, PencilArrow } from "@/components/site/art";
import type { Faq } from "@/lib/content-types";
import { BOOK_CALL } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Try us for one task, money back if not happy",
  "Not ready for a monthly plan? Give EchelonFox one marketing task at a fixed price agreed up front. If you’re not happy with the result, we refund you.",
  "/try-one-task",
);

const ideas = [
  "A landing page for one service",
  "A five-email welcome sequence",
  "A clean-up of one Google Ads account",
  "A homepage headline and opening rewrite",
  "A LinkedIn profile and posting plan for the founder",
  "A CRM pipeline set up with sensible stages",
  "An AI search check with a written fix list",
  "A one-page growth plan for the next quarter",
];

const how = [
  { title: "Pick a task", body: "Tell us the one job you’d like done. We’ll help shape it so it’s small enough to finish and big enough to judge us by." },
  { title: "Agree the price", body: "We send a short scope with a fixed price and a delivery date before any work starts. No hourly meter." },
  { title: "We do the work", body: "You get a check-in partway through and a proper handover at the end, with everything in your name." },
  { title: "You decide", body: "Happy? Brilliant. Not happy? Tell us, and we refund what you paid." },
];

const faqs: Faq[] = [
  { q: "What does a single task cost?", a: "It depends on the task, so we quote each one individually before we start. You’ll see the fixed price in writing and can say no at no cost." },
  { q: "How does the money-back promise work?", a: "If you’re not happy with what we deliver, tell us when we hand it over and we’ll refund the fee. We’d love to hear why, but you don’t have to argue your case." },
  { q: "Do I have to sign up for the monthly plan afterwards?", a: "No. Some people do, some come back later, some just keep the work. All fine." },
  { q: "Does the task fee count towards the plan?", a: "Ask us when you book. We’ll tell you plainly how it works for your task before you commit." },
];

export default function TryOneTask() {
  return (
    <PageShell>
      <PageHero
        title="Try us for ((one task))"
        intro="Not ready for a monthly plan? Fair enough. Give us one job, agree a fixed price up front, and judge us on the result. If you’re not happy, you get your money back."
        eyebrow="Trial run"
        trail={[["Pricing", "/pricing"], ["Try one task"]]}
        pastel="butter"
        art={<FlagIcon />}
        aside="Think of it as a short walk before the long hike."
      >
        <div className="btn-row">
          <Link className="btn" href={BOOK_CALL.href}>
            Suggest a task
          </Link>
          <PencilArrow label="takes 2 minutes" flip />
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Four steps, ((no catch))" id="how-title" />
          <ol className="trail-steps">
            {how.map((s, i) => (
              <li key={s.title}>
                <div className="pin">
                  <MapPin fill={["#e8692c", "#fbeaae", "#cdebdc", "#cfe2f4"][i]} />
                  <span>{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p className="muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Aside align="left">Stuck for ideas? These make good first tasks.</Aside>

      <section className="section section--paper" aria-labelledby="ideas-title">
        <div className="container">
          <SectionHead eyebrow="Ideas" title="Good ((first jobs))" id="ideas-title" />
          <ul className="signs" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 18rem), 1fr))" }}>
            {ideas.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="FAQs" title="The ((small print)), in big print" id="faq-title" />
          <Faqs items={faqs} />
        </div>
        <FaqSchema items={faqs} />
      </section>
      <ClosingCta variant="custom" note="Tell us the task. We’ll come back with a scope and a fixed price." />
    </PageShell>
  );
}
