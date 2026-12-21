import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import FitChecklist from "@/components/site/FitChecklist";
import NewsletterSignup from "@/components/site/NewsletterSignup";
import { Aside, ClosingCta, FaqSchema, Faqs, NoteFromAbe, SectionHead } from "@/components/site/sections";
import {
  HowSteps,
  IncludedByPlan,
  Investigation,
  Leaks,
  MeetTeam,
  MondayReport,
  PlanCards,
  ServiceSchema,
  StartTimeline,
} from "@/components/site/offer";
import { BrushTail, Circled, FoxDetective, HandTitle, Stars } from "@/components/site/art";
import { AUDIT, offerFaqs } from "@/lib/offer";
import { SITE } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "EchelonFox: Turn website visitors into customers" },
  description: SITE.description,
  alternates: { canonical: SITE.url },
  openGraph: {
    title: "EchelonFox: Turn website visitors into customers",
    description: SITE.description,
    url: SITE.url,
    type: "website",
    locale: "en_GB",
    siteName: SITE.publicName,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `Foxy, the EchelonFox AI. ${SITE.headline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EchelonFox: Turn website visitors into customers",
    description: SITE.description,
    images: ["/opengraph-image"],
  },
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
              Our AI answers your website and missed calls, day and night, in English and Spanish. It catches every
              lead, follows up until they book, and we send you a report every Monday.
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
        <FoxDetective className="hero__fox hero__fox--detective" title="Foxy, the EchelonFox AI assistant, with a magnifying glass" />
      </section>

      {/* 2. Meet the team */}
      <MeetTeam />

      {/* 3. The problem */}
      <Leaks />

      {/* 4. How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead
            eyebrow="How it works"
            title="Four steps. ((Every)) visitor."
            intro="Foxy works the night shift. Abe checks the work."
            id="how-title"
          />
          <HowSteps />
        </div>
      </section>

      <Aside align="left">Pick the plan that fits. Move up any month.</Aside>

      {/* 5. What's included */}
      <section className="section section--sand" id="included" aria-labelledby="included-title" style={{ paddingTop: "3rem" }}>
        <div className="container">
          <SectionHead
            eyebrow="What’s included"
            title="Three plans. ((Each one)) adds more."
            intro="Every plan works on the website you already have."
            id="included-title"
          />
          <IncludedByPlan />
        </div>
      </section>

      {/* 6. Sample Monday report */}
      <section className="section" aria-labelledby="report-title">
        <div className="container split split--even report-split">
          <div>
            <p className="eyebrow">Every Monday</p>
            <h2 className="h2" id="report-title">
              <HandTitle text="A report you can read ((in a minute))" />
            </h2>
            <p className="lead muted">
              Visitors, chats, leads, bookings, saved calls and new reviews. Plain numbers, on your phone, every Monday
              morning.
            </p>
          </div>
          <MondayReport />
        </div>
      </section>

      {/* 7. Foxy's investigation */}
      <Investigation />

      <Aside align="right">The prices are right here. We like it that way.</Aside>

      {/* 8. Pricing */}
      <section className="section section--paper" id="pricing" aria-labelledby="price-title">
        <div className="container">
          <SectionHead
            eyebrow="Pricing"
            title="Simple plans. ((Real)) prices."
            intro={
              <>
                Pick the plan that fits today. <Link className="text-link" href="/pricing">See every detail</Link>.
              </>
            }
            id="price-title"
            center
          />
          <PlanCards />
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
      <ClosingCta note="Foxy checks your website like a customer would and shows you where people leave. Free, and no call required." />

      {/* 14. Field Notes */}
      <NewsletterSignup />

      <ServiceSchema />
    </PageShell>
  );
}
