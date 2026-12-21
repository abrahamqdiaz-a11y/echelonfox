import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { NewsletterForm } from "@/components/site/NewsletterSignup";
import { Aside, ClosingCta, PageHero, SectionHead } from "@/components/site/sections";
import { EnvelopeArt, Tick } from "@/components/site/art";
import { articles } from "@/lib/articles";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Field Notes, the EchelonFox newsletter",
  "Field Notes is a short, practical email from EchelonFox: ideas on leads, email, copywriting, sales and AI that you can use the same week.",
  "/newsletter",
);

const inside = [
  "One practical idea you can use the same week",
  "A before-and-after rewrite, now and then",
  "New articles from our resources, before anyone else",
  "Workshop dates when we have them",
  "Occasionally, a fox fact. You’ve been warned.",
];

export default function Newsletter() {
  return (
    <PageShell newsletter={false}>
      <PageHero
        title="Field Notes, ((by email))"
        intro="A short, friendly newsletter about getting more of the right customers. Written by people, read in about three minutes."
        eyebrow="Newsletter"
        trail={[["Newsletter"]]}
        aside="We only write when there’s something worth saying."
      />
      <section className="section" aria-labelledby="signup-title">
        <div className="container split split--even">
          <div>
            <EnvelopeArt className="envelope-art" />
            <h2 className="h2" id="signup-title" style={{ marginTop: "1rem" }}>
              What’s inside
            </h2>
            <ul className="signs">
              {inside.map((i) => (
                <li key={i}>
                  <Tick />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="newsletter on-dark" style={{ borderRadius: "var(--radius)", padding: "clamp(1.5rem, 4vw, 2.5rem)", border: "2.5px solid var(--navy)" }}>
            <h2 className="h3">Join the list</h2>
            <NewsletterForm cta="Subscribe" />
          </div>
        </div>
      </section>
      <Aside align="left">Not sure? Here’s the sort of thing we write about.</Aside>
      <section className="section section--paper" aria-labelledby="recent-title">
        <div className="container container--narrow">
          <SectionHead eyebrow="Recent writing" title="From the ((notebook))" id="recent-title" />
          <ul className="signs">
            {articles.slice(0, 4).map((a) => (
              <li key={a.slug}>
                <Link className="text-link" href={`/resources/${a.slug}`}>
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ClosingCta />
    </PageShell>
  );
}
