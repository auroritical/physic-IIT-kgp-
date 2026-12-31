"use client";
import Link from "next/link";
import { useId, useState } from "react";
import type { Faculty } from "@/content/people";
import { ImagePlaceholder } from "./basics";
import { Icon } from "./icons";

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

const tabs = ["All", "Professor", "Associate Professor", "Assistant Professor", "Other Appointments"];
export function FacultyDirectory({ people }: { people: Faculty[] }) {
  const [tab, setTab] = useState("All");
  const rows = people.filter((x) => tab === "All" || x.designation === tab || (tab === "Other Appointments" && !tabs.includes(x.designation)));
  return <><div className="tabs" role="group" aria-label="Show faculty by designation">{tabs.map((t) => <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}</div>
    <p className="sr-only" role="status">{rows.length} faculty members</p>
    <ul className="cards faculty">{rows.map((x) => <li key={x.slug}><Link href={`/people/faculty/${x.slug}`} tabIndex={-1} aria-hidden="true"><ImagePlaceholder label={x.name} className="portrait" /></Link><h2><Link href={`/people/faculty/${x.slug}`}>{x.name}</Link></h2>
      <p className="rank">{x.designation}{x.position && <><br />{x.position}</>}</p>
      <p className="meta"><Icon name="mail" /><a href={`mailto:${x.email}`}>{x.email}</a></p>{x.office && <p className="meta"><Icon name="pin" />{x.office}</p>}{x.phone && <p className="meta"><Icon name="phone" />{x.phone}</p>}
      <p className="meta"><Icon name="link" /><a href={x.website ?? x.official}>Website</a>{x.scholar && <><span aria-hidden="true">|</span><Icon name="scholar" /><a href={x.scholar}>Google Scholar</a></>}</p></li>)}</ul></>;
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

export function StudentDirectory({ people, groups, label }: { people: { name: string; roll: string; group: string }[]; groups: string[]; label: string }) {
  const [q, setQ] = useState(""), [group, setGroup] = useState("");
  const rows = people.filter((x) => has(`${x.name} ${x.roll}`, q) && (!group || x.group === group));
  const { page, pages, go, shown } = usePages(rows, 20);
  return <><div className="filters"><Text label="Search by name or roll number" value={q} onChange={(v) => { setQ(v); go(1); }} /><Select label={label} value={group} options={groups} onChange={(v) => { setGroup(v); go(1); }} /></div>
    <Count n={rows.length} one="student" many="students" />
    {shown.length > 0 && <div className="table-wrap"><table><thead><tr><th>Name</th><th>Roll number</th><th>{label}</th></tr></thead><tbody>{shown.map((x) => <tr key={x.name}><td>{x.name}</td><td>{x.roll}</td><td>{x.group}</td></tr>)}</tbody></table></div>}
    <Pager page={page} pages={pages} go={go} /></>;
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
    <ul className="news-cards">{shown.map((x) => <li key={x.slug}><Link href={`/news-events/news/${x.slug}`}><ImagePlaceholder label="News photograph" /><p className="date">{x.date}</p><h2>{x.title}</h2></Link><p>{x.summary}</p></li>)}</ul>
    <Pager page={page} pages={pages} go={go} /></>;
}
