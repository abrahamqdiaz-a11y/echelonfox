import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import FitChecklist from "@/components/site/FitChecklist";
import NewsletterSignup from "@/components/site/NewsletterSignup";
import Quotes from "@/components/site/Quotes";
import {
  Aside,
  BeforeAfter,
  ClosingCta,
  FaqSchema,
  Faqs,
  FlatFee,
  NoteFromAbe,
  PricingTicket,
  SectionHead,
  ServiceCards,
  TrailSteps,
} from "@/components/site/sections";
import { BrushTail, Circled, FoxSitting, PencilArrow, Stars, Underlined } from "@/components/site/art";
import { homeFaqs } from "@/lib/faqs";
import { BOOK_CALL, SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "A small marketing team for one flat monthly fee",
  SITE.description,
  "",
);

export default function Home() {
  return (
    <PageShell>
      {/* Static definition so Netlify keeps detecting the contact form. */}
      <form name="contact" data-netlify="true" netlify-honeypot="bot-field" method="POST" hidden>
        <input type="hidden" name="form-name" value="contact" />
        <input name="bot-field" type="text" />
        <input name="name" type="text" />
        <input name="email" type="email" />
        <input name="company" type="text" />
        <input name="website" type="text" />
        <textarea name="message" />
        <input name="consent" type="checkbox" />
      </form>

      {/* 1. Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <Stars className="hero__stars" />
        <BrushTail className="hero__brush" />
        <div className="container">
          <div className="hero__inner">
            <p className="eyebrow eyebrow--light">Field notes from a fox</p>
            <h1 className="h1" id="hero-title">
              Your whole <Circled>marketing</Circled> team, for one <Circled>flat</Circled> fee.
            </h1>
            <p className="lead">
              Strategy, leads, email, words, ads, search and your website, handled by a small crew who care how it
              turns out. Month to month. No mystery invoices.
            </p>
            <div className="btn-row">
              <a className="btn" href="#fit">
                Are we a fit?
              </a>
              <PencilArrow label="start here!" flip />
              <Link className="btn btn--ghost" href={BOOK_CALL.href}>
                {BOOK_CALL.label}
              </Link>
            </div>
          </div>
        </div>
        <FoxSitting className="hero__fox" />
      </section>

      {/* 2. Note from Abe */}
      <NoteFromAbe />

      <Aside>Twelve things a growing business needs. Turn the pages.</Aside>

      {/* 3. Services */}
      <section className="section" aria-labelledby="services-title" style={{ paddingTop: "3rem" }}>
        <div className="container">
          <SectionHead
            eyebrow="What’s included"
            title="Twelve notebooks, ((one)) team"
            intro="Every service below comes with the plan. Each month we pick what matters most and get on with it."
            id="services-title"
          />
          <ServiceCards />
          <FlatFee />
        </div>
      </section>

      <Aside align="left">Be honest. Nobody’s marking this.</Aside>

      {/* 4. Fit checklist */}
      <section className="section section--paper" id="fit" aria-labelledby="fit-title">
        <div className="container">
          <SectionHead
            eyebrow="Are we a fit?"
            title="Tick what ((sounds like you))"
            intro="Each tick moves the fox a little further along the trail. No email address required."
            id="fit-title"
          />
          <FitChecklist />
        </div>
      </section>

      {/* 5. Before and after */}
      <section className="section" aria-labelledby="ba-title">
        <div className="container">
          <SectionHead
            eyebrow="Before and after"
            title="From sticky notes to ((a map))"
            intro="What usually changes in the first few months. Not magic, just a team that shows up every week."
            id="ba-title"
            center
          />
          <BeforeAfter />
        </div>
      </section>

      {/* 6. Client quotes and results: hidden until real ones exist */}
      <Quotes />

      <Aside align="right">The price is on the ticket. We like it that way.</Aside>

      {/* 7. Pricing */}
      <section className="section section--sand" aria-labelledby="price-title" style={{ ["--ticket-bg" as string]: "var(--cream-deep)" }}>
        <div className="container">
          <SectionHead eyebrow="Pricing" title="One pass for ((the whole trail))" center />
          <PricingTicket />
        </div>
      </section>

      {/* 8. Four steps */}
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

      <Aside>Questions people ask us around the fire.</Aside>

      {/* 9. FAQs */}
      <section className="section section--paper" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="FAQs" title="Good ((questions))" id="faq-title" />
          <Faqs items={homeFaqs} />
          <p style={{ marginTop: "2rem" }}>
            Still curious? Read the <Link className="text-link" href="/pricing">pricing details</Link> or{" "}
            <Underlined>just ask Abe</Underlined>.
          </p>
        </div>
        <FaqSchema items={homeFaqs} />
      </section>

      {/* 10. Closing call to action */}
      <ClosingCta />

      {/* 11. Newsletter */}
      <NewsletterSignup />
      {/* 12. Footer comes from PageShell */}
    </PageShell>
  );
}
