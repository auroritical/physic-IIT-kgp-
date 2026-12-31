"use client";
import { useSearchParams } from "next/navigation";
import { LinkList } from "./basics";

type Entry = { path: string; title: string; intro: string; trail: string; text: string };
export default function SearchResults({ index }: { index: Entry[] }) {
  const q = (useSearchParams().get("q") ?? "").trim().slice(0, 100);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = !words.length ? [] : index.map((e) => {
    const title = e.title.toLowerCase(), all = `${title} ${e.trail} ${e.intro} ${e.text}`.toLowerCase();
    return { e, score: words.every((w) => all.includes(w)) ? 1 + words.filter((w) => title.includes(w)).length * 5 : 0 };
  }).filter((x) => x.score).sort((a, b) => b.score - a.score).map((x) => x.e);
  return <><header className="page-head"><h1>Search</h1>
    <form action="/search/" className="search-form large" role="search"><label className="sr-only" htmlFor="q">Search this site</label><input id="q" name="q" type="search" defaultValue={q} key={q} required /><button>Search</button></form></header>
    <div className="content">{q && <p role="status">{results.length ? `${results.length} ${results.length === 1 ? "page matches" : "pages match"} “${q}”.` : `No pages match “${q}”. Try a shorter or more general term.`}</p>}
      <LinkList items={results.map((r) => ({ label: r.title, href: r.path, note: r.trail ? `${r.trail}. ${r.intro}` : r.intro }))} /></div></>;
}
