import Link from "next/link";
import { calendarId, usingPhysocCalendar } from "@/lib/config";
import { contact, programmes } from "@/content/facts";
import type { Block, LinkItem, Resolved } from "@/content/site";

export function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return <div className={`placeholder ${className}`} role="img" aria-label={`${label}: image yet to be added`}><span>Image yet to be added</span></div>;
}
export function Pending({ text }: { text: string }) {
  return <div className="pending"><strong>Information awaited from the department</strong><p>{text}</p></div>;
}
export function SmartLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return href.startsWith("/") ? <Link href={href} className={className}>{children}</Link> : <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (opens in a new tab)</span></a>;
}
export function LinkList({ items }: { items: LinkItem[] }) {
  return <ul className="link-list">{items.map((i) => <li key={i.href}><SmartLink href={i.href}>{i.label}</SmartLink>{i.note && <p>{i.note}</p>}</li>)}</ul>;
}
export function Contact() {
  return <div className="contact"><address>{contact.address.map((l) => <span key={l}>{l}</span>)}</address>
    <dl><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd><dt>Telephone</dt><dd><a href={`tel:${contact.phone.replaceAll("-", "")}`}>{contact.phone}</a></dd></dl></div>;
}
export function Map() {
  return <iframe className="map" title="Map of the Department of Physics, IIT Kharagpur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Department+of+Physics,+IIT+Kharagpur&output=embed" />;
}
export function Calendar() {
  const src = (mode: string) => `https://calendar.google.com/calendar/embed?src=${encodeURIComponent(calendarId)}&mode=${mode}&ctz=Asia%2FKolkata&showTitle=0&showPrint=0&showCalendars=0&wkst=2`;
  return <div className="calendar">
    <iframe className="cal-month" title="Events by month" loading="lazy" src={src("MONTH")} />
    <iframe className="cal-agenda" title="Upcoming events" loading="lazy" src={src("AGENDA")} />
    <p className="note">{usingPhysocCalendar ? "Showing PhySoc's public calendar until a department calendar is set up. " : ""}Select an event to see its time, place and description.</p>
  </div>;
}
export function Programmes({ level }: { level: "undergraduate" | "graduate" }) {
  return <ul className="programmes">{programmes.filter((x) => x.level === level).map((x) => <li key={x.name}><h3>{x.name}</h3><p>{x.summary}</p>{x.code && <p className="note">Curriculum code {x.code}</p>}{x.status && <p className="note">{x.status}</p>}</li>)}</ul>;
}
export function Blocks({ current }: { current: Resolved }) {
  return <>{current.page.blocks.map((b: Block, i) => {
    switch (b.t) {
      case "h": return <h2 key={i}>{b.text}</h2>;
      case "p": return <p key={i}>{b.text}</p>;
      case "pending": return <Pending key={i} text={b.text} />;
      case "image": return <ImagePlaceholder key={i} label={b.text} />;
      case "list": return <ul key={i} className="bullets">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
      case "links": return <LinkList key={i} items={b.items} />;
      case "programmes": return <Programmes key={i} level={b.level} />;
      case "children": return <LinkList key={i} items={(current.page.children ?? []).map((c) => ({ label: c.title, href: `${current.path}/${c.slug}`, note: c.intro }))} />;
      case "contact": return <Contact key={i} />;
      case "map": return <Map key={i} />;
      case "calendar": return <Calendar key={i} />;
    }
  })}</>;
}
