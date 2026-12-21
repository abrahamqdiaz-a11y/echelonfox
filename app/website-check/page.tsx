import PageShell from "@/components/site/PageShell";
import WebsiteCheck from "@/components/site/WebsiteCheck";
import { ClosingCta, PageHero } from "@/components/site/sections";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Free 2-minute website check",
  "Answer six quick questions and get a score out of 100, plus the three biggest gaps on your website and one plain tip for each. No email needed.",
  "/website-check",
);

export default function WebsiteCheckPage() {
  return (
    <PageShell>
      <PageHero
        title="The ((2-minute)) website check"
        intro="Six quick questions. You get a score out of 100 and the three biggest gaps, with one plain tip for each. No email needed."
        eyebrow="Free check"
        trail={[["Free 2-minute website check"]]}
        aside="Foxy scores it right here in your browser."
      />
      <section className="section" aria-label="The website check">
        <div className="container container--narrow">
          <div className="form-card">
            <WebsiteCheck />
          </div>
        </div>
      </section>
      <ClosingCta />
    </PageShell>
  );
}
