import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { Facts, ImagePlaceholder, Tba } from "@/components/ui";
import { faculty } from "@/content/people";
import { findPage } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => faculty.map((x) => ({ slug: x.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug, f = faculty.find((x) => x.slug === slug);
  return { title: f?.name, description: `${f?.name}, Department of Physics, IIT Kharagpur.` };
}
export default async function Profile({ params }: Props) {
  const slug = (await params).slug, f = faculty.find((x) => x.slug === slug);
  if (!f) notFound();
  const parent = findPage("/people/faculty")!;
  return <Shell current={parent} title={f.name} intro={[f.position, f.designation].filter(Boolean).join(", ") || "Faculty member"} trail={[...parent.trail, { title: "Faculty", path: parent.path }]} path={`${parent.path}/${slug}`}>
    <div className="profile"><ImagePlaceholder label={f.name} className="portrait" /><Facts rows={[["Designation", f.designation ?? "To be added"], ["Email", f.email ?? "To be added"], ["Office", "To be added"]]} /></div>
    <p><a href={f.official}>Official page on the IIT Kharagpur website</a></p>
    <h2>Biography</h2><Tba text="Short biography" /><h2>Education</h2><Tba text="Degrees and institutions" />
    <h2>Research interests</h2>{f.interests.length ? <ul className="bullets">{f.interests.map((x) => <li key={x}>{x}</li>)}</ul> : <Tba text="Research interests" />}
    <h2>Publications</h2><Tba text="Selected publications" /><h2>Projects</h2><Tba text="Current projects" /><h2>Laboratory</h2><Tba text="Laboratory and group members" /><h2>Teaching</h2><Tba text="Courses taught" />
  </Shell>;
}
