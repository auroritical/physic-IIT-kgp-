"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { showSearch } from "@/lib/config";
import Logo from "./Logo";
import { Icon } from "./icons";

export type NavItem = { title: string; path: string; children: { title: string; path: string }[] };

export default function Header({ nav }: { nav: NavItem[] }) {
  const path = usePathname().replace(/(.)\/$/, "$1");
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const hovering = useRef(false);
  const ref = useRef<HTMLElement>(null);
  const close = () => { setOpen(null); setMobile(false); };
  useEffect(() => {
    const outside = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(null); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", outside); document.removeEventListener("keydown", esc); };
  }, []);
  return <header className="site-header" ref={ref}><div className="wrap">
    <Link href="/" className="brand" onClick={close} aria-label="Department of Physics, IIT Kharagpur: home"><Logo /></Link>
    <button className="menu-button" aria-expanded={mobile} aria-controls="main-nav" onClick={() => setMobile(!mobile)}>{mobile ? "Close" : "Menu"}</button>
    <nav id="main-nav" className={`main-nav${mobile ? " is-open" : ""}`} aria-label="Main"><ul>{nav.map((n) => {
      const id = "menu" + n.path.replaceAll("/", "-"), isOpen = open === n.path, active = path === n.path || path.startsWith(n.path + "/");
      // The name opens the section's main page; the arrow (or hovering with a mouse) shows its inner pages.
      return <li key={n.path} onPointerEnter={(e) => { if (e.pointerType === "mouse" && !mobile) { hovering.current = true; setOpen(n.path); } }} onPointerLeave={(e) => { if (e.pointerType === "mouse" && !mobile) { hovering.current = false; setOpen(null); } }}>
        <Link href={n.path} onClick={close} className={active ? "active" : ""} aria-current={path === n.path ? "page" : undefined}>{n.title}</Link>
        {n.children.length > 0 && <><button aria-expanded={isOpen} aria-controls={id} aria-label={`${n.title} pages`} onClick={() => setOpen(isOpen && !hovering.current ? null : n.path)}><Icon name="down" size={16} /></button>
          <ul id={id} className="dropdown" hidden={!isOpen}>{n.children.map((c) => <li key={c.path}><Link href={c.path} onClick={close} aria-current={path === c.path ? "page" : undefined}>{c.title}</Link></li>)}</ul></>}
      </li>;
    })}</ul>{showSearch && <form action="/search/" className="search-form" role="search"><label className="sr-only" htmlFor="site-search">Search this site</label><input id="site-search" name="q" type="search" placeholder="Search this site" required /><button>Search</button></form>}</nav>
  </div></header>;
}
