"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "./icons";

export type Node = { title: string; path: string; children?: Node[] };
function Item({ node, path }: { node: Node; path: string }) {
  const inside = path === node.path || path.startsWith(node.path + "/");
  const [open, setOpen] = useState(inside);
  return <li><div className="side-row">{node.children && <button aria-expanded={open} aria-label={`${node.title} pages`} onClick={() => setOpen(!open)}><Icon name="down" size={18} /></button>}
    <Link href={node.path} aria-current={path === node.path ? "page" : undefined}>{node.title}</Link></div>
    {node.children && open && <ul>{node.children.map((c) => <Item key={c.path} node={c} path={path} />)}</ul>}</li>;
}
export default function SideNav({ root, path }: { root: Node; path: string }) {
  const [open, setOpen] = useState(true);
  return <nav className="side" aria-label={`${root.title} section`}><div className="side-row side-title"><button aria-expanded={open} aria-label={`${root.title} menu`} onClick={() => setOpen(!open)}><Icon name="down" size={20} /></button><Link href={root.path} aria-current={path === root.path ? "page" : undefined}>{root.title}</Link></div>
    {open && <ul>{root.children!.map((c) => <Item key={c.path} node={c} path={path} />)}</ul>}</nav>;
}
