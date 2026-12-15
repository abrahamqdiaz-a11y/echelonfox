import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, PageHero, SectionHead } from "@/components/site/sections";
import { Tick } from "@/components/site/art";
import { publishedCases } from "@/lib/work-data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Results: field reports from client work",
  "What clients asked EchelonFox for, what we found once we looked closer, and what we built. Facts only, with no made-up numbers.",
  "/results",
);

/** Strip the ==emphasis== markers used in work-data and render them as highlights. */
function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/(==[^=]+==)/g).map((p, i) =>
        p.startsWith("==") ? (
          <mark key={i} style={{ background: "var(--butter)", padding: "0 0.15em", color: "inherit" }}>
            {p.slice(2, -2)}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

const pastels = ["peach", "mint", "sky", "lilac"] as const;

export default function Results() {
  return (
    <PageShell>
      <PageHero
        title="Field reports, ((not fairy tales))"
        intro="Every project starts with what the client asked for. The interesting part is usually what we found once we looked closer."
        eyebrow="Results"
        trail={[["Results"]]}
        aside="Numbers go up here only when the client’s own data backs them."
      />

      <section className="section" aria-labelledby="cases-title">
        <div className="container">
          <SectionHead
            eyebrow="From the notebook"
            title="What they asked for, and ((what we found))"
            intro="Clients are described by type until they’ve said we can name them."
            id="cases-title"
          />
          <div style={{ display: "grid", gap: "2.5rem" }}>
            {publishedCases.map((c, i) => (
              <article key={c.slug} id={c.slug} className="card card--pastel" data-pastel={pastels[i % pastels.length]}>
                <span className="pill">{c.descriptor}</span>
                <h3 style={{ fontSize: "clamp(1.6rem, 1.3rem + 1vw, 2.2rem)" }}>{c.title}</h3>
                <div className="grid-2" style={{ marginTop: "1.5rem" }}>
                  <div>
                    <p className="label">They asked for</p>
                    <p>{c.askedFor}</p>
                    <p className="label">What we found</p>
                    <ul className="signs" style={{ marginTop: "0.5rem" }}>
                      {c.found.map((f) => (
                        <li key={f}>
                          <Tick />
                          <span>
                            <Marked text={f} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="label">What we built</p>
                    <ul style={{ paddingLeft: "1.2rem", marginTop: "0.5rem" }}>
                      {c.built.map((b) => (
                        <li key={b} style={{ marginBottom: "0.4rem" }}>
                          {b}
                        </li>
                      ))}
                    </ul>
                    {c.outcome && (
                      <>
                        <p className="label">Where it landed</p>
                        <p>{c.outcome}</p>
                      </>
                    )}
                    {c.takeaway && <p className="margin-note">{c.takeaway}</p>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Aside>More reports are on their way. We only post what we can stand behind.</Aside>

      <ClosingCta note="Tell us what you’d ask for. We’ll tell you what we’d look at first." />
    </PageShell>
  );
}
