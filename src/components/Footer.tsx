import Link from "next/link";
import { physocSocial } from "@/content/facts";
import { childLinks, site } from "@/content/site";
import Logo from "./Logo";
import { Contact } from "./ui";

const columns = [...site.filter((s) => ["about", "academics", "research", "people", "student-life"].includes(s.slug))];
export default function Footer() {
  return <footer className="site-footer"><div className="wrap">
    <div className="footer-top"><div><Logo white /><Contact /></div>
      <div className="footer-links">{columns.map((s) => <nav key={s.slug} aria-label={`Footer: ${s.title}`}><h2>{s.title}</h2><ul>{childLinks(s, `/${s.slug}`).map((c) => <li key={c.path}><Link href={c.path}>{c.title}</Link></li>)}</ul></nav>)}
        <nav aria-label="Footer: connect"><h2>Connect</h2><ul><li><Link href="/news-events/news">Department News</Link></li><li><Link href="/news-events/events">Events Calendar</Link></li><li><Link href="/support">Support Our Department</Link></li><li><a href="https://www.iitkgp.ac.in/">IIT Kharagpur website</a></li>{physocSocial.map((x) => <li key={x.href}><a href={x.href}>PhySoc on {x.label}</a></li>)}</ul></nav></div>
    </div>
    <p className="copyright">© {new Date().getFullYear()} Department of Physics, Indian Institute of Technology Kharagpur</p>
  </div></footer>;
}
