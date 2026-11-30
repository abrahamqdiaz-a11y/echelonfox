import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import FinalCta from "@/components/site/FinalCta";
import Arrow from "@/components/site/Arrow";
import SectionIntro from "@/components/site/SectionIntro";
import ServiceSchema from "@/components/site/ServiceSchema";
import { offers, SCOPE_STEP } from "@/lib/offers";
import { OUTSOURCED_SALES, SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

/*
 * Search focus: "outsourced" sales and revenue operations terms (outsourced B2B
 * sales, outsourced business development, outsourced inside sales, sales
 * outsourcing for manufacturers and distributors, quote follow-up, customer
 * reactivation). /what-we-do keeps the consulting terms (GTM strategy, revenue
 * operations consulting) and /embedded-growth-team keeps fractional leadership,
 * so the three pages do not compete for the same queries.
 */
const TITLE = "Outsourced Sales & Revenue Operations for B2B Companies";
const DESCRIPTION =
  "Outsourced business development, inside sales, quote follow-up and customer reactivation for established B2B manufacturers and distributors. Managed monthly, inside your CRM.";
const PATH = OUTSOURCED_SALES.href;
const CONTACT_HREF = "/contact?interest=outsourced-sales";

export const metadata = pageMetadata(TITLE, DESCRIPTION, PATH);

const problems = [
  {
    title: "Quotations go out and nobody follows up.",
    body: "The buyer was comparing suppliers or had a question. Without a second call, the order goes to whoever made it.",
  },
  {
    title: "Existing customers have stopped ordering.",
    body: "Nobody noticed when the orders slowed. By the time someone does, the account is buying elsewhere.",
  },
  {
    title: "Your sales team has no time to prospect.",
    body: "Current accounts and quotes fill the week. The pipeline for next year depends on whoever calls you.",
  },
  {
    title: "Inbound inquiries are handled inconsistently.",
    body: "Response depends on who picks up the email or phone. Qualified buyers wait, and some never hear back.",
  },
  {
    title: "New business depends on the owner.",
    body: "The founder or president still opens most new accounts. Growth is capped by one person’s calendar.",
  },
  {
    title: "Nobody can see the open opportunities.",
    body: "Quotes, follow-ups and deals live in inboxes and spreadsheets. Forecasts are guesses.",
  },
  {
    title: "The CRM is out of date.",
    body: "Records are incomplete, stages are wrong and nobody trusts the reports, so nobody uses it.",
  },
  {
    title: "Opportunities slip through inconsistent execution.",
    body: "Good intentions without a routine. The follow-up that wins the order happens some weeks and not others.",
  },
  {
    title: "Too much revenue sits with a few customers.",
    body: "Losing one account would hurt the year. New accounts are not being developed fast enough to spread that risk.",
  },
];

const services = [
  {
    id: "business-development",
    name: "Business Development",
    summary:
      "Finding and opening the accounts you should be selling to, and getting your team in front of the right people.",
    items: [
      "Target account identification",
      "Prospect research and qualification",
      "Decision-maker identification",
      "Outbound prospecting",
      "Appointment setting",
      "New account development",
      "Market expansion support",
    ],
  },
  {
    id: "inside-sales",
    name: "Inside Sales",
    summary:
      "Handling inbound demand and open opportunities consistently, so every qualified buyer gets a clear next step.",
    items: [
      "Inbound inquiry qualification",
      "Prospect communications",
      "Sales appointment coordination",
      "Opportunity management",
      "Commercial follow-ups",
      "Customer onboarding coordination",
    ],
  },
  {
    id: "rfq-quotation-management",
    name: "RFQ and Quotation Management",
    summary:
      "Tracking every request for quotation and following each quote through to a decision.",
    items: [
      "Request for quotation tracking",
      "Quotation follow-ups",
      "Outstanding opportunity monitoring",
      "Quote status reporting",
      "Lost opportunity analysis",
      "Sales handoff coordination",
    ],
  },
  {
    id: "customer-account-development",
    name: "Customer Account Development",
    summary:
      "Growing revenue from the customers you already have, and bringing back the ones who stopped ordering.",
    items: [
      "Dormant customer reactivation",
      "Repeat-order opportunities",
      "Customer retention initiatives",
      "Cross-selling and upselling support",
      "Account segmentation",
      "Existing customer outreach",
    ],
  },
  {
    id: "revenue-operations",
    name: "Revenue Operations",
    summary:
      "Keeping the CRM, pipeline and reporting accurate, so you can see what is open and what it is worth.",
    items: [
      "CRM administration",
      "Pipeline management",
      "Sales process documentation",
      "Revenue reporting",
      "Commercial workflow automation",
      "Opportunity tracking",
      "Sales performance monitoring",
      "Revenue leakage identification",
    ],
  },
  {
    id: "distributor-channel-development",
    name: "Distributor and Channel Development",
    summary:
      "Building the dealer, distributor and partner relationships that extend your reach.",
    items: [
      "Distributor research",
      "Potential channel partner identification",
      "Dealer and distributor outreach",
      "Partner qualification",
      "Channel development support",
      "Commercial relationship coordination",
    ],
  },
];

const industriesServed = [
  "Industrial manufacturing",
  "Industrial distribution",
  "Machinery and equipment suppliers",
  "Industrial components and parts suppliers",
  "Wholesale distributors",
  "Building material suppliers",
  "Specialty manufacturers",
  "Technical products and services",
  "Established B2B service companies",
];

const models = [
  {
    name: "Business Development Support",
    body: "Focused on prospecting, account development and generating qualified commercial conversations for your team.",
  },
  {
    name: "Inside Sales Support",
    body: "Focused on inbound inquiries, quotation management, customer follow-ups and the commercial opportunities already in front of you.",
  },
  {
    name: "Managed Revenue Operations",
    body: "Focused on ongoing pipeline management, customer reactivation, commercial workflows and broader sales execution.",
  },
];

const defined = [
  "Responsibilities: which activities we own and which stay with your team.",
  "Commercial priorities: the products, markets and opportunities that matter most this quarter.",
  "Target accounts: who we contact, and who we do not.",
  "Reporting: what you see, how often and in what format.",
  "Performance indicators: the activity and outcome measures we review together.",
];

const steps = [
  {
    title: "Commercial assessment",
    body: "We learn your products, customers, sales process and the revenue opportunities already in your pipeline and order history.",
  },
  {
    title: "Scope of engagement",
    body: "We agree responsibilities, target markets, workflows and commercial objectives, in writing.",
  },
  {
    title: "Integration",
    body: "We work inside your existing CRM, email, phone and sales systems. Every activity is recorded where your team can see it.",
  },
  {
    title: "Execution",
    body: "We manage the agreed commercial activities, week in and week out.",
  },
  {
    title: "Reporting and improvement",
    body: "We review performance with you, identify bottlenecks and adjust how the work is done.",
  },
];

const comparison: [string, string, string, string][] = [
  [
    "What it is",
    "A managed service that carries out defined sales and commercial activities.",
    "Part-time revenue leadership and a technical team.",
    "A fixed-scope project to fix the top leaks, then ongoing operation of what we built.",
  ],
  [
    "Who does the work",
    "We do the prospecting, follow-up and pipeline work, alongside your team.",
    "We lead the plan and the systems. Your team sells.",
    "We build and run the workflow. Your team sells.",
  ],
  [
    "Best when",
    "You need commercial execution without hiring a sales department.",
    "You need leadership but not yet a full-time executive.",
    "The process is broken and needs fixing first.",
  ],
  [
    "How it is agreed",
    "Monthly, against an agreed scope.",
    `${offers["embedded-growth-team"].terms[0]}.`,
    "Fixed-scope Build, then a monthly Run.",
  ],
];

const faqs = [
  {
    q: "Do you replace our sales team?",
    a: "No. We work as an extension of it. We take on defined activities, such as quotation follow-up or prospecting, so your salespeople can spend more time with active buyers. Accounts and relationships stay with your business.",
  },
  {
    q: "Is this a lead generation or appointment-setting service?",
    a: "Appointment setting can be part of the scope, but the service covers the wider commercial process: qualifying inquiries, following up quotes, reactivating customers and keeping the pipeline accurate. We report on the whole process, not only meetings booked.",
  },
  {
    q: "Do you guarantee appointments, sales or revenue?",
    a: "No. Results depend on your market, products and pricing. We commit to the activities, standards and reporting agreed in the scope, and we review the numbers with you every month.",
  },
  {
    q: "Which CRM and systems do you use?",
    a: "Yours. We work inside your existing CRM, email and phone systems. If the CRM needs restructuring before we can work in it, we will say so during the commercial assessment.",
  },
  {
    q: "How is the engagement priced?",
    a: `It is a monthly engagement, scoped to the responsibilities we agree. We do not publish prices. ${SCOPE_STEP}.`,
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    {
      "@type": "ListItem",
      position: 2,
      name: "What We Do",
      item: `${SITE.url}/what-we-do`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: OUTSOURCED_SALES.name,
      item: `${SITE.url}${PATH}`,
    },
  ],
};

export default function OutsourcedSalesRevenueOperations() {
  return (
    <PageShell>
      <ServiceSchema
        name={OUTSOURCED_SALES.name}
        description={DESCRIPTION}
        path={PATH}
        serviceType="Outsourced sales and revenue operations"
        offers={models.map((m) => ({ name: m.name, summary: m.body }))}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/what-we-do">What We Do</Link>
              </li>
              <li aria-current="page">{OUTSOURCED_SALES.name}</li>
            </ol>
          </nav>
          <p className="eyebrow">{OUTSOURCED_SALES.name}</p>
          <h1 className="h1" style={{ maxWidth: "20ch" }}>
            An extension of your commercial team.
          </h1>
          <p className="lead">
            EchelonFox helps B2B companies develop new business, manage
            commercial opportunities and strengthen customer relationships
            without the overhead of building an entire internal sales
            department.
          </p>
          <p className="body muted" style={{ maxWidth: "46rem" }}>
            We work within your existing systems, processes and commercial
            environment to support revenue-generating activities.
          </p>
          <div className="actions">
            <Link className="btn" href={CONTACT_HREF}>
              Discuss a managed engagement
              <Arrow />
            </Link>
            <Link className="arrow-link" href="#services">
              See what we manage
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionIntro
            eyebrow="Where execution breaks down"
            title="The commercial work that slips when nobody owns it."
            body="Most of these are not strategy problems. The plan is clear enough. What is missing is someone with the time and the routine to do the work every week."
          />
          <div className="scope-grid">
            {problems.map((p, i) => (
              <div key={p.title}>
                <span className="index">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p className="muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section gtm-section" id="services">
        <div className="container">
          <SectionIntro
            eyebrow="What we manage"
            title="Six areas of commercial execution."
            body="Each engagement draws on the areas your business needs. Most start with two or three."
          />
          <div className="gtm-pillars">
            {services.map((s, i) => (
              <article className="gtm-pillar" id={s.id} key={s.id}>
                <span className="index">0{i + 1}</span>
                <h3 className="h3">{s.name}</h3>
                <p className="muted">{s.summary}</p>
                <ul className="gtm-pillar__list">
                  {s.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" id="who-it-is-for">
        <div className="container split">
          <div>
            <p className="eyebrow">Who it is for</p>
            <h2 className="h2">
              Established B2B companies that sell through quotes, orders and
              accounts.
            </h2>
            <p className="body muted">
              Typically privately owned businesses with roughly 20 to 100
              employees, where revenue comes from quotations, purchase orders,
              distributor relationships, repeat orders and long-term commercial
              accounts.
            </p>
            <p className="body muted">
              We work with founders, CEOs, presidents, managing directors,
              commercial directors and sales managers who need more commercial
              capacity than their current team can give.
            </p>
          </div>
          <div>
            <p className="label">Industries we focus on</p>
            <ul className="check-list">
              {industriesServed.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="engagement-models">
        <div className="container">
          <SectionIntro
            eyebrow="Engagement models"
            title="A managed monthly engagement, scoped to your business."
            body="We work with each client to define the scope before any outreach begins. Three common starting points:"
          />
          <div className="scope-grid">
            {models.map((m, i) => (
              <div key={m.name}>
                <span className="index">0{i + 1}</span>
                <h3>{m.name}</h3>
                <p className="muted">{m.body}</p>
              </div>
            ))}
          </div>
          <div className="split" style={{ marginTop: "4rem" }}>
            <div>
              <p className="eyebrow">Agreed before we start</p>
              <h3 className="h3">What we define together.</h3>
              <p className="body muted">
                We do not publish prices or promise appointment, sales or
                revenue numbers. We commit to the work, the standards and the
                reporting set out in the scope. {SCOPE_STEP}.
              </p>
            </div>
            <ul className="check-list">
              {defined.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--white" id="how-it-works">
        <div className="container">
          <SectionIntro
            eyebrow="How it works"
            title="Five steps from assessment to execution."
          />
          <ol className="ruled-list monthly-list">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="index">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">How we work with you</p>
            <h2 className="h2">An accountable commercial partner.</h2>
          </div>
          <div>
            <p className="lead">
              We are not a temporary sales representative or an
              appointment-setting agency. We take responsibility for defined
              commercial outcomes and the process behind them.
            </p>
            <ul className="check-list">
              <li>
                Every call, email and opportunity is logged in your CRM. The
                pipeline and the customer relationships stay with your
                business.
              </li>
              <li>
                We agree with you how we represent your company to customers
                and prospects before any outreach begins.
              </li>
              <li>
                Opportunities are handed to your salespeople with the context
                they need to close them.
              </li>
              <li>
                Because we also advise on revenue operations, we report the
                bottlenecks we find, not only the activity we completed.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionIntro
            eyebrow="How it fits with our other services"
            title="Consulting designs the system. This service runs the commercial work."
            body="Our consulting engagements remain the right choice when the process itself needs redesigning. This service is for companies that need the work done every week."
          />
          <div className="compare-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Question</span>
                  </th>
                  <th scope="col">{OUTSOURCED_SALES.name}</th>
                  <th scope="col">Embedded Growth Team</th>
                  <th scope="col">Build, then Run</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([q, a, b, c]) => (
                  <tr key={q}>
                    <th scope="row">{q}</th>
                    <td>{a}</td>
                    <td>{b}</td>
                    <td>{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="actions">
            <Link className="arrow-link" href="/embedded-growth-team">
              About the Embedded Growth Team
              <Arrow />
            </Link>
            <Link className="arrow-link" href="/what-we-do">
              How our consulting engagements work
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container split">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="h2">Before you outsource sales work.</h2>
          </div>
          <ul className="ruled-list">
            {faqs.map((f) => (
              <li key={f.q}>
                <h3>{f.q}</h3>
                <p className="muted">{f.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split">
          <div>
            <p className="eyebrow">How it starts</p>
            <h2 className="h2">With a conversation about your pipeline.</h2>
          </div>
          <div>
            <p className="lead">
              Tell us how inquiries, quotes and orders move through your
              business today, and where you need more hands. We will tell you
              plainly whether a managed engagement fits.
            </p>
            <p>
              If you want the revenue leaks measured in dollars first, the{" "}
              <Link className="text-link" href="/what-we-do#diagnostic">
                {offers.diagnostic.name}
              </Link>{" "}
              can serve as the commercial assessment.
            </p>
            <Link className="arrow-link" href={CONTACT_HREF}>
              Discuss a managed engagement
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
      <FinalCta />
    </PageShell>
  );
}
