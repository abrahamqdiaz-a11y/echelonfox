import Link from "next/link";
import {
  AUDIT,
  CHECK,
  FACEBOOK_URL,
  addOns,
  everyPass,
  howSteps,
  offerServices,
  passGives,
  passes,
  sampleReport,
  terms,
  timeline,
} from "@/lib/offer";
import { SITE } from "@/lib/site";
import Arrow from "./Arrow";
import ExampleScreen from "./ExampleScreen";
import { SectionHead } from "./sections";
import { Barcode, FoxDetective, FoxHead, ServiceIcon, StepIcon, Tick } from "./art";

/**
 * Placeholder for content that still needs a fact from Abe. It shows on local
 * builds and Netlify deploy previews so it can be spotted, and renders nothing
 * on the production site (Netlify sets CONTEXT=production there).
 */
export function Tk({ children }: { children: React.ReactNode }) {
  if (process.env.CONTEXT === "production") return null;
  return <mark className="tk">{children}</mark>;
}

/** A handwritten Foxy margin note, set at a slight angle. */
export function FoxyNote({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`foxy-note ${className}`}>
      <span className="sr-only">Foxy’s note: </span>
      {children}
    </p>
  );
}

/** "Or message us AUDIT on Facebook" plus the 2-minute check. */
export function AltCtas() {
  return (
    <span className="alt-ctas">
      {FACEBOOK_URL ? (
        <a className="text-link" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
          Or message us AUDIT on Facebook<span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <Tk>[TK: Facebook page URL] Or message us AUDIT on Facebook</Tk>
      )}
      <Link className="text-link" href={CHECK.href}>
        Or take the {CHECK.label.toLowerCase()} <Arrow />
      </Link>
    </span>
  );
}

