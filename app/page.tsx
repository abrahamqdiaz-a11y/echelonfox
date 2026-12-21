import Link from "next/link";
import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import FitChecklist from "@/components/site/FitChecklist";
import NewsletterSignup from "@/components/site/NewsletterSignup";
import { Aside, ClosingCta, FaqSchema, Faqs, NoteFromAbe, SectionHead } from "@/components/site/sections";
import {
  FieldReport,
  FoxyNote,
  HowSteps,
  Investigation,
  MeetTeam,
  PassCards,
  PassGives,
  ServiceSchema,
  ServiceStack,
  StartTimeline,
} from "@/components/site/offer";
import { BrushTail, Circled, FoxDetective, HandTitle, Stars } from "@/components/site/art";
import { AUDIT, offerFaqs } from "@/lib/offer";
import { SITE } from "@/lib/site";

const TITLE = "EchelonFox: Turn your website into your best salesperson";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: SITE.description,
  alternates: { canonical: SITE.url },
  openGraph: {
    title: TITLE,
    description: SITE.description,
    url: SITE.url,
    type: "website",
    locale: "en_GB",
    siteName: SITE.publicName,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `Foxy, the EchelonFox AI. ${SITE.headline}` }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: SITE.description, images: ["/opengraph-image"] },
};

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
              Stop losing the <Circled>customers</Circled> already on your website.
            </h1>
            <p className="lead">
              Get found, catch every lead, answer customers day and night and follow up until they book. Foxy works the
              night shift. Abe makes sure it pays off.
            </p>
            <div className="btn-row">
              <Link className="btn" href={AUDIT.href}>
                {AUDIT.label}
              </Link>
              <Link className="btn btn--ghost" href="/how-it-works#demo">
                See the demo
              </Link>
            </div>
            <p className="hero__small">Works on the website you already have.</p>
          </div>
        </div>
        <div className="hero__art">
          <FoxyNote className="hero__note">Foxes work nights.</FoxyNote>
          <FoxDetective className="hero__fox hero__fox--detective" title="Foxy, the EchelonFox AI assistant, with a magnifying glass" />
        </div>
      </section>

      {/* 2. One Trail Pass gives you */}
      <PassGives />

      {/* 3. The seven services */}
      <section className="section section--sand" id="services" aria-labelledby="services-title">
        <div className="container">
          <SectionHead
            eyebrow="Seven services"
            title="Everything your website ((should be doing))"
            intro="Pick a pass and add what you need. Every service works on the website you already have."
            id="services-title"
          />
          <ServiceStack />
        </div>
      </section>

      {/* 4. Meet the team */}
      <MeetTeam />

      {/* 5. How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Four steps. ((Every)) visitor." id="how-title" />
          <HowSteps />
        </div>
      </section>

      {/* 6. The Monday Field Report */}
      <section className="section section--sand" aria-labelledby="report-title">
        <div className="container split split--even report-split">
          <div>
            <p className="eyebrow">Every Monday</p>
            <h2 className="h2" id="report-title">
              <HandTitle text="The Monday ((Field Report))" />
            </h2>
            <p className="lead muted">
              Visitors, conversations, leads, bookings and reviews. Plain numbers you can read on your phone in a
              minute, every Monday morning.
            </p>
          </div>
          <FieldReport />
        </div>
      </section>

      {/* 7. Foxy's investigation */}
      <Investigation />

      <Aside align="right">The prices are right here. We like it that way.</Aside>

      {/* 8. Pricing */}
      <section className="section section--paper" id="pricing" aria-labelledby="price-title">
        <div className="container">
          <SectionHead
            eyebrow="Trail Passes"
            title="Pick ((your)) pass"
            intro={
              <>
                Pick the pass that fits today and change it any month. <Link className="text-link" href="/pricing">See every detail</Link>.
              </>
            }
            id="price-title"
            center
          />
          <PassCards />
        </div>
      </section>

      <Aside align="left">Be honest. Nobody’s marking this.</Aside>

      {/* 9. Are we a fit? */}
      <section className="section" id="fit" aria-labelledby="fit-title">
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

      {/* 10. Getting started */}
      <section className="section section--sand" aria-labelledby="start-title">
        <div className="container container--narrow">
          <SectionHead
            eyebrow="Getting started"
            title="From audit to ((live)) in about a week"
            intro="Here is what happens after you say yes."
            id="start-title"
          />
          <StartTimeline />
        </div>
      </section>

      {/* 11. Founder note */}
      <NoteFromAbe />

      {/* 12. FAQ */}
      <section className="section section--paper" id="faq" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="FAQ" title="Good ((questions))" id="faq-title" />
          <Faqs items={offerFaqs} />
          <p style={{ marginTop: "2rem" }}>
            More about money on the <Link className="text-link" href="/pricing">pricing page</Link>.
          </p>
        </div>
        <FaqSchema items={offerFaqs} />
      </section>

      {/* 13. Closing call to action */}
      <ClosingCta />

      {/* 14. Field Notes */}
      <NewsletterSignup />

      <ServiceSchema />
    </PageShell>
  );
}
