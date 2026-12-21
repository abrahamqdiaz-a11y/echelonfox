import PageShell from "@/components/site/PageShell";
import AuditForm from "@/components/site/AuditForm";
import { PageHero } from "@/components/site/sections";
import { CaseFile, FacebookAudit } from "@/components/site/offer";
import { Tick } from "@/components/site/art";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Free website audit: find where your customers go",
  "Ask for Foxy’s free investigation. We check your traffic, test your site like a customer would and show you where people leave. No logins, no call required.",
  "/audit",
);

const checks = [
  "Your traffic: roughly how many people visit each month",
  "Your site, tested like a customer would: on a phone, after hours",
  "What happens when someone calls and nobody answers",
  "Where people leave without getting in touch",
];

export default function Audit() {
  return (
    <PageShell>
      <PageHero
        title="Foxy’s ((free)) investigation"
        intro="Find out where your customers go. Free, no logins needed, and no call required."
        eyebrow="Free audit"
        trail={[["Free audit"]]}
      />

      <section className="section" aria-labelledby="form-title">
        <div className="container split audit-layout">
          <div className="form-card">
            <h2 className="h3" id="form-title" style={{ marginTop: 0 }}>
              Tell us where to look
            </h2>
            <AuditForm />
            <p style={{ marginTop: "1.4rem" }}>
              <FacebookAudit />
            </p>
          </div>
          <div>
            <h2 className="h3" style={{ marginTop: 0 }}>
              What we check
            </h2>
            <ul className="signs">
              {checks.map((c) => (
                <li key={c}>
                  <Tick />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <p className="muted">Abe sends your audit within 2 business days. You decide what happens next.</p>
            <div style={{ marginTop: "2rem" }}>
              <CaseFile />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
