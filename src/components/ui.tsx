import Link from "next/link";
import { calendarId, usingPhysocCalendar } from "@/lib/config";
import { physocSocial } from "@/content/facts";
import { bs, msc, mtech, type Curriculum } from "@/content/curriculum";
import { contact, programmes, researchAreas } from "@/content/facts";
import { faculty, officeStaff, type Person, pgProgrammes, pgStudents, physocTeam, postdocs, scholars, studentVoices, technicalStaff, ugAdvisors, ugBatches, ugStudents } from "@/content/people";
import { awards, labs, news, newsCategories, postdocOpenings, papers, pgLabs, ugLabs } from "@/content/records";
import type { Block, Resolved, Widget } from "@/content/site";
import DonationForm from "./DonationForm";
import Carousel from "./Carousel";
import { ArrowLinks, ImagePlaceholder, LinkList, Sample, Tba } from "./basics";
import { Icon } from "./icons";
import { FacultyDirectory, NewsList, PaperList, ScholarDirectory, StudentDirectory } from "./directories";

export function Contact() {
  return <div className="contact"><address>{contact.address.map((l) => <span key={l}>{l}</span>)}</address>
    <dl><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd><dt>Telephone</dt><dd><a href={`tel:${contact.phone.replaceAll("-", "")}`}>{contact.phone}</a></dd></dl></div>;
}
export const Map = () => <iframe className="map" title="Map of the Department of Physics, IIT Kharagpur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Department+of+Physics,+IIT+Kharagpur&output=embed" />;
const calendarSrc = (mode: string) => `https://calendar.google.com/calendar/embed?src=${encodeURIComponent(calendarId)}&mode=${mode}&ctz=Asia%2FKolkata&showTitle=0&showPrint=0&showCalendars=0&wkst=2`;
export const Agenda = () => <iframe className="agenda" title="Upcoming events" loading="lazy" src={calendarSrc("AGENDA")} />;
export const Calendar = () => <div className="calendar"><iframe className="month" title="Events by month" loading="lazy" src={calendarSrc("MONTH")} /><p className="note">{usingPhysocCalendar ? "Showing PhySoc's public calendar until a department calendar is set up. " : ""}Select an event to see its time, place and description.</p></div>;

export function Split({ image, title, text, items, links, flip }: { flip?: boolean; image: string; title: string; text: string[]; items?: string[]; links?: [string, string][] }) {
  return <section className={`split${flip ? " flip" : ""}`}><ImagePlaceholder label={image} /><div><h2>{title}</h2>{text.map((x) => <p key={x}>{x}</p>)}{items && <ul className="bullets">{items.map((x) => <li key={x}>{x}</li>)}</ul>}
    {links && (links.length === 1 ? <Link className="button outline" href={links[0][1]}>{links[0][0]} <Icon name="arrow" /></Link> : <ArrowLinks rows={links} />)}</div></section>;
}
const LabCards = ({ rows }: { rows: typeof labs }) => <ul className="lab-cards">{rows.map((l) => <li key={l.slug}><Link href={`/research/labs/${l.slug}`}><ImagePlaceholder label={l.name} /><h3><span>{l.name}</span><Icon name="out" size={22} /></h3></Link><p>{l.about}</p></li>)}</ul>;
function Awards({ level, children }: { level: "undergraduate" | "graduate"; children: React.ReactNode }) {
  return <section id="awards" className="group"><h2>Scholarships and Awards</h2><div className="accordion">{awards.filter((a) => a.level === level).map((a) => <details key={a.name}><summary>{a.name}</summary><Facts rows={[["Eligibility", a.eligibility], ["Selection", a.criteria], ["Previous recipients", "To be added from convocation records"]]} /></details>)}{children}</div>
    <p><a href="https://www.iitkgp.ac.in/prize-medals-awards">Institute rules for prizes and medals</a></p></section>;
}
const Facts = ({ rows }: { rows: [string, string][] }) => <dl className="facts">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

