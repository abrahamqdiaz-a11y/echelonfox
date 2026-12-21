import Link from "next/link";
import { AUDIT, keyTerms, offerServices, passes, productAreas } from "@/lib/offer";
import { SITE } from "@/lib/site";
import Arrow from "./Arrow";
import ProductTabs from "./ProductTabs";
import ProductScreen from "./ProductScreens";
import { AddOnRow } from "./offer";
import { MapPin, StepIcon, Tick } from "./art";

/* ---------- 2. Three core benefits ---------- */
const benefits: { icon: "search" | "chat" | "calendar"; pastel: string; title: string; body: string }[] = [
  { icon: "search", pastel: "mint", title: "Get found.", body: "Help customers discover your business on Google and AI search." },
  {
    icon: "chat",
    pastel: "sky",
    title: "Start conversations.",
    body: "Answer questions and capture opportunities around the clock, in English and Spanish.",
  },
  { icon: "calendar", pastel: "peach", title: "Win more customers.", body: "Automatically follow up with people interested in your services." },
];

export function CoreBenefits() {
  return (
    <section className="section benefits" aria-labelledby="benefits-title">
      <div className="container">
        <h2 className="h2 benefits__title" id="benefits-title">
          Your website can do more.
        </h2>
        <ul className="benefits__list clean-list">
          {benefits.map((b) => (
            <li key={b.title} className="benefit">
              <span className="benefit__art" data-pastel={b.pastel}>
                <StepIcon name={b.icon} className="benefit__icon" />
              </span>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. Product capabilities ---------- */
export function ProductShowcase() {
  const panels = productAreas.map((a) => (
    <div className="showcase__grid" key={a.id}>
      <div className="showcase__copy">
        <p className="showcase__kicker">{a.label}</p>
        <h3 className="showcase__title">{a.title}</h3>
        <p className="showcase__desc">{a.description}</p>
        <ul className="showcase__benefits clean-list">
          {a.benefits.map((b) => (
            <li key={b}>
              <Tick />
              {b}
            </li>
          ))}
        </ul>
        <Link className="text-link" href={a.href}>
          {a.linkLabel} <Arrow />
        </Link>
      </div>
      <div className="showcase__visual">
        <ProductScreen id={a.id} />
      </div>
    </div>
  ));
  return (
    <section className="section section--paper" id="product" aria-labelledby="product-title">
      {/* Older links and the /services redirect point at #services. */}
      <span id="services" className="anchor-alias" aria-hidden="true" />
      <div className="container">
        <div className="section-head section-head--center">
          <h2 className="h2" id="product-title">
            Everything working together.
          </h2>
          <p className="lead muted">Explore the tools we bring to your existing website.</p>
        </div>
        <ProductTabs
          label="Product areas"
          tabs={productAreas.map((a) => ({ id: a.id, label: a.label, pastel: a.pastel }))}
          panels={panels}
        />
      </div>
    </section>
  );
}

/* ---------- 4. Managed implementation ---------- */
const managed = [
  { title: "We learn about your business.", body: "We review your website, understand your customers and identify opportunities." },
  { title: "We build and install.", body: "We configure the tools, write the content and connect everything to your existing website." },
  { title: "We manage and improve.", body: "We monitor performance, make improvements and keep you informed." },
];

export function ManagedImplementation() {
  const pins = ["#fbeaae", "#cdebdc", "#cfe2f4"];
  return (
    <section className="section managed" id="how" aria-labelledby="managed-title">
      <div className="container">
        <div className="section-head">
          <h2 className="h2" id="managed-title">
            We handle everything.
          </h2>
          <p className="lead muted">No new website required. No complicated software to figure out.</p>
        </div>
        <div className="managed__steps-wrap">
          <svg className="managed__path" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path
              d="M40 34 C 200 4, 300 58, 500 30 S 800 4, 960 34"
              fill="none"
              stroke="#14213d"
              strokeWidth="3"
              strokeDasharray="2 12"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="managed__steps clean-list">
            {managed.map((m, i) => (
              <li key={m.title}>
                <div className="pin">
                  <MapPin fill={pins[i]} />
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>
                  <span className="sr-only">Step {i + 1}: </span>
                  {m.title}
                </h3>
                <p className="muted">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="managed__human">
          <span className="team__initials managed__avatar" aria-hidden="true">
            AQ
          </span>
          <p>
            You’ll work directly with {SITE.founder.split(" ")[0]}, from setup to ongoing support.{" "}
            <Link className="text-link" href="/about">
              Meet the team <Arrow />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Pricing ---------- */
const serviceFor = (feature: string) => offerServices.find((s) => feature.startsWith(s.title));

export function HomepagePricing() {
  return (
    <section className="section section--sand" id="pricing" aria-labelledby="price-title">
      <div className="container">
        <div className="section-head section-head--center">
          <h2 className="h2" id="price-title">
            One monthly subscription.
          </h2>
          <p className="lead muted">Choose what fits your business today. Change your plan as you grow.</p>
        </div>
        <ul className="passes home-plans clean-list">
          {passes.map((p) => (
            <li key={p.id} className={`pass${p.popular ? " pass--popular" : ""}`} data-pastel={p.pastel}>
              {p.popular && <span className="plan__badge">Most popular</span>}
              <div className="pass__stub">
                <span className="ticket__label">Trail Pass</span>
                <h3 className="pass__name">{p.name}</h3>
                <p className="pass__price">
                  {p.priceLabel}
                  <small>/month</small>
                </p>
              </div>
              <div className="pass__main">
                <p className="pass__outcome">{p.outcome}</p>
                <p className="pass__builds">{p.builds ? `Everything in ${p.builds}, plus:` : "Includes:"}</p>
                <ul className="pass__list clean-list">
                  {p.includes.map((x) => {
                    const s = serviceFor(x);
                    return (
                      <li key={x}>
                        <Tick />
                        {s ? <Link href={`/services/${s.slug}`}>{x}</Link> : x}
                      </li>
                    );
                  })}
                </ul>
                <Link className={`btn btn--block${p.popular ? "" : " btn--navy"}`} href={AUDIT.href}>
                  Start with a free audit
                  <span className="sr-only"> (for the {p.name} plan)</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <ul className="key-terms clean-list">
          {keyTerms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <AddOnRow />
        <p className="center home-plans__more">
          <Link className="text-link" href="/pricing">
            Compare all features <Arrow />
          </Link>
        </p>
      </div>
    </section>
  );
}
