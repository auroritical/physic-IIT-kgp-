import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { ImagePlaceholder, Tba } from "@/components/ui";
import { labs } from "@/content/records";
import { findPage } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => labs.map((x) => ({ slug: x.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  return { title: labs.find((x) => x.slug === slug)?.name, description: "A research laboratory of the Department of Physics, IIT Kharagpur." };
}
const parts: [string, string][] = [["Research objectives", "What the laboratory sets out to do"], ["Research areas", "Topics studied"], ["Faculty members", "Prof. XYZ"], ["Research scholars", "Names and topics"], ["Equipment and facilities", "Major instruments"], ["Publications", "Recent papers"], ["Projects", "Funded projects"]];
export default async function Lab({ params }: Props) {
  const slug = (await params).slug, lab = labs.find((x) => x.slug === slug);
  if (!lab) notFound();
  const parent = findPage("/research/labs")!;
  return <Shell current={parent} title={lab.name} intro="Research laboratory of the Department of Physics." trail={[...parent.trail, { title: "Research Labs", path: parent.path }]} path={`${parent.path}/${slug}`}>
    <ImagePlaceholder label={lab.name} /><h2>Introduction</h2><Tba text="An introduction from the faculty in charge" />
    {parts.map(([title, text]) => <section key={title} className="group"><h2>{title}</h2><Tba text={text} /></section>)}
    <h2>Gallery</h2><div className="photo-row">{[1, 2, 3].map((i) => <ImagePlaceholder key={i} label={lab.name} />)}</div><h2>Contact</h2><Tba text="Laboratory location, email and telephone" />
  </Shell>;
}
