import type { ProductAreaId } from "@/lib/offer";
import { FieldReport } from "./offer";
import { StepIcon, Tick } from "./art";

/**
 * Illustrative interfaces for the homepage product showcase, built in HTML and
 * CSS. Every one is labelled as an example and uses a made-up business.
 */
const BUSINESS = "Ridgeline Roofing";
const DOMAIN = "ridgelineroofing.example";

function Browser({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="pm-browser">
      <div className="pm-browser__bar">
        <span className="pm-browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pm-browser__url">{url}</span>
      </div>
      <div className="pm-browser__body">{children}</div>
    </div>
  );
}

/** A faint sketch of the customer's own website behind the tools. */
function SiteSketch() {
  return (
    <div className="pm-site">
      <div className="pm-site__nav">
        <strong>{BUSINESS}</strong>
        <span />
        <span />
        <span />
      </div>
      <span className="pm-site__line pm-site__line--wide" />
      <span className="pm-site__line" />
      <span className="pm-site__line pm-site__line--short" />
      <div className="pm-site__blocks">
        <span />
        <span />
      </div>
    </div>
  );
}

function Chat() {
  return (
    <Browser url={DOMAIN}>
      <SiteSketch />
      <div className="pm-chat">
        <div className="pm-chat__head">
          <span className="pm-chat__avatar">R</span>
          <span>
            <strong>{BUSINESS}</strong>
            <small>AI assistant · replies instantly</small>
          </span>
          <span className="pm-chat__lang">EN · ES</span>
        </div>
        <div className="pm-chat__body">
          <p className="pm-msg pm-msg--user">Do you offer free roofing estimates?</p>
          <p className="pm-msg pm-msg--bot">We do! What city is the property in?</p>
          <p className="pm-msg pm-msg--user">Pasadena.</p>
          <p className="pm-msg pm-msg--bot">Perfect. What’s the best number to reach you?</p>
        </div>
        <div className="pm-chat__input">
          <span>Type a message…</span>
          <span className="pm-chat__send" />
        </div>
      </div>
    </Browser>
  );
}

function Quote() {
  return (
    <Browser url={`${DOMAIN}/estimate`}>
      <SiteSketch />
      <div className="pm-quote">
        <p className="pm-quote__title">Get a free estimate</p>
        <ol className="pm-quote__steps">
          <li className="is-done">
            <Tick /> Project
          </li>
          <li className="is-current">Details</li>
          <li>Contact</li>
        </ol>
        <p className="pm-quote__q">What do you need help with?</p>
        <div className="pm-quote__options">
          <span className="is-picked">Leak or repair</span>
          <span>Full replacement</span>
          <span>Inspection</span>
          <span>Storm damage</span>
        </div>
        <p className="pm-quote__q">How old is the roof?</p>
        <div className="pm-quote__options pm-quote__options--row">
          <span>Under 10 yrs</span>
          <span className="is-picked">10–20 yrs</span>
          <span>20+ yrs</span>
        </div>
        <div className="pm-quote__foot">
          <span>Step 2 of 3</span>
          <span className="pm-quote__next">Next</span>
        </div>
      </div>
    </Browser>
  );
}

const flow: { icon: "envelope" | "chat" | "calendar" | "report"; title: string; detail: string; when: string }[] = [
  { icon: "report", title: "Inquiry received", detail: "Maria asks about a roof repair", when: "9:12 pm" },
  { icon: "chat", title: "Confirmation sent", detail: "Text: “Thanks, Maria. We got your request.”", when: "Right away" },
  { icon: "envelope", title: "Follow-up scheduled", detail: "Email: what to expect from your estimate", when: "Day 2" },
  { icon: "calendar", title: "Appointment requested", detail: "Maria picks Thursday at 10 am", when: "Day 3" },
];

function Automation() {
  return (
    <div className="pm-flow">
      <p className="pm-flow__title">
        New inquiry follow-up <span>Example workflow</span>
      </p>
      <ol className="pm-flow__list">
        {flow.map((f) => (
          <li key={f.title}>
            <StepIcon name={f.icon} className="pm-flow__icon" />
            <span className="pm-flow__text">
              <strong>{f.title}</strong>
              <small>{f.detail}</small>
            </span>
            <span className="pm-flow__when">{f.when}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Visibility() {
  return (
    <Browser url="search">
      <div className="pm-search">
        <span className="pm-search__box">roof repair pasadena</span>
        <div className="pm-profile">
          <div className="pm-profile__head">
            <span className="pm-profile__logo">R</span>
            <span>
              <strong>{BUSINESS}</strong>
              <small>Roofing contractor · Pasadena, CA</small>
            </span>
          </div>
          <p className="pm-profile__meta">
            <span className="pm-profile__open">Open</span> · Free estimates · Se habla español
          </p>
          <div className="pm-profile__actions">
            <span>Website</span>
            <span>Call</span>
            <span>Directions</span>
          </div>
        </div>
        <div className="pm-ai">
          <span className="pm-ai__tag">AI answer</span>
          <p>
            <b>{BUSINESS}</b> offers free estimates for roof repairs in Pasadena and answers questions in English and
            Spanish.
          </p>
        </div>
      </div>
    </Browser>
  );
}

const captions: Record<ProductAreaId, string> = {
  "customer-service":
    "Example conversation: a visitor asks a roofing company’s website chat about free estimates, and the assistant asks for their city and phone number.",
  "lead-generation": "Example: a three-step estimate request on a roofing company’s website, on step two.",
  "sales-automation":
    "Example workflow: an inquiry is received, a confirmation text goes out right away, a follow-up email is sent on day 2 and the customer requests an appointment on day 3.",
  "search-visibility":
    "Example: a search for roof repair showing a roofing company’s business profile and an AI answer that mentions it.",
  analytics: "Example: the Monday report with made-up numbers.",
};

const labels: Record<ProductAreaId, string> = {
  "customer-service": "Example conversation",
  "lead-generation": "Example",
  "sales-automation": "Example",
  "search-visibility": "Example",
  analytics: "Example data",
};

export default function ProductScreen({ id }: { id: ProductAreaId }) {
  if (id === "analytics") {
    return (
      <div className="pscreen pscreen--report">
        <FieldReport />
        <p className="pscreen__note">Illustrative example data, not a real customer’s results.</p>
      </div>
    );
  }
  const body = { "customer-service": <Chat />, "lead-generation": <Quote />, "sales-automation": <Automation />, "search-visibility": <Visibility /> }[id];
  return (
    <figure className="pscreen">
      <span className="xscreen__label">{labels[id]}</span>
      <div aria-hidden="true">{body}</div>
      <figcaption className="sr-only">{captions[id]}</figcaption>
    </figure>
  );
}
