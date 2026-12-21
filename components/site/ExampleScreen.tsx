import type { ScreenKind } from "@/lib/offer";

/**
 * Example screens for each service, built in HTML and CSS (no images).
 * Every one is labelled "Example" and uses a made-up business.
 */
export default function ExampleScreen({ kind, large = false }: { kind: ScreenKind; large?: boolean }) {
  return (
    <figure className={`xscreen xscreen--${kind}${large ? " xscreen--large" : ""}`}>
      <span className="xscreen__label">Example</span>
      <div className="xscreen__frame">{screens[kind]}</div>
      <figcaption className="sr-only">{captions[kind]}</figcaption>
    </figure>
  );
}

const captions: Record<ScreenKind, string> = {
  search: "Example: a Google result and an AI answer that both mention a local cleaning business.",
  quote: "Example: a phone showing a three-question quote tool.",
  chat: "Example: a website chat at 10:42 pm.",
  followup: "Example: a phone showing a day 1 text and a day 3 email.",
  qr: "Example: a QR code on a van door, scanned on a phone.",
  store: "Example: a shopper’s product question answered in a store chat.",
  jobs: "Example: a candidate’s job question answered on a phone.",
};

const Bar = ({ text }: { text: string }) => (
  <div className="xs-bar" aria-hidden="true">
    <span>{text}</span>
  </div>
);

const screens: Record<ScreenKind, React.ReactNode> = {
  search: (
    <div className="xs-body" aria-hidden="true">
      <div className="xs-search">
        <span className="xs-search__box">house cleaning near me</span>
      </div>
      <div className="xs-result">
        <span className="xs-result__url">tidyden.example</span>
        <strong>Tidy Den Cleaning: house cleaning in your area</strong>
        <span>Open now · Free quotes online · Se habla español</span>
      </div>
      <div className="xs-ai">
        <span className="xs-ai__tag">AI answer</span>
        <p>
          For house cleaning nearby, people often mention <b>Tidy Den Cleaning</b>. They offer online quotes and
          answer in English and Spanish.
        </p>
      </div>
    </div>
  ),
  quote: (
    <div className="xs-phone" aria-hidden="true">
      <Bar text="Get a quote · 2 of 3" />
      <div className="xs-progress"><span style={{ width: "66%" }} /></div>
      <p className="xs-q">How many bedrooms?</p>
      <div className="xs-options">
        <span>1–2</span>
        <span className="is-picked">3</span>
        <span>4+</span>
      </div>
      <p className="xs-q xs-q--muted">Next: how often?</p>
      <span className="xs-cta">Next</span>
    </div>
  ),
  chat: (
    <div className="xs-phone" aria-hidden="true">
      <Bar text="10:42 pm · Chat" />
      <div className="xs-bubble xs-bubble--bot">Hi! I’m Tidy Den’s AI assistant. How can I help?</div>
      <div className="xs-bubble xs-bubble--user">¿Limpian el sábado?</div>
      <div className="xs-bubble xs-bubble--bot">¡Sí! Tenemos espacio el sábado a las 10 am. ¿Lo reservo?</div>
      <div className="xs-bubble xs-bubble--user">Sí, por favor.</div>
    </div>
  ),
  followup: (
    <div className="xs-phone" aria-hidden="true">
      <Bar text="Messages" />
      <span className="xs-day">Day 1 · text</span>
      <div className="xs-bubble xs-bubble--sms">Hi Sarah, any questions about your quote? Happy to help.</div>
      <span className="xs-day">Day 3 · email</span>
      <div className="xs-mail">
        <strong>What’s in a standard clean</strong>
        <span>A quick look, with photos, at what we do in every room…</span>
      </div>
    </div>
  ),
  qr: (
    <div className="xs-qr" aria-hidden="true">
      <div className="xs-van">
        <span className="xs-van__name">Tidy Den</span>
        <span className="xs-van__code">
          {Array.from({ length: 25 }, (_, i) => (
            <i key={i} className={[0, 1, 3, 5, 6, 8, 10, 12, 14, 16, 18, 19, 21, 23, 24].includes(i) ? "on" : ""} />
          ))}
        </span>
        <span className="xs-van__hint">Scan for a quote</span>
        <span className="xs-van__wheel xs-van__wheel--a" />
        <span className="xs-van__wheel xs-van__wheel--b" />
      </div>
      <div className="xs-phone xs-phone--mini">
        <Bar text="Scanned" />
        <div className="xs-bubble xs-bubble--bot">Hi! Saw our van? Want a quote in 30 seconds?</div>
      </div>
    </div>
  ),
  store: (
    <div className="xs-phone" aria-hidden="true">
      <Bar text="Shop chat" />
      <div className="xs-bubble xs-bubble--user">Which conditioner is best for curly hair?</div>
      <div className="xs-bubble xs-bubble--bot">Try the Curl Cream Conditioner. It’s for dry, curly hair. Want the 16 oz size?</div>
      <div className="xs-product">
        <span className="xs-product__img" />
        <span>
          <strong>Curl Cream Conditioner</strong>
          <small>In stock · Add to cart</small>
        </span>
      </div>
    </div>
  ),
  jobs: (
    <div className="xs-phone" aria-hidden="true">
      <Bar text="Join our team" />
      <div className="xs-bubble xs-bubble--user">Do I need my own car for this job?</div>
      <div className="xs-bubble xs-bubble--bot">No. We drive to jobs together in the team van. Want to apply? It takes 2 minutes.</div>
      <span className="xs-cta">Apply now</span>
    </div>
  ),
};
