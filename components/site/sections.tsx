import Link from "next/link";
import type { Faq, Pastel } from "@/lib/content-types";
import { services } from "@/lib/services";
import { BOOK_CALL, PRICE, SITE } from "@/lib/site";
import Arrow from "./Arrow";
import {
  Barcode,
  BrushTail,
  Cross,
  FoxDetective,
  FoxSitting,
  HandTitle,
  MapPin,
  PencilArrow,
  Plus,
  ScribbleArrow,
  ServiceIcon,
  SignatureSwash,
  Squiggle,
  Stamp,
  Stars,
  Tick,
} from "./art";

/* ---------- Handwritten aside between sections ---------- */
export function Aside({ children, align = "center" }: { children: React.ReactNode; align?: "center" | "left" | "right" }) {
  return (
    <div className={`aside${align !== "center" ? ` aside--${align}` : ""}`}>
      {align !== "right" && <Squiggle />}
      <p>{children}</p>
      {align === "right" && <Squiggle />}
    </div>
  );
}

/* ---------- Breadcrumb ---------- */
export function Breadcrumb({ trail }: { trail: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {trail.map(([label, href]) => (
          <li key={label} aria-current={href ? undefined : "page"}>
            {href ? <Link href={href}>{label}</Link> : label}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------- Inner page hero ---------- */
export function PageHero({
  title,
  intro,
  eyebrow,
  aside,
  trail,
  pastel,
  art,
  children,
}: {
  /** ((words)) get circled. */
  title: string;
  intro?: React.ReactNode;
  eyebrow?: string;
  aside?: string;
  trail?: [string, string?][];
  pastel?: Pastel;
  art?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className={`page-hero${pastel ? " page-hero--pastel" : ""}`} data-pastel={pastel}>
      {!pastel && <Stars className="hero__stars" count={30} seed={5} />}
      <BrushTail className="page-hero__brush" id="page" />
      {art && <div className="page-hero__icon">{art}</div>}
      <div className="container">
        <div className="page-hero__inner">
          {trail && <Breadcrumb trail={trail} />}
          {eyebrow && <p className={`eyebrow${pastel ? "" : " eyebrow--light"}`}>{eyebrow}</p>}
          <h1 className="h1 h1--page">
            <HandTitle text={title} />
          </h1>
          {intro && <p className="lead">{intro}</p>}
          {children}
          {aside && <p className="aside-inline">{aside}</p>}
        </div>
      </div>
    </header>
  );
}

/* ---------- Section heading ---------- */
export function SectionHead({
  eyebrow,
  title,
  intro,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={`section-head${center ? " section-head--center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2" id={id}>
        <HandTitle text={title} />
      </h2>
      {intro && <p className="lead muted" style={center ? { margin: "0 auto" } : undefined}>{intro}</p>}
    </div>
  );
}

/* ---------- Diagnose first: three steps ---------- */
const diagnose = [
  {
    pastel: "butter",
    title: "Find the real problem",
    body: "We look at your offer, your website, your leads and your follow-up, and work out what is actually slowing growth. Sometimes it is not the thing you asked about.",
  },
  {
    pastel: "mint",
    title: "Pick the fix",
    body: "One plain-English plan: what to fix first, what to leave alone, and what it should change. You see it before anything is built.",
  },
  {
    pastel: "sky",
    title: "Build it with you",
    body: "We make the fix and keep it running. AI speeds up the work and keeps the cost down, and a named person checks every piece before it goes out.",
  },
];
export function DiagnoseSteps() {
  return (
    <ol className="grid-3 clean-list">
      {diagnose.map((d, i) => (
        <li key={d.title} style={{ display: "flex" }}>
          <div className="card card--pastel" data-pastel={d.pastel} style={{ width: "100%" }}>
            <span className="pill">Step {i + 1}</span>
            <h3>{d.title}</h3>
            <p className="muted">{d.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Proof: one real story ---------- */
export function ProofStory() {
  return (
    <section className="section section--paper" aria-labelledby="proof-title">
      <div className="container container--narrow">
        <SectionHead
          eyebrow="A real example"
          title="They asked for ads. ((We found)) something else."
          id="proof-title"
        />
        <p className="lead">
          A beauty supply retailer came to us wanting Google Ads. When we looked, a small group of buyers drove a large
          share of their revenue, buying clustered on predictable days, and they were hard to find on Google. The fix
          was not more ads.
        </p>
        <p>
          <Link className="text-link" href="/results">
            Read how it played out <Arrow />
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ---------- Note from Abe ---------- */
export function NoteFromAbe() {
  return (
    <section className="note-band" aria-labelledby="note-title" id="note">
      <div className="container">
        <article className="postcard">
          <span className="tape" aria-hidden="true" />
          <div className="postcard__body">
            <p className="eyebrow">A note from the founder</p>
            <h2 id="note-title">Hello from the edge of the woods.</h2>
            <p>
              I started EchelonFox because I kept meeting good businesses losing customers they had already won. People
              found the website, liked what they saw, then left. A call came in during a job and went to voicemail. A
              quote went out and nobody followed up.
            </p>
            <p>
              So here’s the deal. My AI and I run it for you. Foxy works the night shift. I set it up, write your
              messages, check the conversations and answer for the results. And if it isn’t working for you, you can
              leave any month.
            </p>
            <p>
              Curious where your customers go? Ask for the free audit. Foxy loves a mystery, and I’ll send you what we
              find.
            </p>
            <div className="signature">
              <SignatureSwash />
              <small>{SITE.founder}, founder</small>
            </div>
          </div>
          <div className="postcard__right">
            <Stamp className="postcard__stamp" />
            <FoxDetective className="postcard__doodle" />
            <div className="postcard__lines" aria-hidden="true">
              <span>To: whoever’s reading this</span>
              <span>Re: the customers who got away</span>
              <span>P.S. the fox is real (ish)</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ---------- Service cards ---------- */
export function ServiceCards({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ul className="notebook-grid clean-list">
      {services.map((s) => (
        <li key={s.slug} style={{ display: "contents" }}>
          <Link href={`/whats-included/${s.slug}`} className="notebook" data-pastel={s.color}>
            <span className="notebook__tab" aria-hidden="true">
              {s.tab}
            </span>
            <ServiceIcon name={s.icon} className="notebook__icon" />
            <H>{s.name}</H>
            <p>{s.short}</p>
            <span className="notebook__more">
              Read the notes <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function FlatFee() {
  return (
    <div className="flat-fee">
      <span className="flat-fee__badge">
        <Tick />
        All twelve. One flat monthly fee.
      </span>
      <PencilArrow label="no add-ons, no surprises" flip />
      <Link className="btn btn--navy" href="/custom#custom-pricing">
        See the price
      </Link>
    </div>
  );
}

/* ---------- Before and after ---------- */
const before = [
  "Three freelancers, two agencies, nobody talking to each other",
  "A website you’re slightly embarrassed to send people to",
  "Leads trickle in, then sit in an inbox for a week",
  "The newsletter went out twice last year",
  "Ad spend goes out, and nobody can say what came back",
  "You are the marketing department, after your real job",
];
const after = [
  "One team that knows your business and plans across every channel",
  "A site that explains what you do and asks for the enquiry",
  "Every lead followed up, tracked and owned by someone",
  "Email that goes out on a rhythm and gets replies",
  "Ads with a clear job, a clear budget and a monthly report",
  "You spend 30 minutes a week with us, not your evenings",
];
export function BeforeAfter() {
  return (
    <div className="before-after">
      <div className="ba-card ba-card--before">
        <span className="hand">before</span>
        <h3>Marketing by sticky note</h3>
        <ul className="ba-list">
          {before.map((b) => (
            <li key={b}>
              <Cross />
              {b}
            </li>
          ))}
        </ul>
      </div>
      <ScribbleArrow className="ba-arrow" />
      <div className="ba-card ba-card--after">
        <span className="hand">after</span>
        <h3>Marketing with a map</h3>
        <ul className="ba-list">
          {after.map((a) => (
            <li key={a}>
              <Tick />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Pricing ticket ---------- */
export function PricingTicket({ headingId = "price-title" }: { headingId?: string }) {
  return (
    <div className="ticket">
      <div className="ticket__stub">
        <span className="ticket__label">Trail pass · Admit one business</span>
        <p className="ticket__price" style={{ margin: 0 }}>
          <small>{PRICE.from}</small>
          {PRICE.label}
          <small>{PRICE.period}</small>
        </p>
        <Barcode className="ticket__barcode" />
        <span className="ticket__serial">No. EF-0012-ALL</span>
      </div>
      <div className="ticket__main">
        <h3 id={headingId}>Everything on the menu. One price.</h3>
        <p className="muted" style={{ margin: 0 }}>
          A planning call each month, a shared to-do list, and a team working through it. Priorities move as your
          business does.
        </p>
        <ul className="ticket__list">
          {services.map((s) => (
            <li key={s.slug}>
              <Tick />
              {s.name}
            </li>
          ))}
        </ul>
        <ul className="ticket__terms">
          {PRICE.terms.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="btn-row">
          <Link className="btn" href={BOOK_CALL.href}>
            {BOOK_CALL.label}
          </Link>
          <Link className="text-link" href="/try-one-task">
            Or try us for one task first
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ---------- Four steps after yes ---------- */
const steps = [
  {
    when: "Week one",
    title: "Pack the bags",
    body: "A kick-off call, logins shared, and a look at what you already have. We ask lots of questions. Some of them are nosy.",
  },
  {
    when: "Weeks two to three",
    title: "Draw the map",
    body: "We write a short plan: who you’re trying to reach, what to fix first and what to leave alone for now.",
  },
  {
    when: "Month one",
    title: "First footprints",
    body: "Quick wins ship first, like a tidier site page, a follow-up email or a cleaned-up ad account, so you feel the change early.",
  },
  {
    when: "Every month after",
    title: "Walk the trail together",
    body: "A monthly planning call, weekly check-ins and a plain-English report. Keep what works, change what doesn’t.",
  },
];
export function TrailSteps() {
  const pins = ["#e8692c", "#fbeaae", "#cdebdc", "#cfe2f4"];
  return (
    <div style={{ position: "relative" }}>
      <svg className="trail-steps__path" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          d="M40 40 C 160 40, 200 130, 290 125 S 440 40, 540 42 S 700 130, 790 125 S 920 60, 980 40"
          fill="none"
          stroke="#14213d"
          strokeWidth="3"
          strokeDasharray="2 12"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <ol className="trail-steps">
        {steps.map((s, i) => (
          <li key={s.title}>
            <div className="pin">
              <MapPin fill={pins[i]} />
              <span>{i + 1}</span>
            </div>
            <span className="hand">{s.when}</span>
            <h3>{s.title}</h3>
            <p className="muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- FAQs ---------- */
export function Faqs({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <Plus />
          </summary>
          <div>
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function FaqSchema({ items }: { items: Faq[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

/* ---------- Closing call to action (exactly one per page) ---------- */
export const CLOSING_TITLE = "How much business is your website missing?";
export const CUSTOM_CLOSING_TITLE = "Let’s see if we’re a good fit.";
/**
 * The site's one closing call to action. By default it asks for the free audit,
 * on navy with Foxy. Custom growth pages pass variant="custom" to keep the
 * "Book a call" ask.
 */
export function ClosingCta({
  note,
  variant = "audit",
}: {
  note?: string;
  variant?: "audit" | "custom";
}) {
  if (variant === "custom") {
    return (
      <section className="closing" aria-labelledby="closing-title">
        <div className="container closing__inner">
          <div>
            <p className="eyebrow">Your move</p>
            <h2 className="h2" id="closing-title">
              {CUSTOM_CLOSING_TITLE}
            </h2>
            <p className="lead">{note ?? "Twenty minutes. No slides. Bring your questions."}</p>
            <div className="btn-row">
              <Link className="btn btn--navy" href={BOOK_CALL.href}>
                {BOOK_CALL.label} <Arrow />
              </Link>
              <PencilArrow label="the fox approves" flip />
            </div>
          </div>
          <FoxSitting className="closing__fox" lookingBack />
        </div>
      </section>
    );
  }
  return (
    <section className="closing closing--audit on-dark" aria-labelledby="closing-title">
      {/* A hand-drawn hill line rises out of the section above; the night sky then runs on into the footer. */}
      <svg className="closing__hills" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 60 V38 C 160 14, 300 8, 470 26 S 760 58, 960 34 S 1260 4, 1440 22 V60 Z" fill="currentColor" />
      </svg>
      {/* No moon here: the footer's sky has the one moon. */}
      <Stars className="hero__stars" count={26} seed={9} moon={false} />
      <div className="container closing__inner">
        <div>
          <h2 className="h2" id="closing-title">
            {CLOSING_TITLE}
          </h2>
          <p className="lead">
            {note ?? "We’ll review your website and show you where potential customers might be slipping away."}
          </p>
          <div className="btn-row">
            <Link className="btn" href="/audit">
              Get your free website audit <Arrow />
            </Link>
          </div>
          <p className="closing__small">Free. No obligation. No login required.</p>
        </div>
        <FoxDetective className="closing__fox" />
      </div>
    </section>
  );
}

/* ---------- Simple card list ---------- */
export function LinkCards({
  items,
}: {
  items: { href: string; title: string; body: string; pill?: string; pastel?: Pastel; icon?: React.ReactNode }[];
}) {
  return (
    <ul className="grid-3 clean-list">
      {items.map((i) => (
        <li key={i.href} style={{ display: "flex" }}>
          <Link href={i.href} className="card card--pastel" data-pastel={i.pastel ?? "butter"} style={{ width: "100%" }}>
            {i.icon}
            {i.pill && <span className="pill">{i.pill}</span>}
            <h3>{i.title}</h3>
            <p className="muted">{i.body}</p>
            <span className="card__more">
              Take a look <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
