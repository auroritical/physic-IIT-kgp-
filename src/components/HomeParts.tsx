"use client";
import Link from "next/link";
import { useState } from "react";
import { ImagePlaceholder } from "./basics";
import { Icon } from "./icons";

export type Slide = { title: string; text: string; link: string; href: string; image: string };
export function Hero({ slides }: { slides: Slide[] }) {
  const [i, go] = useState(0), s = slides[i], n = slides.length;
  return <section className="hero" aria-roledescription="carousel" aria-label="Highlights"><ImagePlaceholder label={s.image} />
    <div className="hero-text"><div className="wrap" aria-live="polite"><h2>{s.title}</h2><p>{s.text}</p><Link className="button outline" href={s.href}>{s.link}</Link></div></div>
    <button className="hero-arrow prev" aria-label="Previous slide" onClick={() => go((i + n - 1) % n)}><Icon name="left" size={22} /></button><button className="hero-arrow next" aria-label="Next slide" onClick={() => go((i + 1) % n)}><Icon name="right" size={22} /></button>
    <div className="dots">{slides.map((x, k) => <button key={x.title} aria-label={`Slide ${k + 1}`} aria-current={k === i ? "true" : undefined} onClick={() => go(k)} />)}</div></section>;
}
export function HomeNews({ items }: { items: { slug: string; title: string; date: string }[] }) {
  const [page, go] = useState(0), pages = Math.ceil(items.length / 3);
  return <><ul className="news-cards three">{items.slice(page * 3, page * 3 + 3).map((x) => <li key={x.slug}><Link href={`/news-events/news/${x.slug}`}><ImagePlaceholder label="News photograph" /><p className="date">{x.date}</p><h3>{x.title}</h3></Link></li>)}</ul>
    <div className="stepper"><span role="status">{page + 1} of {pages}</span><button aria-label="Previous news" disabled={!page} onClick={() => go(page - 1)}><Icon name="left" /></button><button aria-label="Next news" disabled={page === pages - 1} onClick={() => go(page + 1)}><Icon name="right" /></button></div></>;
}
