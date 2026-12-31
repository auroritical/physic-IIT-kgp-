import type { Metadata } from "next";
import { LinkList } from "@/components/ui";
import { searchIndex } from "@/content/site";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw ?? "").trim().slice(0, 100);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = !words.length ? [] : searchIndex.map((e) => {
    const title = e.title.toLowerCase(), all = `${title} ${e.trail} ${e.intro} ${e.text}`.toLowerCase();
    return { e, score: words.every((w) => all.includes(w)) ? 1 + words.filter((w) => title.includes(w)).length * 5 : 0 };
  }).filter((x) => x.score).sort((a, b) => b.score - a.score).map((x) => x.e);
  return <div className="wrap inner"><header className="page-head"><h1>Search</h1>
    <form action="/search" className="search-form large" role="search"><label className="sr-only" htmlFor="q">Search this site</label><input id="q" name="q" type="search" defaultValue={q} required /><button>Search</button></form></header>
    <div className="content">{q && <p>{results.length ? `${results.length} ${results.length === 1 ? "page matches" : "pages match"} “${q}”.` : `No pages match “${q}”. Try a shorter or more general term.`}</p>}
      <LinkList items={results.map((r) => ({ label: r.title, href: r.path, note: r.trail ? `${r.trail}. ${r.intro}` : r.intro }))} /></div></div>;
}
