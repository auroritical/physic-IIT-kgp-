"use client";
import Link from "next/link";
import { useId, useState } from "react";
import type { Faculty } from "@/content/people";
import { ImagePlaceholder } from "./basics";

const has = (text: string, q: string) => q.toLowerCase().split(/\s+/).filter(Boolean).every((x) => text.toLowerCase().includes(x));

function Text({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = useId();
  return <div className="field"><label htmlFor={id}>{label}</label><input id={id} type="search" value={value} onChange={(e) => onChange(e.target.value)} /></div>;
}
function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  const id = useId();
  return <div className="field"><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={(e) => onChange(e.target.value)}><option value="">All</option>{options.map((o) => <option key={o}>{o}</option>)}</select></div>;
}
const Count = ({ n, one, many }: { n: number; one: string; many: string }) => <p className="note count" role="status">{n ? `${n} ${n === 1 ? one : many}` : `No ${many} match. Clear a filter or try another word.`}</p>;

function Pager({ page, pages, go }: { page: number; pages: number; go: (n: number) => void }) {
  if (pages < 2) return null;
  return <nav className="pager" aria-label="Pages"><button disabled={page === 1} onClick={() => go(page - 1)}>Previous</button>
    {Array.from({ length: pages }, (_, i) => i + 1).map((i) => <button key={i} aria-label={`Page ${i}`} aria-current={i === page ? "page" : undefined} onClick={() => go(i)}>{i}</button>)}
    <button disabled={page === pages} onClick={() => go(page + 1)}>Next</button></nav>;
}
function usePages<T>(rows: T[], size: number) {
  const [wanted, go] = useState(1);
  const pages = Math.max(1, Math.ceil(rows.length / size)), page = Math.min(wanted, pages);
  return { page, pages, go, shown: rows.slice((page - 1) * size, page * size) };
}

export function FacultyDirectory({ people }: { people: Faculty[] }) {
  const [q, setQ] = useState(""), [rank, setRank] = useState(""), [area, setArea] = useState("");
  const ranks = [...new Set(people.flatMap((x) => x.designation ?? []))].sort(), areas = [...new Set(people.flatMap((x) => x.interests))].sort();
  const rows = people.filter((x) => has(`${x.name} ${x.designation ?? ""} ${x.position ?? ""} ${x.interests.join(" ")}`, q) && (!rank || x.designation === rank) && (!area || x.interests.includes(area)));
  return <><div className="filters"><Text label="Search faculty" value={q} onChange={setQ} /><Select label="Designation" value={rank} options={ranks} onChange={setRank} /><Select label="Research area" value={area} options={areas} onChange={setArea} /></div>
    <Count n={rows.length} one="faculty member" many="faculty members" />
    <ul className="cards">{rows.map((x) => <li key={x.slug}><ImagePlaceholder label={x.name} className="portrait" /><h2><Link href={`/people/faculty/${x.slug}`}>{x.name}</Link></h2>
      {x.position && <p><strong>{x.position}</strong></p>}<p>{x.designation ?? "Designation to be added"}</p>{x.interests.length > 0 && <p className="note">{x.interests.join(", ")}</p>}
      {x.email && <p><a href={`mailto:${x.email}`}>{x.email}</a></p>}<p><a href={x.official}>Official page</a></p></li>)}</ul></>;
}

