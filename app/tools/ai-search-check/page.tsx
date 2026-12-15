import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import AiSearchCheck from "@/components/site/AiSearchCheck";
import { ClosingCta, PageHero } from "@/components/site/sections";
import { ServiceIcon } from "@/components/site/art";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Free AI search check",
  "A free five-minute self-check: how likely are ChatGPT, Perplexity and Google’s AI to find and mention your business? Get a score and clear fixes.",
  "/tools/ai-search-check",
);

export default function AiSearchCheckPage() {
  return (
    <PageShell>
      <PageHero
        title="Will AI ((mention you))?"
        intro="Answer ten quick questions about your website and reputation. You’ll get a score and a short list of fixes. Nothing is sent anywhere."
        eyebrow="Free tool · AI search check"
        trail={[["Tools", "/tools"], ["AI search check"]]}
        pastel="lilac"
        art={<ServiceIcon name="sparkle" />}
        aside="Honest answers get the most useful results."
      />
      <section className="section">
        <div className="container">
          <AiSearchCheck />
          <p style={{ marginTop: "2rem" }}>
            Want the full story? Read about our <Link className="text-link" href="/whats-included/ai-search">AI search service</Link>.
          </p>
        </div>
      </section>
      <ClosingCta />
    </PageShell>
  );
}
