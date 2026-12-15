import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, LinkCards, PageHero, SectionHead } from "@/components/site/sections";
import { ServiceIcon } from "@/components/site/art";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Free marketing tools",
  "Free tools from EchelonFox. Start with the AI search check: ten questions to see how ready your business is to show up in AI answers.",
  "/tools",
);

export default function Tools() {
  return (
    <PageShell>
      <PageHero
        title="Tools in ((the shed))"
        intro="Free, quick and useful. No email address needed to use them."
        eyebrow="Tools"
        trail={[["Tools"]]}
        aside="More tools are being whittled as we speak."
      />
      <section className="section" aria-labelledby="tools-title">
        <div className="container">
          <SectionHead eyebrow="Free" title="Try ((one))" id="tools-title" />
          <LinkCards
            items={[
              {
                href: "/tools/ai-search-check",
                title: "AI search check",
                body: "Ten quick questions about your website and reputation. Get a score and a short list of fixes to help you show up in AI answers.",
                pill: "5 minutes",
                pastel: "lilac",
                icon: <ServiceIcon name="sparkle" className="notebook__icon" />,
              },
            ]}
          />
        </div>
      </section>
      <Aside>Got an idea for a tool you wish existed? Tell us. We like a project.</Aside>
      <ClosingCta />
    </PageShell>
  );
}
