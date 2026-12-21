import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, LinkCards, PageHero, SectionHead } from "@/components/site/sections";
import { TentIcon } from "@/components/site/art";
import { workshops } from "@/lib/workshops";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Workshops: sales, and AI for teams",
  "Hands-on workshops from EchelonFox for small teams: a practical sales workshop, and AI for teams. Online or in person, built around your real work.",
  "/workshops",
);

export default function Workshops() {
  return (
    <PageShell>
      <PageHero
        title="Workshops ((round the fire))"
        intro="Half-day and full-day sessions for small teams. Practical, friendly and built around your real work, so everyone leaves with something they’ll use."
        eyebrow="Workshops"
        trail={[["Workshops"]]}
        aside="Snacks are your department. Notes are ours."
      />
      <section className="section" aria-labelledby="ws-title">
        <div className="container">
          <SectionHead eyebrow="Two to choose from" title="Pick a ((session))" id="ws-title" />
          <LinkCards
            items={workshops.map((w) => ({
              href: `/workshops/${w.slug}`,
              title: w.name,
              body: w.short,
              pastel: w.color,
              icon: <TentIcon className="notebook__icon" />,
            }))}
          />
        </div>
      </section>
      <Aside>Every workshop is shaped around your questionnaire. No two are quite the same.</Aside>
      <ClosingCta variant="custom" note="Tell us about your team and we’ll suggest a format and some dates." />
    </PageShell>
  );
}
