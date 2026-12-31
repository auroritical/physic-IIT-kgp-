import Link from "next/link";
import { physoc } from "@/content/facts";
import { site } from "@/content/site";
import { Contact } from "./ui";

export default function Footer() {
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-top"><div><p className="footer-name">Department of Physics</p><Contact /></div>
      <div className="footer-links">{site.filter((s) => s.children && s.slug !== "people").map((s) => <nav key={s.slug} aria-label={s.title}><h2><Link href={`/${s.slug}`}>{s.title}</Link></h2><ul>{s.children!.map((c) => <li key={c.slug}><Link href={`/${s.slug}/${c.slug}`}>{c.title}</Link></li>)}</ul></nav>)}
        <nav aria-label="Connect"><h2>Connect</h2><ul><li><a href="https://www.iitkgp.ac.in/">IIT Kharagpur website</a></li>{physoc.social.map((x) => <li key={x.href}><a href={x.href}>PhySoc on {x.label}</a></li>)}<li><Link href="/people">People</Link></li><li><Link href="/support">Support Our Department</Link></li></ul></nav></div>
    </div>
    <p className="copyright">© {new Date().getFullYear()} Department of Physics, Indian Institute of Technology Kharagpur</p>
  </div></footer>;
}
