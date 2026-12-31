"use client";
import { useRef } from "react";
import { Icon } from "./icons";
export default function Carousel({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const move = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.9, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return <div className="carousel" role="group" aria-label={label}><button aria-label={`Previous ${label}`} onClick={() => move(-1)}><Icon name="left" /></button><ul ref={ref} tabIndex={0}>{children}</ul><button aria-label={`Next ${label}`} onClick={() => move(1)}><Icon name="right" /></button></div>;
}
