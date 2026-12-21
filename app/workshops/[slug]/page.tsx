import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/site/PageShell";
import { Aside, ClosingCta, FaqSchema, Faqs, PageHero, SectionHead } from "@/components/site/sections";
import { PencilArrow, TentIcon, Tick } from "@/components/site/art";
import { workshops } from "@/lib/workshops";
import { BOOK_CALL } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return workshops.map((w) => ({ slug: w.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = workshops.find((x) => x.slug === slug);
  return w ? pageMetadata(w.metaTitle, w.metaDescription, `/workshops/${w.slug}`) : {};
}

export default async function WorkshopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = workshops.find((x) => x.slug === slug);
  if (!w) notFound();
  return (
    <PageShell>
      <div data-pastel={w.color}>
        <PageHero
          title={w.title}
          intro={w.intro}
          eyebrow={w.name}
          aside={w.aside}
          pastel={w.color}
          trail={[["Workshops", "/workshops"], [w.name]]}
          art={<TentIcon />}
        >
          <div className="btn-row">
            <Link className="btn" href={BOOK_CALL.href}>
              Ask about dates
            </Link>
            <PencilArrow label="no obligation" flip />
          </div>
        </PageHero>

        <section className="section" aria-labelledby="who-title">
          <div className="container split">
            <div>
              <p className="eyebrow">Who it’s for</p>
              <h2 className="h2" id="who-title">
                Made for you if…
              </h2>
              <ul className="signs">
                {w.forWho.map((f) => (
                  <li key={f}>
                    <Tick />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card card--pastel">
              <h3>The format</h3>
              <dl style={{ margin: 0, display: "grid", gap: "0.8rem" }}>
                {w.format.map((f) => (
                  <div key={f.label}>
                    <dt className="label">{f.label}</dt>
                    <dd style={{ margin: 0, fontWeight: 600 }}>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="section section--pastel" aria-labelledby="agenda-title">
          <div className="container">
            <SectionHead eyebrow="The agenda" title="How the ((day)) runs" id="agenda-title" />
            <ol className="included">
              {w.agenda.map((a) => (
                <li key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Aside>What goes home in everyone’s bag:</Aside>

        <section className="section section--tight" aria-labelledby="take-title">
          <div className="container container--narrow">
            <h2 className="h3" id="take-title">
              Takeaways
            </h2>
            <ul className="signs">
              {w.takeaways.map((t) => (
                <li key={t}>
                  <Tick />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-title">
          <div className="container container--narrow">
            <SectionHead eyebrow="FAQs" title="Before you ((sign up))" id="faq-title" />
            <Faqs items={w.faqs} />
          </div>
          <FaqSchema items={w.faqs} />
        </section>
      </div>
      <ClosingCta variant="custom" note="Tell us your team size and what you’d like to get better at." />
    </PageShell>
  );
}
