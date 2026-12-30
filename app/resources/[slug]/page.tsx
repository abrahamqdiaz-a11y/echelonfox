import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/site/PageShell";
import { ClosingCta, PageHero } from "@/components/site/sections";
import { articles, CATEGORY_LABELS } from "@/lib/articles";
import { SITE } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return a ? pageMetadata(a.title, a.excerpt, `/resources/${a.slug}`) : {};
}

const fmt = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const related = articles.filter((x) => x.category === a.category && x.slug !== a.slug).slice(0, 1);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    author: { "@type": "Person", name: SITE.articleAuthor },
    publisher: { "@type": "Organization", name: SITE.publicName, url: SITE.url },
    mainEntityOfPage: `${SITE.url}/resources/${a.slug}`,
  };
  return (
    <PageShell>
      <PageHero
        title={a.title}
        eyebrow={`${CATEGORY_LABELS[a.category]} · ${a.readMinutes} min read`}
        trail={[["Resources", "/resources"], [CATEGORY_LABELS[a.category]]]}
      >
        <p className="small" style={{ margin: 0, opacity: 0.9 }}>
          By {SITE.articleAuthor} · <time dateTime={a.date}>{fmt(a.date)}</time>
        </p>
      </PageHero>
      <article className="section">
        <div className="container container--narrow prose">
          <p className="lead">{a.excerpt}</p>
          {a.body.map((b, i) => {
            if (b.type === "h2") return <h2 key={i}>{b.text}</h2>;
            if (b.type === "list")
              return (
                <ul key={i}>
                  {b.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              );
            if (b.type === "note")
              return (
                <p key={i} className="margin-note">
                  {b.text}
                </p>
              );
            return <p key={i}>{b.text}</p>;
          })}
          <hr style={{ border: 0, borderTop: "2px dashed var(--rule)", margin: "3rem 0 1.5rem" }} />
          <p>
            More on {CATEGORY_LABELS[a.category].toLowerCase()}:{" "}
            {related.map((r) => (
              <Link key={r.slug} href={`/resources/${r.slug}`}>
                {r.title}
              </Link>
            ))}
            {related.length === 0 && <Link href="/resources">all resources</Link>}. Or get new articles by email with{" "}
            <Link href="/newsletter">Field Notes</Link>.
          </p>
        </div>
      </article>
      <ClosingCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </PageShell>
  );
}
