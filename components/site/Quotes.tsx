import { testimonials } from "@/lib/testimonials";
import { SectionHead } from "./sections";

/** Renders nothing until lib/testimonials.ts holds real, approved quotes. */
export default function Quotes() {
  if (testimonials.length === 0) return null;
  return (
    <section className="section section--paper" aria-labelledby="quotes-title">
      <div className="container">
        <SectionHead eyebrow="Kind words" title="Notes left at ((the camp))" id="quotes-title" />
        <ul className="grid-3 clean-list">
          {testimonials.map((t) => (
            <li key={t.name} className="quote-card">
              <blockquote>“{t.quote}”</blockquote>
              {t.result && <p className="margin-note">{t.result}</p>}
              <p className="small" style={{ margin: 0 }}>
                <strong>{t.name}</strong>, {t.role}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
