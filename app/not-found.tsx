import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { PageHero } from "@/components/site/sections";

export default function NotFound() {
  return (
    <PageShell>
      <PageHero
        title="The trail ((went cold))"
        intro="This page isn’t here. It may have moved when we rebuilt the site. These are good places to pick the scent back up."
        eyebrow="404"
        aside="Even foxes get lost sometimes."
      >
        <div className="btn-row">
          <Link href="/" className="btn">
            Back to the homepage
          </Link>
          <Link href="/whats-included" className="btn btn--ghost">
            What’s included
          </Link>
          <Link href="/resources" className="text-link">
            Resources
          </Link>
        </div>
      </PageHero>
    </PageShell>
  );
}
