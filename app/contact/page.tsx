import PageShell from "@/components/site/PageShell";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/site/sections";
import { PencilArrow } from "@/components/site/art";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Book a call with EchelonFox",
  "Book a free 20-minute call with EchelonFox founder Abe Quinn, or send a note about your business. We reply within one business day.",
  "/contact",
);

export default function Contact() {
  return (
    <PageShell>
      <PageHero
        title="Pull up ((a log))"
        intro="Book a 20-minute call with our founder, Abe Quinn, or send a note and we’ll reply within one business day. No slides, no hard sell."
        eyebrow="Book a call"
        trail={[["Contact"]]}
      >
        <div className="btn-row">
          <a className="btn" href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer">
            Pick a time in the calendar
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <PencilArrow label="quickest way" flip />
        </div>
      </PageHero>
      <section className="section">
        <div className="container split">
          <div className="sticky">
            <p className="eyebrow">What happens next</p>
            <h2 className="h2">Three easy steps</h2>
            <ol className="included" data-pastel="mint" style={{ gridTemplateColumns: "1fr" }}>
              <li>
                <h3>A person reads your note</h3>
                <p>A real one, on our team. Within one business day.</p>
              </li>
              <li>
                <h3>A short call</h3>
                <p>We ask about your business, goals and what’s been tried. You ask us anything.</p>
              </li>
              <li>
                <h3>An honest answer</h3>
                <p>Whether we’re a fit, what we’d do first, or who might suit you better.</p>
              </li>
            </ol>
            <p style={{ marginTop: "1.5rem" }}>
              Or email{" "}
              <a className="text-link" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </p>
          </div>
          <div className="form-card">
            <h2 className="h3">Send a note</h2>
            <p className="small muted">Fields marked required must be filled in.</p>
            <ContactForm visibleLabels submitLabel="Send it over" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
