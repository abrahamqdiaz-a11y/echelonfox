"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import Arrow from "./Arrow";

export type ResourceCard = {
  href: string;
  title: string;
  excerpt: string;
  category: string;
  categoryLabel: string;
  date: string;
  readMinutes: number;
};

const pastelFor: Record<string, string> = {
  "lead-generation": "mint",
  email: "sky",
  copywriting: "butter",
  sales: "peach",
  ai: "lilac",
};

function subscribe(cb: () => void) {
  window.addEventListener("topicchange", cb);
  window.addEventListener("popstate", cb);
  return () => {
    window.removeEventListener("topicchange", cb);
    window.removeEventListener("popstate", cb);
  };
}
const readTopic = () => new URLSearchParams(window.location.search).get("topic") ?? "all";

export default function ResourceList({ items, categories }: { items: ResourceCard[]; categories: [string, string][] }) {
  // The chosen topic lives in the URL (?topic=email), so filtered views can be linked.
  const raw = useSyncExternalStore(subscribe, readTopic, () => "all");
  const topic = categories.some(([k]) => k === raw) ? raw : "all";
  const choose = (t: string) => {
    const url = new URL(window.location.href);
    if (t === "all") url.searchParams.delete("topic");
    else url.searchParams.set("topic", t);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event("topicchange"));
  };
  const shown = topic === "all" ? items : items.filter((i) => i.category === topic);
  return (
    <>
      <div className="chips" role="group" aria-label="Filter articles by topic">
        <button type="button" className="chip" aria-pressed={topic === "all"} onClick={() => choose("all")}>
          Everything
        </button>
        {categories.map(([key, label]) => (
          <button key={key} type="button" className="chip" aria-pressed={topic === key} onClick={() => choose(key)}>
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} articles
      </p>
      <ul className="grid-3 clean-list">
        {shown.map((a) => (
          <li key={a.href} style={{ display: "flex" }}>
            <Link href={a.href} className="card card--pastel" data-pastel={pastelFor[a.category] ?? "sand"} style={{ width: "100%" }}>
              <span className="pill" style={{ alignSelf: "flex-start" }}>
                {a.categoryLabel}
              </span>
              <h3>{a.title}</h3>
              <p className="muted">{a.excerpt}</p>
              <span className="card__more">
                {a.readMinutes} min read <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