export function ScholarDirectory({ people }: { people: { name: string; email: string; area: string; supervisor: string }[] }) {
  const [q, setQ] = useState(""), [area, setArea] = useState(""), [sup, setSup] = useState("");
  const rows = people.filter((x) => has(`${x.name} ${x.area} ${x.supervisor}`, q) && (!area || x.area === area) && (!sup || x.supervisor === sup));
  const { page, pages, go, shown } = usePages(rows, 20);
  const set = (f: (v: string) => void) => (v: string) => { f(v); go(1); };
  return <><div className="filters"><Text label="Search scholars" value={q} onChange={set(setQ)} /><Select label="Research area" value={area} options={[...new Set(people.map((x) => x.area))].sort()} onChange={set(setArea)} /><Select label="Supervisor" value={sup} options={[...new Set(people.map((x) => x.supervisor))].sort()} onChange={set(setSup)} /></div>
    <Count n={rows.length} one="research scholar" many="research scholars" />
    {shown.length > 0 && <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Research area</th><th>Supervisor</th></tr></thead><tbody>{shown.map((x) => <tr key={x.name}><td>{x.name}</td><td>{x.email}</td><td>{x.area}</td><td>{x.supervisor}</td></tr>)}</tbody></table></div>}
    <Pager page={page} pages={pages} go={go} /></>;
}

export function StudentDirectory({ people, groups, label }: { people: { name: string; group: string; programme: string }[]; groups: string[]; label: string }) {
  const [q, setQ] = useState(""), [group, setGroup] = useState("");
  const rows = people.filter((x) => has(`${x.name} ${x.programme}`, q) && (!group || x.group === group));
  return <><div className="filters"><Text label="Search students" value={q} onChange={setQ} /><Select label={label} value={group} options={groups} onChange={setGroup} /></div>
    <Count n={rows.length} one="student" many="students" />
    {groups.map((g) => { const r = rows.filter((x) => x.group === g); return r.length > 0 && <section key={g} className="group"><h2>{g}</h2><ul className="cards small">{r.map((x) => <li key={x.name}><ImagePlaceholder label={x.name} className="portrait" /><h3>{x.name}</h3><p className="note">{x.programme}</p></li>)}</ul></section>; })}</>;
}

export function PaperList({ papers }: { papers: { year: number; title: string; authors: string; journal: string; faculty: string; doi: string }[] }) {
  const [title, setTitle] = useState(""), [author, setAuthor] = useState(""), [year, setYear] = useState(""), [who, setWho] = useState("");
  const years = [...new Set(papers.map((x) => x.year))].sort((a, b) => b - a);
  const rows = papers.filter((x) => has(x.title, title) && has(x.authors, author) && (!year || x.year === +year) && (!who || x.faculty === who));
  return <><div className="filters"><Text label="Search by title" value={title} onChange={setTitle} /><Text label="Search by author" value={author} onChange={setAuthor} /><Select label="Year" value={year} options={years.map(String)} onChange={setYear} /><Select label="Faculty member" value={who} options={[...new Set(papers.map((x) => x.faculty))].sort()} onChange={setWho} /></div>
    <Count n={rows.length} one="paper" many="papers" />
    {years.map((y) => { const r = rows.filter((x) => x.year === y); return r.length > 0 && <section key={y} className="group"><h2>{y}</h2><ul className="papers">{r.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.authors}</p><p className="note">{x.journal}. {x.faculty}. {x.doi ? <a href={x.doi}>Read the paper</a> : "DOI to be added"}</p></li>)}</ul></section>; })}</>;
}

export function NewsList({ items, categories }: { items: { slug: string; title: string; category: string; date: string; summary: string }[]; categories: string[] }) {
  const [q, setQ] = useState(""), [cat, setCat] = useState("");
  const rows = items.filter((x) => has(`${x.title} ${x.summary}`, q) && (!cat || x.category === cat));
  const { page, pages, go, shown } = usePages(rows, 6);
  return <><div className="filters"><Text label="Search news" value={q} onChange={(v) => { setQ(v); go(1); }} /><Select label="Category" value={cat} options={categories} onChange={(v) => { setCat(v); go(1); }} /></div>
    <Count n={rows.length} one="story" many="stories" />
    <ul className="news-list">{shown.map((x) => <li key={x.slug}><ImagePlaceholder label="News photograph" /><div><p className="note">{x.date}. {x.category}</p><h2><Link href={`/news-events/news/${x.slug}`}>{x.title}</Link></h2><p>{x.summary}</p></div></li>)}</ul>
    <Pager page={page} pages={pages} go={go} /></>;
}
