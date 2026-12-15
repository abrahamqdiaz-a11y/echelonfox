import PageShell from "@/components/site/PageShell";
import ResourceList from "@/components/site/ResourceList";
import { Aside, ClosingCta, LinkCards, PageHero, SectionHead } from "@/components/site/sections";
import { BookIcon } from "@/components/site/art";
import { categoryList, resourceCards } from "@/lib/resources";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Resources: practical marketing articles",
  "Practical articles on lead generation, email, copywriting, sales and AI from the EchelonFox team. Filter by topic and pick something useful.",
  "/resources",
);

export default function Resources() {
  return (
    <PageShell>
      <PageHero
        title="Notes from ((the trail))"
        intro="Practical articles on lead generation, email, copywriting, sales and AI. Short enough to finish, useful enough to act on."
        eyebrow="Resources"
        trail={[["Resources"]]}
        aside="Pick a topic. Pour a tea."
      />
      <section className="section" aria-labelledby="articles-title">
        <div className="container">
          <SectionHead eyebrow="Articles" title="Filter by ((topic))" id="articles-title" />
          <ResourceList items={resourceCards} categories={categoryList} />
        </div>
      </section>

      <Aside align="left">Thinking about senior marketing help? Start here.</Aside>

      <section className="section section--paper" aria-labelledby="guides-title">
        <div className="container">
          <SectionHead eyebrow="Guides" title="The fractional ((CMO)) guide" id="guides-title" />
          <LinkCards
            items={[
              { href: "/fractional-cmo", title: "What a fractional CMO does", body: "When part-time senior marketing help makes sense, and when it doesn’t.", pastel: "peach", icon: <BookIcon className="notebook__icon" /> },
              { href: "/fractional-cmo/cost", title: "What it costs", body: "The common pricing models, what drives the number and how to compare options.", pastel: "mint", icon: <BookIcon className="notebook__icon" /> },
              { href: "/fractional-cmo/first-90-days", title: "The first 90 days", body: "What a good first three months looks like, week by week.", pastel: "sky", icon: <BookIcon className="notebook__icon" /> },
            ]}
          />
        </div>
      </section>
      <ClosingCta />
    </PageShell>
  );
}
