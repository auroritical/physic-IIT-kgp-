import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/ui";
import { allPages, findPage, type Page } from "@/content/site";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => allPages.map((x) => ({ slug: x.path.slice(1).split("/") }));
const resolve = async (params: Props["params"]) => findPage("/" + (await params).slug.join("/"));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const parent = r.trail.at(-1);
  return { title: r.trail.length > 1 ? `${r.page.title}, ${parent!.title}` : r.page.title, description: r.page.intro, alternates: { canonical: r.path } };
}

function SideNav({ items, base, path }: { items: Page[]; base: string; path: string }) {
  return <ul>{items.map((x) => {
    const href = `${base}/${x.slug}`;
    const inside = path === href || path.startsWith(href + "/");
    return <li key={href}><Link href={href} aria-current={path === href ? "page" : undefined}>{x.title}</Link>{inside && x.children && <SideNav items={x.children} base={href} path={path} />}</li>;
  })}</ul>;
}

export default async function InnerPage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  return <div className="wrap inner">
    <header className="page-head"><nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/">Home</Link></li>{r.trail.map((t) => <li key={t.path}><Link href={t.path}>{t.title}</Link></li>)}</ol></nav>
      <h1>{r.page.title}</h1><p>{r.page.intro}</p></header>
    <div className={r.section.children ? "with-side" : ""}><div className="content"><Blocks current={r} /></div>
      {r.section.children && <nav className="side" aria-label={`${r.section.title} section`}><Link className="side-title" href={`/${r.section.slug}`} aria-current={r.page === r.section ? "page" : undefined}>{r.section.title}</Link><SideNav items={r.section.children} base={`/${r.section.slug}`} path={r.path} /></nav>}
    </div></div>;
}
