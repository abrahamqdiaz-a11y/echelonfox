import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, FaqSchema, Faqs, PageHero, SectionHead } from "@/components/site/sections";
import { HeartIcon, Tick } from "@/components/site/art";
import type { Faq } from "@/lib/content-types";
import { BOOK_CALL } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Nonprofit marketing",
  "Marketing for nonprofits: donor email, campaigns, volunteer recruitment, a website that takes donations, and Google Ad Grants support where you qualify.",
  "/nonprofits",
);

const work = [
  { title: "Donor email that feels personal", body: "Welcome series for new supporters, thank-yous that arrive quickly, and appeals that tell a real story." },
  { title: "Campaigns with a clear ask", body: "Year-end appeals, giving days and events, planned backwards from the goal and the date." },
  { title: "Volunteers and members", body: "Simple sign-up journeys and follow-up so keen people don’t go cold." },
  { title: "A website that takes donations", body: "Clear impact pages, a short donation path and forms that work on a phone." },
  { title: "Google Ad Grants", body: "If your organisation qualifies for Google’s in-kind ad programme, we can help with the application and run the account to its rules." },
  { title: "Reports for your board", body: "Plain-English monthly updates on supporters, gifts and campaigns your trustees can follow." },
];

const faqs: Faq[] = [
  { q: "Do nonprofits get a different plan?", a: "It’s the same plan and the same flat fee, shaped around supporters instead of customers. We’re happy to talk honestly about whether it fits your budget." },
  { q: "Can you help with Google Ad Grants eligibility?", a: "We can walk you through Google’s requirements and help with the application, but Google decides who qualifies. Rules change, so we check the current terms together." },
  { q: "Do you work with our existing donor database?", a: "Yes. We’ll work inside the CRM or fundraising tool you already use where we can, and only suggest a change if it’s genuinely holding you back." },
  { q: "Can you write grant applications?", a: "Grant writing is a specialist job and isn’t part of the plan. We can help with the marketing materials that support a bid, like impact stories and case studies." },
];

export default function Nonprofits() {
  return (
    <PageShell>
      <PageHero
        title="Marketing for ((good causes))"
        intro="You’re doing important work with a small team and a careful budget. We help more people hear about it, care about it and support it."
        eyebrow="Nonprofit marketing"
        trail={[["Nonprofit marketing"]]}
        pastel="rose"
        art={<HeartIcon />}
        aside="Same fox, same care, different mission."
      >
        <div className="btn-row">
          <Link className="btn" href={BOOK_CALL.href}>
            {BOOK_CALL.label}
          </Link>
        </div>
      </PageHero>
      <section className="section" aria-labelledby="problem-title">
        <div className="container split">
          <div>
            <p className="eyebrow">The problem</p>
            <h2 className="h2" id="problem-title">
              Big mission, small comms team
            </h2>
            <p className="lead muted">
              Often one person handles the newsletter, social posts, website updates and the gala programme, on top of
              their actual job. Good stories go untold and supporters drift away quietly.
            </p>
          </div>
          <ul className="signs">
            {["Supporters give once and never hear from you again", "The website’s donate button is hard to find", "Campaigns get planned the week before", "Your board asks for numbers nobody has"].map((s) => (
              <li key={s}>
                <Tick />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Aside>Here’s where we usually start with nonprofits.</Aside>
      <section className="section section--pastel" data-pastel="rose" aria-labelledby="work-title">
        <div className="container">
          <SectionHead eyebrow="What’s included" title="Work that ((serves the mission))" id="work-title" />
          <ol className="included">
            {work.map((w) => (
              <li key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="FAQs" title="Nonprofit ((questions))" id="faq-title" />
          <Faqs items={faqs} />
        </div>
        <FaqSchema items={faqs} />
      </section>
      <ClosingCta variant="custom" note="Tell us about your cause and the next big date on your calendar." />
    </PageShell>
  );
}
