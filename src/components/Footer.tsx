import Link from "next/link";
import { contact, physocSocial } from "@/content/facts";
import { site } from "@/content/site";
import Logo from "./Logo";

export default function Footer() {
  return <footer className="site-footer"><div className="wrap"><div className="footer-top">
    <Logo white />
    <address>{contact.address.slice(1).join(", ")}<br /><a href={`mailto:${contact.email}`}>{contact.email}</a><br /><a href={`tel:${contact.phone.replaceAll("-", "")}`}>{contact.phone}</a></address>
    <nav aria-label="Footer"><ul>{site.map((s) => <li key={s.slug}><Link href={`/${s.slug}`}>{s.title}</Link></li>)}<li><Link href="/about/contact">Contact</Link></li><li><a href="https://www.iitkgp.ac.in/">IIT Kharagpur</a></li></ul></nav>
  </div><div className="footer-end"><p>© {new Date().getFullYear()} Department of Physics, Indian Institute of Technology Kharagpur</p><p>PhySoc: {physocSocial.map((x) => <a key={x.href} href={x.href}>{x.label}</a>)}</p></div></div></footer>;
}
