import Link from "next/link";
import { childLinks, type NavLink, type Page, type Resolved } from "@/content/site";

function SideNav({ parent, base, path }: { parent: Page; base: string; path: string }) {
  return <ul>{parent.self && <li><Link href={base} aria-current={path === base ? "page" : undefined}>{parent.self}</Link></li>}
    {parent.children!.map((x) => {
      const href = `${base}/${x.slug}`, inside = path === href || path.startsWith(href + "/");
      return <li key={href}><Link href={href} className={inside ? "inside" : ""} aria-current={path === href && !x.self ? "page" : undefined}>{x.title}</Link>{inside && x.children && <SideNav parent={x} base={href} path={path} />}</li>;
    })}</ul>;
}
// Every inner page uses this frame: breadcrumb, title, content, and the section menu on the right.
export default function Shell({ current, title, intro, trail, path, children }: { current: Resolved; title?: string; intro?: string; trail?: NavLink[]; path?: string; children: React.ReactNode }) {
  const { page, section } = current, base = `/${section.slug}`, crumbs = trail ?? current.trail;
  return <div className="wrap inner">
    <header className="page-head"><nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/">Home</Link></li>{crumbs.map((t) => <li key={t.path}><Link href={t.path}>{t.title}</Link></li>)}</ol></nav>
      <h1>{title ?? page.heading ?? page.title}</h1><p>{intro ?? page.intro}</p></header>
    <div className={section.children ? "with-side" : ""}><div className="content">{children}</div>
      {section.children && <nav className="side" aria-label={`${section.title} section`}><Link className="side-title" href={base}>{section.title}</Link><SideNav parent={section} base={base} path={path ?? current.path} /></nav>}
    </div></div>;
}
export { childLinks };