/* ---------- 2. One Trail Pass gives you ---------- */
export function PassGives() {
  return (
    <section className="section" aria-labelledby="gives-title">
      <div className="container">
        <div className="ticket pass-gives">
          <div className="ticket__stub pass-gives__stub">
            <span className="ticket__label">Trail pass · Admit one business</span>
            <FoxDetective className="pass-gives__fox" />
            <Barcode className="ticket__barcode" />
            <span className="ticket__serial">No. EF-TRAIL-PASS</span>
          </div>
          <div className="ticket__main">
            <h2 className="h2" id="gives-title" style={{ margin: 0 }}>
              One Trail Pass gives you
            </h2>
            <ul className="ticket__list pass-gives__list">
              {passGives.map((g) => (
                <li key={g}>
                  <Tick />
                  {g}
                </li>
              ))}
            </ul>
            <p className="muted" style={{ margin: 0 }}>
              Plus a Field Report every Monday, real-person support and regular improvements.
            </p>
            <div className="btn-row">
              <Link className="btn btn--navy" href="#pricing">
                See the passes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. The seven services, as stacking cards ---------- */
export function ServiceStack() {
  return (
    <ol className="service-stack clean-list">
      {offerServices.map((s, i) => (
        <li
          key={s.slug}
          className="service-card"
          data-pastel={s.pastel}
          style={{ ["--i" as string]: i }}
        >
          <div className="service-card__text">
            <span className="service-card__num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <p className="service-card__passes">
              <strong>Included in:</strong> {s.includedIn}
            </p>
            <FoxyNote>{s.note}</FoxyNote>
            <Link className="btn btn--navy" href={`/services/${s.slug}`}>
              How it works<span className="sr-only">: {s.title}</span> <Arrow />
            </Link>
          </div>
          <ExampleScreen kind={s.screen} />
        </li>
      ))}
    </ol>
  );
}

/* ---------- 4. The team, and a direct line to the founder ---------- */
export function MeetTeam() {
  return (
    <section className="section section--paper" aria-labelledby="team-title">
      <div className="container">
        <SectionHead eyebrow="How we work" title="A team on it. A ((founder)) you can reach." id="team-title" center />
        <ul className="team clean-list">
          <li className="team__card card card--pastel" data-pastel="mint">
            <ServiceIcon name="handshake" className="team__avatar" />
            <div>
              <h3>Our team</h3>
              <p>Sets everything up, writes your messages, reviews conversations and keeps improving what works.</p>
            </div>
          </li>
          <li className="team__card card card--pastel" data-pastel="peach">
            <FoxDetective className="team__avatar team__avatar--fox" />
            <div>
              <h3>Foxy, our AI assistant</h3>
              <p>Works the night shift. Answers your site, catches every lead and never forgets a follow-up.</p>
            </div>
          </li>
          <li className="team__card card card--pastel" data-pastel="sky">
            <span className="team__avatar team__initials" aria-hidden="true">
              AQ
            </span>
            <div>
              <h3>{SITE.founder}, founder</h3>
              <p>Sets the standard and answers for the results. Clients can reach the founder directly, not just a help desk.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- 5. How it works ---------- */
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

/* ---------- 6. The Monday Field Report (postcard style) ---------- */
export function FieldReport() {
  return (
    <figure className="report postcard-report" aria-labelledby="report-caption">
      <span className="tape" aria-hidden="true" />
      <div className="report__head">
        <FoxHead className="report__fox" />
        <div>
          <p className="report__title">The Monday Field Report</p>
          <p className="report__sub">Trail mail from Foxy · last week</p>
        </div>
        <span className="report__label">Example</span>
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
        <span className="hand report__hand">6 missed calls caught. Nobody got away.</span>
        <span className="sr-only"> Example numbers.</span>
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
            logins and no call needed.
          </p>
          <div className="btn-row">
            <Link className="btn" href={AUDIT.href}>
              {AUDIT.label}
            </Link>
          </div>
          <AltCtas />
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

/* ---------- 8. Trail Pass tickets ---------- */
export function PassCards({ headingLevel = 3, withTerms = true }: { headingLevel?: 2 | 3; withTerms?: boolean }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <>
      <ul className="passes clean-list">
        {passes.map((p) => (
          <li key={p.id} className={`pass${p.popular ? " pass--popular" : ""}`} data-pastel={p.pastel}>
            {p.popular && <span className="plan__badge">Most popular</span>}
            <div className="pass__stub">
              <span className="ticket__label">Trail pass</span>
              <H className="pass__name">{p.name}</H>
              <p className="pass__price">
                {p.priceLabel}
                <small>/month</small>
              </p>
            </div>
            <div className="pass__main">
              <p className="pass__line">{p.line}</p>
              {p.builds && <p className="pass__builds">Everything in {p.builds}, plus:</p>}
              <ul className="pass__list clean-list">
                {p.includes.map((x) => (
                  <li key={x}>
                    <Tick />
                    {x}
                  </li>
                ))}
              </ul>
              <Link className={`btn btn--block${p.popular ? "" : " btn--navy"}`} href={AUDIT.href}>
                {AUDIT.label}
                <span className="sr-only"> (for the {p.name} pass)</span>
              </Link>
              <span className="ticket__serial pass__serial">No. {p.serial}</span>
            </div>
          </li>
        ))}
      </ul>
      <AddOnRow />
      {withTerms && <PassTerms />}
    </>
  );
}

export function AddOnRow() {
  return (
    <p className="addon-row">
      <span className="pill">Add-ons</span>{" "}
      {addOns.map((a, i) => (
        <span key={a.slug}>
          {i > 0 && " · "}
          <Link className="text-link" href={`/services/${a.slug}`}>
            {a.name}
          </Link>{" "}
          {a.priceLabel}/month
        </span>
      ))}
    </p>
  );
}

export function PassTerms() {
  return (
    <ul className="plan-terms clean-list">
      {terms.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function EveryPass() {
  return (
    <ul className="every-pass clean-list">
      {everyPass.map((e) => (
        <li key={e}>
          <Tick />
          {e}
        </li>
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

/* ---------- Structured data: the Trail Pass and its three passes ---------- */
export function ServiceSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "EchelonFox Trail Pass",
    serviceType: "Website lead capture, AI chat and follow-up for small businesses",
    description: SITE.description,
    url: `${SITE.url}/pricing`,
    provider: { "@type": "Organization", name: SITE.publicName, url: SITE.url },
    areaServed: { "@type": "Country", name: "United States" },
    availableLanguage: ["English", "Spanish"],
    offers: passes.map((p) => ({
      "@type": "Offer",
      name: `${p.name} Trail Pass`,
      description: p.line,
      price: p.price,
      priceCurrency: "USD",
      priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "USD", unitText: "MONTH" },
      url: `${SITE.url}/pricing#${p.id}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
