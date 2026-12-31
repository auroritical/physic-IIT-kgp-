import Link from "next/link";
import { type NavLink, type Page, type Resolved } from "@/content/site";
import { ImagePlaceholder } from "./basics";
import SideNav, { type Node } from "./SideNav";

const toNode = (pg: Page, base: string): Node => ({ title: pg.title, path: `${base}/${pg.slug}`, children: pg.children?.map((c) => toNode(c, `${base}/${pg.slug}`)) });
type Props = { current: Resolved; title?: string; intro?: string; trail?: NavLink[]; path?: string; banner?: string | false; children: React.ReactNode };

// Every inner page uses this frame: breadcrumb, brown title strip, header picture, content, and the section menu on the right.
export default function Shell({ current, title, intro, trail, path, banner, children }: Props) {
  const { page, section } = current, at = path ?? current.path, first = page.blocks[0];
  const main = page === section && !path, picture = banner ?? (first?.t === "image" ? first.text : page.title);
  const name = title ?? page.heading ?? page.title, lead = intro ?? page.intro, newsy = main && section.slug === "news-events";
  return <>
    <nav aria-label="Breadcrumb" className="crumbs wrap"><ol><li><Link href="/">Home</Link></li>{(trail ?? current.trail).map((t) => <li key={t.path}><Link href={t.path}>{t.title}</Link></li>)}<li aria-current="page">{name}</li></ol></nav>
    {newsy ? <div className="news-hero"><div className="wrap"><div><h1>{name}</h1><p>{lead}</p></div><ImagePlaceholder label={String(picture)} /></div></div>
      : <><div className="strip"><div className="wrap"><h1>{name}</h1></div></div>{picture && <ImagePlaceholder label={picture} className={`banner${main ? " tall" : ""}`} />}</>}
    <div className={`wrap inner${section.children ? " with-side" : ""}${at.startsWith("/student-life/physoc") ? " physoc-theme" : ""}`}>
      <div className="content">{!newsy && <p className="lead">{lead}</p>}{children}</div>
      {section.children && <SideNav key={at} root={toNode(section, "")} path={at} />}
    </div></>;
}
