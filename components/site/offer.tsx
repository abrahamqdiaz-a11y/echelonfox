import Link from "next/link";
import {
  AUDIT,
  FACEBOOK_URL,
  addOn,
  howSteps,
  leaks,
  plans,
  sampleReport,
  terms,
  timeline,
} from "@/lib/offer";
import { SITE } from "@/lib/site";
import Arrow from "./Arrow";
import { SectionHead } from "./sections";
import { FoxDetective, FoxHead, StepIcon, Tick } from "./art";

/**
 * Placeholder for content that still needs a fact from Abe. It shows on local
 * builds and Netlify deploy previews so it can be spotted, and renders nothing
 * on the production site (Netlify sets CONTEXT=production there).
 */
export function Tk({ children }: { children: React.ReactNode }) {
  if (process.env.CONTEXT === "production") return null;
  return <mark className="tk">{children}</mark>;
}

/** "Or message us AUDIT on Facebook". Shows a TK marker until FACEBOOK_URL is set. */
export function FacebookAudit() {
  if (!FACEBOOK_URL) return <Tk>[TK: Facebook page URL] Or message us AUDIT on Facebook</Tk>;
  return (
    <a className="text-link" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
      Or message us AUDIT on Facebook<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/* ---------- 2. My AI and I ---------- */
export function MeetTeam() {
  return (
    <section className="section" aria-labelledby="team-title">
      <div className="container">
        <SectionHead eyebrow="Meet the team" title="My AI ((and I))" id="team-title" center />
        <ul className="team clean-list">
          <li className="team__card card card--pastel" data-pastel="peach">
            <FoxDetective className="team__avatar team__avatar--fox" />
            <div>
              <h3>Foxy, the AI</h3>
              <p>
                Answers your site and missed calls around the clock, captures every lead and never forgets a
                follow-up.
              </p>
            </div>
          </li>
          <li className="team__card card card--pastel" data-pastel="sky">
            <span className="team__avatar team__initials" aria-hidden="true">
              AQ
            </span>
            <div>
              <h3>Abe, the human</h3>
              <p>
                Sets it up, writes your follow-ups, checks the conversations and is accountable for results.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. The problem ---------- */
export function Leaks() {
  return (
    <section className="section section--paper" aria-labelledby="leaks-title">
      <div className="container">
        <SectionHead eyebrow="The problem" title="Most visitors leave ((without a word))" id="leaks-title" />
        <ul className="grid-3 clean-list">
          {leaks.map((l) => (
            <li key={l.title} style={{ display: "flex" }}>
              <div className="card card--pastel" data-pastel={l.pastel} style={{ width: "100%" }}>
                <h3>{l.title}.</h3>
                <p>{l.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="stat-line">
          <Tk>[STAT TK: source needed]</Tk>
        </p>
      </div>
    </section>
  );
}

/* ---------- 4. How it works ---------- */
export function HowSteps({ link = true }: { link?: boolean }) {
  return (
    <>
      <ol className="how-steps clean-list">
        {howSteps.map((s, i) => (
          <li key={s.title} className="how-step">
            <StepIcon name={s.icon} className="how-step__icon" />
            <span className="hand">Step {i + 1}</span>
            <h3>{s.title}.</h3>
            <p className="muted">{s.body}</p>
          </li>
        ))}
      </ol>
      {link && (
        <p style={{ marginTop: "2rem" }}>
          <Link className="text-link" href="/how-it-works">
            See the full journey <Arrow />
          </Link>
        </p>
      )}
    </>
  );
}

/* ---------- 5. What's included, grouped by plan ---------- */
export function IncludedByPlan({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="included-plans">
      {plans.map((p) => (
        <div key={p.id} className="card card--pastel included-plan" data-pastel={p.pastel}>
          <H className="included-plan__name">{p.name}</H>
          {p.builds && <p className="included-plan__builds">Everything in {p.builds}, plus</p>}
          <ul className="included-plan__list clean-list">
            {p.adds.map((a) => (
              <li key={a.title}>
                <Tick />
                <span>
                  <strong>{a.title}.</strong> {a.body}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="card included-plan included-plan--addon">
        <span className="pill">Add-on</span>
        <H className="included-plan__name">{addOn.name}</H>
        <p>{addOn.body}</p>
      </div>
    </div>
  );
}

/* ---------- 6. Sample Monday report ---------- */
export function MondayReport() {
  return (
    <figure className="report" aria-labelledby="report-caption">
      <div className="report__head">
        <FoxHead className="report__fox" />
        <div>
          <p className="report__title">Monday report</p>
          <p className="report__sub">Last week, from Foxy</p>
        </div>
        <span className="report__label">Example report</span>
      </div>
      <dl className="report__grid">
        {sampleReport.map((m) => (
          <div key={m.label} className="report__metric">
            <dt>{m.label}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
      </dl>
      <figcaption id="report-caption" className="report__note">
        <span className="hand">Foxy says:</span> 6 missed calls caught this week. Nobody got away.
        <span className="sr-only"> These are example numbers.</span>
      </figcaption>
    </figure>
  );
}

/* ---------- 7. Foxy's investigation ---------- */
export function Investigation() {
  return (
    <section className="section section--navy on-dark" aria-labelledby="audit-title" id="investigation">
      <div className="container split split--even investigation">
        <div>
          <p className="eyebrow eyebrow--light">The free audit</p>
          <h2 className="h2" id="audit-title">
            Foxy’s investigation: find out where your customers go
          </h2>
          <p className="lead">
            We check your traffic, test your website like a customer would, and show you where people leave. Free, no
            logins needed, and no call required.
          </p>
          <div className="btn-row">
            <Link className="btn" href={AUDIT.href}>
              {AUDIT.label}
            </Link>
            <FacebookAudit />
          </div>
        </div>
        <CaseFile />
      </div>
    </section>
  );
}

export function CaseFile() {
  return (
    <article className="case-file" aria-label="Example case file">
      <span className="tape" aria-hidden="true" />
      <div className="case-file__top">
        <span className="pill">Example</span>
        <FoxDetective className="case-file__fox" />
      </div>
      <h3>Case #042: where the customers went</h3>
      <ul className="case-file__facts clean-list">
        <li>1,500 visitors last month.</li>
        <li>About 10 inquiries.</li>
        <li>
          <strong>3 leaks found:</strong>
          <ol>
            <li>No answer after 6 pm</li>
            <li>Missed calls with no text-back</li>
            <li>Quotes never followed up</li>
          </ol>
        </li>
      </ul>
    </article>
  );
}

/* ---------- 8. Pricing ---------- */
export function PlanCards({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <>
      <ul className="plans clean-list">
        {plans.map((p) => (
          <li key={p.id} className={`plan${p.popular ? " plan--popular" : ""}`} data-pastel={p.pastel}>
            {p.popular && <span className="plan__badge">Most popular</span>}
            <H className="plan__name">{p.name}</H>
            <p className="plan__price">
              {p.priceLabel}
              <small>/month</small>
            </p>
            <p className="plan__line">{p.line}</p>
            <Link className={`btn btn--block${p.popular ? "" : " btn--navy"}`} href={AUDIT.href}>
              {AUDIT.label}
              <span className="sr-only"> (for the {p.name} plan)</span>
            </Link>
          </li>
        ))}
      </ul>
      <PlanTerms />
    </>
  );
}

export function PlanTerms() {
  return (
    <ul className="plan-terms clean-list">
      {terms.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/* ---------- 10. Getting started ---------- */
export function StartTimeline() {
  return (
    <ol className="timeline clean-list">
      {timeline.map((t, i) => (
        <li key={i} className="timeline__item">
          <span className="timeline__when hand">{t.when}</span>
          <span className="timeline__what">{t.what}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Structured data: the service and its three plans ---------- */
export function ServiceSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Website leads service",
    serviceType: "AI website chat, missed-call text-back and lead follow-up",
    description: SITE.description,
    url: `${SITE.url}/pricing`,
    provider: { "@type": "Organization", name: SITE.publicName, url: SITE.url },
    areaServed: { "@type": "Country", name: "United States" },
    availableLanguage: ["English", "Spanish"],
    offers: plans.map((p) => ({
      "@type": "Offer",
      name: `${p.name} plan`,
      description: p.line,
      price: p.price,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.price,
        priceCurrency: "USD",
        unitText: "MONTH",
      },
      url: `${SITE.url}/pricing#${p.id}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
