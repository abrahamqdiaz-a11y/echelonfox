import PageShell from "@/components/site/PageShell";
import JourneyDemo from "@/components/site/JourneyDemo";
import { Aside, ClosingCta, FaqSchema, Faqs, PageHero, SectionHead } from "@/components/site/sections";
import { HowSteps, FieldReport, ServiceSchema, StartTimeline } from "@/components/site/offer";
import { pageMetadata } from "@/lib/metadata";
import { offerFaqs } from "@/lib/offer";

export const metadata = pageMetadata(
  "How it works: from website visitor to booked customer",
  "Step through what your customers would see: the AI chat at 9:47 pm, the quote by text, the follow-ups, the missed-call text-back and your Monday Field Report.",
  "/how-it-works",
);

export default function HowItWorks() {
  return (
    <PageShell>
      <PageHero
        title="From visitor to ((booked))"
        intro="Foxy works the night shift: answering your site, catching leads and following up until people book. Our team sends you a Field Report every Monday. Here is the whole journey, step by step."
        eyebrow="How it works"
        trail={[["How it works"]]}
        aside="Grab a coffee. It takes about a minute."
      />

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <SectionHead eyebrow="The short version" title="Four ((steps))" id="steps-title" />
          <HowSteps link={false} />
        </div>
      </section>

      <section className="section section--sand" id="demo" aria-labelledby="demo-title">
        <div className="container">
          <SectionHead
            eyebrow="An illustrative example"
            title="Watch a lead ((get caught))"
            id="demo-title"
          />
          <p className="demo-label" role="note">
            <strong>Illustrative example:</strong> a scripted walkthrough of what your customers would see, not a live
            product demo. Example business and names.
          </p>
          <JourneyDemo />
        </div>
      </section>

      <Aside align="left">Every Monday, this lands in your inbox.</Aside>

      <section className="section" id="report" aria-labelledby="report-title">
        <div className="container split split--even report-split">
          <div>
            <p className="eyebrow">The Monday Field Report</p>
            <h2 className="h2" id="report-title">
              See what happened last week
            </h2>
            <p className="lead muted">
              How many people visited, chatted, left their details and booked. How many missed calls got a text back.
              How many new reviews came in.
            </p>
          </div>
          <FieldReport />
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="start-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="Getting started" title="From audit to ((live))" id="start-title" />
          <StartTimeline />
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="FAQ" title="Good ((questions))" id="faq-title" />
          <Faqs items={offerFaqs} />
        </div>
        <FaqSchema items={offerFaqs} />
      </section>

      <ClosingCta />
      <ServiceSchema />
    </PageShell>
  );
}
