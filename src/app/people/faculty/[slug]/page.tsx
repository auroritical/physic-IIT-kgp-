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
  const rows: [string, string][] = [["Designation", f.designation], ["Email", f.email], ...(f.phone ? [["Office telephone", f.phone] as [string, string]] : []), ["Office", f.office ?? "To be added"]];
  const parent = findPage("/people/faculty")!;
  return <Shell current={parent} title={f.name} intro={[f.position, f.designation].filter(Boolean).join(", ") || "Faculty member"} trail={[...parent.trail, { title: "Faculty", path: parent.path }]} path={`${parent.path}/${slug}`} banner="Department faculty">
    <div className="profile"><ImagePlaceholder label={f.name} className="portrait" /><Facts rows={rows} /></div>
    <ul className="link-list">{f.website && <li><a href={f.website}>Personal or group website</a></li>}{f.scholar && <li><a href={f.scholar}>Google Scholar</a></li>}<li><a href={f.official}>Profile on the IIT Kharagpur website</a></li></ul>
    <h2>Biography</h2>{f.about ? <p>{f.about}</p> : <Tba text="Short biography" />}
    <h2>Research interests</h2>{f.interests.length ? <ul className="bullets">{f.interests.map((x) => <li key={x}>{x}</li>)}</ul> : <Tba text="Research interests" />}
    <h2>Education</h2>{f.education ? <p>{f.education}</p> : <Tba text="Degrees and institutions" />}
    <h2>Selected publications</h2>{f.papers.length ? <ul className="papers">{f.papers.map((x) => <li key={x.title}><h3>{x.title}</h3><p className="note">{x.journal}, {x.year}</p></li>)}</ul> : <Tba text="Selected publications" />}
    <h2>Projects</h2>{f.projects.length ? <ul className="bullets">{f.projects.map((x) => <li key={x}>{x}</li>)}</ul> : <Tba text="Current projects" />}
    <h2>Laboratory and teaching</h2><Tba text="Laboratory, group members and courses taught" />
  </Shell>;
}
