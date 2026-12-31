"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { useEffect, useRef, useState } from "react";

export type NavItem = { title: string; path: string; children: { title: string; path: string }[] };

function SearchForm({ id }: { id: string }) {
  return <form action="/search/" className="search-form" role="search"><label className="sr-only" htmlFor={id}>Search this site</label><input id={id} name="q" type="search" placeholder="Search this site" required /><button type="submit">Search</button></form>;
}

export default function Header({ nav }: { nav: NavItem[] }) {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const close = () => { setOpen(null); setMobile(false); };
  useEffect(() => {
    const outside = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(null); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", outside); document.removeEventListener("keydown", esc); };
  }, []);
  return <header className="site-header" ref={ref}>
    <div className="wrap brand-row">
      <Link href="/" className="brand" onClick={close} aria-label="Department of Physics, IIT Kharagpur: home"><Logo /></Link>
      <SearchForm id="search-desktop" />
      <button className="menu-button" aria-expanded={mobile} aria-controls="main-nav" onClick={() => setMobile(!mobile)}>{mobile ? "Close" : "Menu"}</button>
    </div>
    <nav id="main-nav" className={`main-nav${mobile ? " is-open" : ""}`} aria-label="Main">
      <div className="wrap">
        <SearchForm id="search-mobile" />
        <ul className="nav-list">{nav.map((n) => {
          const active = path === n.path || path.startsWith(n.path + "/");
          if (!n.children.length) return <li key={n.path} className="nav-support"><Link href={n.path} onClick={close} aria-current={active ? "page" : undefined}>{n.title}</Link></li>;
          const id = "menu" + n.path.replaceAll("/", "-");
          return <li key={n.path}>
            <button aria-expanded={open === n.path} aria-controls={id} className={active ? "active" : ""} onClick={() => setOpen(open === n.path ? null : n.path)}>{n.title}<svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>
            <ul id={id} className="dropdown" hidden={open !== n.path}>
              {n.children.map((c) => <li key={c.path}><Link href={c.path} onClick={close} aria-current={path === c.path ? "page" : undefined}>{c.title}</Link></li>)}
            </ul></li>;
        })}</ul>
      </div>
    </nav>
  </header>;
}