function CurriculumView({ data }: { data: Curriculum }) {
  return <>{data.years.map((y) => <section key={y.name} className="group"><h3>{y.name}</h3>{y.terms.map((t) => <div key={t.name} className="table-wrap"><table className="courses"><caption>{t.name}</caption><thead><tr><th>Code</th><th>Course</th><th>L-T-P</th><th>Credits</th></tr></thead>
    <tbody>{t.courses.map((c) => <tr key={c.code}><td>{c.code}</td><td>{c.title}</td><td>{c.ltp}</td><td>{c.credits}</td></tr>)}{t.slots?.map((s) => <tr key={s}><td></td><td>{s}</td><td></td><td></td></tr>)}</tbody></table></div>)}</section>)}
    <p className="note">L-T-P gives weekly lecture, tutorial and practical hours. <a href={data.source}>Official curriculum: {data.title}</a></p></>;
}
const PersonCards = ({ rows, pending }: { rows: Person[]; pending?: boolean }) => <ul className="cards people">{rows.map((x) => <li key={x.name}><ImagePlaceholder label={x.name} className="portrait" /><h3>{x.name}</h3>{x.lines.map((l) => <p key={l}>{l}</p>)}{x.email ? <p className="meta"><Icon name="mail" /><a href={`mailto:${x.email}`}>{x.email}</a></p> : pending && <p className="meta"><Icon name="mail" />Email to be added</p>}</li>)}</ul>;
const LabCourses = ({ rows }: { rows: { code: string; title: string }[] }) => <ul className="labs">{rows.map((x) => <li key={x.code}><ImagePlaceholder label={x.title} /><div><h2>{x.title}</h2><Facts rows={[["Associated course", x.code], ["Facilities", "To be added"], ["In charge", "Prof. XYZ"]]} /></div></li>)}</ul>;
const Advisors = ({ groups }: { groups: string[] }) => <><Sample />{groups.map((g) => <section key={g} className="group"><h2>{g}</h2><ul className="cards small">{[1, 2].map((i) => <li key={i}><ImagePlaceholder label="Prof. XYZ" className="portrait" /><h3>Prof. XYZ</h3><p className="note">xyz@phy.iitkgp.ac.in</p></li>)}</ul></section>)}</>;

const activities: [string, string, string[]][] = [["Interaction Sessions", "Students meet faculty, visiting researchers and each other in an informal setting.", ["A Talk with Sir Michael Berry", "Physics talk"]], ["Badminton Tournament", "The department's annual badminton competition.", ["Badminton tournament", "PhySoc members"]], ["Chess Tournament", "A chess competition for students of the department.", ["Chess tournament"]], ["Freshers' Meet", "The department welcomes its new students.", ["Departmental Orientation"]], ["Farewell", "Students say goodbye to the graduating batch.", ["Farewell 2026 Batch"]], ["Science Day", "The department marks National Science Day.", ["Science Day"]]];

