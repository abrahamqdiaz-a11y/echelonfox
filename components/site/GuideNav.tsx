import Link from "next/link";

const pages = [
  ["/fractional-cmo", "The guide"],
  ["/fractional-cmo/cost", "What it costs"],
  ["/fractional-cmo/first-90-days", "The first 90 days"],
] as const;

export default function GuideNav({ current }: { current: string }) {
  return (
    <nav aria-label="Fractional CMO guide" className="chips" style={{ marginBottom: 0 }}>
      {pages.map(([href, label]) => (
        <Link key={href} href={href} className="chip" aria-current={href === current ? "page" : undefined} style={href === current ? { background: "var(--navy)", color: "var(--cream)" } : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
