import Link from "next/link";
import { Icon } from "./icons";
import type { LinkItem } from "@/content/site";

export function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return <div className={`placeholder ${className}`} role="img" aria-label={`${label}: image yet to be added`}><span>Image yet to be added</span></div>;
}
export const Tba = ({ text }: { text: string }) => <p className="tba">To be added: {text}</p>;
export const Sample = () => <p className="sample">These are sample entries. Department entries will replace them.</p>;
export function SmartLink({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>;
}
export function LinkList({ items }: { items: LinkItem[] }) {
  return <ul className="link-list">{items.map((i) => <li key={i.href + i.label}><SmartLink href={i.href}>{i.label}</SmartLink>{i.note && <p>{i.note}</p>}</li>)}</ul>;
}
// Rows with an arrow, as used beside pictures.
export const ArrowLinks = ({ rows }: { rows: [string, string][] }) => <ul className="arrow-links">{rows.map(([label, href]) => <li key={label}><SmartLink href={href}>{label}<Icon name="arrow" size={22} /></SmartLink></li>)}</ul>;