function WidgetView({ w, current }: { w: Widget; current: Resolved }) {
  switch (w) {
    case "children": return <LinkList items={(current.page.children ?? []).map((c) => ({ label: c.title, href: `${current.path}/${c.slug}`, note: c.intro }))} />;
    case "contact": return <Contact />;
    case "map": return <Map />;
    case "agenda": return <Agenda />;
    case "faculty": return <FacultyDirectory people={faculty} />;
    case "postdocs": return <><Sample /><PersonCards rows={postdocs} pending /></>;
    case "staff": return <><h2>Technical and Laboratory Staff</h2><PersonCards rows={technicalStaff} /><h2>Office Staff</h2><PersonCards rows={officeStaff} /></>;
    case "scholars": return <><Sample /><ScholarDirectory people={scholars} /></>;
    case "ug-students": return <><Sample /><StudentDirectory people={ugStudents} groups={ugBatches} label="Batch" /></>;
    case "pg-students": return <><Sample /><StudentDirectory people={pgStudents} groups={pgProgrammes} label="Programme" /></>;
    case "ug-advisors": return <>{ugAdvisors.map((a) => <section key={a.batch} className="group"><h2>{a.batch}</h2><ul className="cards people">{a.names.map((name) => { const f = faculty.find((x) => x.name === name)!; return <li key={name}><ImagePlaceholder label={name} className="portrait" /><h3><Link href={`/people/faculty/${f.slug}`}>Prof. {name}</Link></h3><p>{f.designation}</p><p className="meta"><Icon name="mail" /><a href={`mailto:${f.email}`}>{f.email}</a></p>{a.unconfirmed && <p className="note">To be confirmed</p>}</li>; })}</ul></section>)}</>;
    case "pg-advisors": return <Advisors groups={pgProgrammes} />;
    case "ug-courses": return <><h2>{bs.title}</h2><CurriculumView data={bs} /></>;
    case "pg-courses": return <>{[msc, mtech].map((x) => <section key={x.id} id={x.id} className="group"><h2>{x.title}</h2><CurriculumView data={x} /></section>)}<h2>Joint M.Sc.-Ph.D. and Ph.D.</h2><Tba text="Coursework set by the department" /></>;
    case "ug-labs": return <LabCourses rows={ugLabs} />;
    case "pg-labs": return <LabCourses rows={pgLabs} />;
    case "programmes": return <>{programmes.filter((x) => x.level === "graduate").map((x) => <section key={x.slug} id={x.slug} className="group"><h2>{x.name}</h2><p>{x.summary}</p><Facts rows={[["Length", x.duration], ["Admission", x.admission]]} />{(x.slug === "msc" || x.slug === "mtech") && <p><Link href={`/academics/graduate/courses#${x.slug}`}>See the courses</Link></p>}</section>)}</>;
    case "labs": return <LabCards rows={labs} />;
    case "lab-preview": return <section className="group"><h2>Research Labs</h2><LabCards rows={labs.slice(0, 6)} /><Link className="button outline" href="/research/labs">All research labs <Icon name="arrow" /></Link></section>;
    case "areas": return <><p><Link href="/people/faculty">Go to the faculty directory</Link></p>{researchAreas.map((a) => { const f = faculty.filter((x) => x.areas.includes(a)); return <section key={a} className="group area"><h2>{a}</h2>{f.length ? <p>{f.map((x, i) => <span key={x.slug}>{i > 0 && ", "}<Link href={`/people/faculty/${x.slug}`}>{x.name}</Link></span>)}</p> : <Tba text="Faculty members" />}</section>; })}</>;
    case "papers": return <><Sample /><PaperList papers={papers} /></>;
    case "ug-awards": return <Awards level="undergraduate"><details><summary>Undergraduate scholarships</summary><Tba text="Institute and merit-cum-means scholarships, with current rules" /></details><details><summary>Department awards</summary><Tba text="Prizes given by the department, with eligibility and recipients" /></details></Awards>;
    case "pg-awards": return <Awards level="graduate"><details><summary>Prime Minister&rsquo;s Research Fellowship</summary><p>A national fellowship for doctoral research. <a href="https://www.pmrf.in/">See its website for eligibility and dates.</a></p></details><details><summary>Postgraduate scholarships</summary><Tba text="Schemes open to M.Sc. and M.Tech. students" /></details><details><summary>Department awards</summary><Tba text="Prizes given by the department, with eligibility and recipients" /></details></Awards>;
    case "programme-table": return <div className="table-wrap"><table><thead><tr><th>Programme</th><th>Length</th><th>Admission</th></tr></thead><tbody>{programmes.filter((x) => x.level === "graduate").map((x) => <tr key={x.slug}><td><Link href={`/academics/graduate/programmes#${x.slug}`}>{x.name}</Link></td><td>{x.duration}</td><td>{x.admission}</td></tr>)}</tbody></table></div>;
    case "societies": return <section className="group"><h2>Undergraduate Community</h2><div className="table-wrap"><table><thead><tr><th>Name</th><th>What it does</th></tr></thead><tbody>{([["PhySoc", "/student-life/physoc", "The department's official undergraduate student society, with talks, lab visits and mentorship."], ["Ansatz", "/about/ansatz", "PhySoc's web magazine, written by students."], ["Academic Wing", "/student-life/physoc/resources", "Weekly student-led academic meetings."], ["Competitions", "/student-life/physoc/events", "The Integration Bee, the Quantum Computation Cup, chess and badminton."]] as const).map(([n, h, d]) => <tr key={n}><td><Link href={h}>{n}</Link></td><td>{d}</td></tr>)}</tbody></table></div><p><Link href="/academics/undergraduate/community">More about the undergraduate community</Link></p></section>;
    case "head": { const hod = faculty.find((x) => x.position?.startsWith("Head"))!; return <section className="split message"><div><h2>A Message from the Head</h2><Tba text="A message to students and visitors" /><p><strong>Prof. {hod.name}</strong><br />{hod.position}, Physics</p></div><ImagePlaceholder label="Head of the Department" /></section>; }
    case "openings": return <><section className="group"><h2>Faculty Positions</h2><div className="notice"><p><strong>Faculty posts are advertised by the institute, not by the department.</strong> Current openings, eligibility rules and the application form are on the IIT Kharagpur recruitment portal.</p><p>For questions about the department itself, write to <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p><a className="button" href="https://erp.iitkgp.ac.in/Jobs/auth/facapps.htm">Go to faculty openings at IIT KGP <Icon name="out" /></a></div></section>
      <section className="group"><h2>Postdoctoral Positions</h2><Sample />{postdocOpenings.map((o) => <article key={o.title} className="panel"><h3>{o.title}</h3><p>{o.description}</p><Facts rows={[["Group", o.group], ["Eligibility", o.eligibility], ["How to apply", o.apply], ["Important dates", o.dates]]} />{o.document ? <a className="file-tab" href={o.document}><Icon name="file" size={22} />Advertisement (PDF)</a> : <span className="file-tab empty"><Icon name="file" size={22} />Advertisement (PDF) to be added</span>}</article>)}</section>
      <section className="group"><h2>Other Positions at IIT Kharagpur</h2><ArrowLinks rows={[["Institute postdoctoral positions", "https://erp.iitkgp.ac.in/Jobs/auth/pdfapps.htm"], ["Project positions", "https://erp.iitkgp.ac.in/SRICStaffRecruitment2/temporaryJobs.htm"], ["Staff openings", "https://www.iitkgp.ac.in/non-teaching-positions"]]} /></section></>;
    case "news-home": { const [top, ...rest] = news; return <><Sample /><div className="lead-row"><div><Link className="lead-story" href={`/news-events/news/${top.slug}`}><ImagePlaceholder label="Lead news photograph" /><h2>{top.title}</h2></Link><p>{top.summary}</p></div><Link className="whats-on" href="/news-events/events"><strong>What&rsquo;s on</strong><span>View events for the Department of Physics</span><Icon name="arrow" size={26} /></Link></div>
      <section className="latest"><h2>Latest News</h2><ul className="news-cards three">{rest.slice(0, 3).map((x) => <li key={x.slug}><Link href={`/news-events/news/${x.slug}`}><ImagePlaceholder label="News photograph" /><h3>{x.title}</h3></Link><p>{x.summary}</p></li>)}</ul><Link className="button outline" href="/news-events/news">More news <Icon name="arrow" /></Link></section></>; }
    case "physoc-home": return <><section className="split"><div><h2>About us</h2><p>We are the official student society of the Department of Physics, run by undergraduates who bring physics events to life.</p><p>We connect faculty and students, build a close community, and make physics resources, people and ideas open to anyone interested. That means seminars, research showcases, or an evening of games. We also mentor new students on internships and higher studies.</p><p>Above all, we want physics to be fun, and not only formulas and theorems.</p></div><ImagePlaceholder label="PhySoc members" /></section>
      <section className="group"><h2>Clicks</h2><Carousel label="photos">{["Departmental Badminton Competition", "Integration Bee", "A Talk with Sir Michael Berry", "Farewell 2026 Batch", "PhySoc AWM", "Departmental Orientation"].map((x) => <li key={x}><ImagePlaceholder label={x} /><p>{x}</p></li>)}</Carousel></section>
      <section className="split touch"><Map /><div><h2>Get In Touch</h2><p>Have an idea for an event, a good quote from a lecture, or a question for us?</p><p><strong>Email:</strong> to be added (phy.iitkgp.ac.in address)</p><p><strong>Follow us:</strong> {physocSocial.map((x, i) => <span key={x.href}>{i > 0 && ", "}<a href={x.href}>{x.label}</a></span>)}</p></div></section></>;
    case "activities": return <>{activities.map(([name, text, pictures]) => <section key={name} className="group activity"><h2>{name}</h2><div className="photo-row">{pictures.map((x) => <ImagePlaceholder key={x} label={x} />)}</div><p>{text}</p><Tba text="Date and highlights" /></section>)}</>;
    case "voices": return <>{studentVoices.map((v, i) => <article key={v.name} className={`split voice${i % 2 ? " flip" : ""}`}><ImagePlaceholder label={v.name} className="portrait" /><div><h2>{v.name}</h2><p className="note">{v.year}</p>{v.message ? <blockquote>{v.message}</blockquote> : v.about ? <p>{v.about}</p> : <Tba text="message" />}</div></article>)}</>;
    case "team": return <><ul className="cards team">{physocTeam.map(([name, role]) => <li key={name}><ImagePlaceholder label={name} className="portrait" /><h2>{name}</h2><p>{role}</p></li>)}</ul><LinkList items={[{ label: "See the full team on the PhySoc website", href: "https://physociitkgp.org/about/" }]} /></>;
    case "news": return <><Sample /><NewsList items={news} categories={newsCategories} /></>;
    case "donate": return <DonationForm email={contact.email} />;
    case "ansatz": return <><h2>What is Ansatz?</h2><p>Ansatz is the online magazine of PhySoc, written and edited by students of the department. In physics and mathematics, an ansatz is an educated guess that is later tested against its results.</p>
      <h2>Latest issues</h2><p>Select a page to read the whole issue.</p>
      <ul className="issues">{[["Issue 1", "14HEI0ySvv9NuAkvVY7WifKgZMUYRn4NT", "When Heat and Charge Part Ways in Graphene"], ["Issue 2", "11QSALAAm2AJoiC-g2Px9-vzOaZ29YJ0B", "It's Not Floating, It's Stuck: The Quantum Locking of Superconductors"], ["Issue 3", "165lQ6BgK_GbW9JdK6EbTczQdoUlVVQBc", "The Largest Ever Scientific Quest"]].map(([n, id, title]) => <li key={n}><a href={`https://drive.google.com/file/d/${id}/view`}><ImagePlaceholder label={`Ansatz ${n} cover`} className="cover" /><h3>{n}</h3><p>{title}</p></a></li>)}</ul>
      <div className="row-action"><p>Looking for earlier volumes and special editions? They are all in the archive.</p><a className="button outline" href="https://drive.google.com/drive/folders/1T064xlyHYXjm-NwYRUvSNzCLkWnFK38s">All issues <Icon name="out" /></a></div>
      <h2>Write for Ansatz</h2><div className="row-action"><p>Any student in the IIT Kharagpur physics community can send an article: popular science, an academic piece, a story or a strange paradox. The editors review it and work on it with the writer.</p><a className="button" href="https://forms.gle/bQDxssPttnXgGjAn8">Submit an article <Icon name="out" /></a></div></>;
  }
}

export function Blocks({ current }: { current: Resolved }) {
  return <>{current.page.blocks.map((b: Block, i) => {
    if (!i && b.t === "image") return null; // shown as the header picture
    switch (b.t) {
      case "h": return <h2 key={i}>{b.text}</h2>;
      case "p": return <p key={i}>{b.text}</p>;
      case "tba": return <Tba key={i} text={b.text} />;
      case "image": return <ImagePlaceholder key={i} label={b.text} />;
      case "list": return <ul key={i} className="bullets">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
      case "links": return <LinkList key={i} items={b.items} />;
      case "facts": return <Facts key={i} rows={b.rows} />;
      case "split": return <Split key={i} {...b} flip={current.page.blocks.slice(0, i).filter((x) => x.t === "split").length % 2 === 1} />;
      case "w": return <WidgetView key={i} w={b.w} current={current} />;
    }
  })}</>;
}
export { ImagePlaceholder, LinkList, Tba, Facts };
