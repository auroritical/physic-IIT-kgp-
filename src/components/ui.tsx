import Link from "next/link";
import { calendarId, usingPhysocCalendar } from "@/lib/config";
import { bs, msc, mtech, type Curriculum } from "@/content/curriculum";
import { contact, programmes, researchAreas } from "@/content/facts";
import { faculty, labStaff, officeStaff, pgProgrammes, pgStudents, postdocs, scholars, ugBatches, ugStudents } from "@/content/people";
import { awards, labs, news, newsCategories, openings, papers, pgLabs, ugLabs } from "@/content/records";
import type { Block, Resolved, Widget } from "@/content/site";
import DonationForm from "./DonationForm";
import { ImagePlaceholder, LinkList, Sample, Tba } from "./basics";
import { FacultyDirectory, NewsList, PaperList, ScholarDirectory, StudentDirectory } from "./directories";

export function Contact() {
  return <div className="contact"><address>{contact.address.map((l) => <span key={l}>{l}</span>)}</address>
    <dl><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd><dt>Telephone</dt><dd><a href={`tel:${contact.phone.replaceAll("-", "")}`}>{contact.phone}</a></dd></dl></div>;
}
export const Map = () => <iframe className="map" title="Map of the Department of Physics, IIT Kharagpur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Department+of+Physics,+IIT+Kharagpur&output=embed" />;
const calendarSrc = (mode: string) => `https://calendar.google.com/calendar/embed?src=${encodeURIComponent(calendarId)}&mode=${mode}&ctz=Asia%2FKolkata&showTitle=0&showPrint=0&showCalendars=0&wkst=2`;
export const Agenda = () => <iframe className="agenda" title="Upcoming events" loading="lazy" src={calendarSrc("AGENDA")} />;
export const Calendar = () => <div className="calendar"><iframe className="month" title="Events by month" loading="lazy" src={calendarSrc("MONTH")} /><p className="note">{usingPhysocCalendar ? "Showing PhySoc's public calendar until a department calendar is set up. " : ""}Select an event to see its time, place and description.</p></div>;

const Facts = ({ rows }: { rows: [string, string][] }) => <dl className="facts">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

function CurriculumView({ data }: { data: Curriculum }) {
  return <>{data.years.map((y) => <section key={y.name} className="group"><h3>{y.name}</h3>{y.terms.map((t) => <div key={t.name} className="table-wrap"><table className="courses"><caption>{t.name}</caption><thead><tr><th>Code</th><th>Course</th><th>L-T-P</th><th>Credits</th></tr></thead>
    <tbody>{t.courses.map((c) => <tr key={c.code}><td>{c.code}</td><td>{c.title}</td><td>{c.ltp}</td><td>{c.credits}</td></tr>)}{t.slots?.map((s) => <tr key={s}><td></td><td>{s}</td><td></td><td></td></tr>)}</tbody></table></div>)}</section>)}
    <p className="note">L-T-P gives weekly lecture, tutorial and practical hours. <a href={data.source}>Official curriculum: {data.title}</a></p></>;
}
const PersonCards = ({ rows }: { rows: { name: string; lines: string[] }[] }) => <ul className="cards">{rows.map((x) => <li key={x.name}><ImagePlaceholder label={x.name} className="portrait" /><h3>{x.name}</h3>{x.lines.map((l) => <p key={l}>{l}</p>)}<p className="note">Email to be added</p></li>)}</ul>;
const LabCourses = ({ rows }: { rows: { code: string; title: string }[] }) => <ul className="labs">{rows.map((x) => <li key={x.code}><ImagePlaceholder label={x.title} /><div><h2>{x.title}</h2><Facts rows={[["Associated course", x.code], ["Facilities", "To be added"], ["In charge", "Prof. XYZ"]]} /></div></li>)}</ul>;
const Advisors = ({ groups }: { groups: string[] }) => <><Sample />{groups.map((g) => <section key={g} className="group"><h2>{g}</h2><ul className="cards small">{[1, 2].map((i) => <li key={i}><ImagePlaceholder label="Prof. XYZ" className="portrait" /><h3>Prof. XYZ</h3><p className="note">xyz@phy.iitkgp.ac.in</p></li>)}</ul></section>)}</>;

const activities: [string, string][] = [["Interaction Sessions", "Students meet faculty, visiting researchers and each other in an informal setting."], ["Badminton Tournament", "The department's annual badminton competition."], ["Chess Tournament", "A chess competition for students of the department."], ["Freshers' Meet", "The department welcomes its new students."], ["Farewell", "Students say goodbye to the graduating batch."], ["Science Day", "The department marks National Science Day."]];
const voices = ["Postgraduate Department Representative", "Undergraduate Department Representative", "PhySoc President", "PhySoc Vice President", "Second-year undergraduate student"];

function WidgetView({ w, current }: { w: Widget; current: Resolved }) {
  switch (w) {
    case "children": return <LinkList items={(current.page.children ?? []).map((c) => ({ label: c.title, href: `${current.path}/${c.slug}`, note: c.intro }))} />;
    case "contact": return <Contact />;
    case "map": return <Map />;
    case "calendar": return <Calendar />;
    case "agenda": return <Agenda />;
    case "faculty": return <FacultyDirectory people={faculty} />;
    case "postdocs": return <><Sample /><PersonCards rows={postdocs} /></>;
    case "staff": return <><Sample /><h2>Faculty Assistants and Laboratory Assistants</h2><PersonCards rows={labStaff} /><h2>Office Staff</h2><PersonCards rows={officeStaff} /></>;
    case "scholars": return <><Sample /><ScholarDirectory people={scholars} /></>;
    case "ug-students": return <><Sample /><StudentDirectory people={ugStudents} groups={ugBatches} label="Batch" /></>;
    case "pg-students": return <><Sample /><StudentDirectory people={pgStudents} groups={pgProgrammes} label="Programme" /></>;
    case "ug-advisors": return <Advisors groups={ugBatches} />;
    case "pg-advisors": return <Advisors groups={pgProgrammes} />;
    case "ug-courses": return <><h2>{bs.title}</h2><CurriculumView data={bs} /></>;
    case "pg-courses": return <>{[msc, mtech].map((x) => <section key={x.id} id={x.id} className="group"><h2>{x.title}</h2><CurriculumView data={x} /></section>)}<h2>Joint M.Sc.-Ph.D. and Ph.D.</h2><Tba text="Coursework set by the department" /></>;
    case "ug-labs": return <LabCourses rows={ugLabs} />;
    case "pg-labs": return <LabCourses rows={pgLabs} />;
    case "programmes": return <>{programmes.filter((x) => x.level === "graduate").map((x) => <section key={x.slug} id={x.slug} className="group"><h2>{x.name}</h2><p>{x.summary}</p><Facts rows={[["Length", x.duration], ["Admission", x.admission]]} />{(x.slug === "msc" || x.slug === "mtech") && <p><Link href={`/academics/graduate/courses#${x.slug}`}>See the courses</Link></p>}</section>)}</>;
    case "labs": return <ul className="lab-cards">{labs.map((l) => <li key={l.slug}><ImagePlaceholder label={l.name} /><h2><Link href={`/research/labs/${l.slug}`}>{l.name}</Link></h2><p className="note">Faculty in charge: Prof. XYZ</p></li>)}</ul>;
    case "areas": return <><p><Link href="/people/faculty">Go to the faculty directory</Link></p>{[...researchAreas, ...["Magnetism and Spintronics", "Thin Film Heterostructure"]].map((a) => { const f = faculty.filter((x) => x.interests.some((i) => i.includes(a))); return <section key={a} className="group area"><h2>{a}</h2>{f.length ? <p>{f.map((x, i) => <span key={x.slug}>{i > 0 && ", "}<Link href={`/people/faculty/${x.slug}`}>{x.name}</Link></span>)}</p> : <Tba text="Faculty members" />}</section>; })}</>;
    case "papers": return <><Sample /><PaperList papers={papers} /></>;
    case "awards": return <>{(["Undergraduate awards", "Postgraduate awards"] as const).map((level) => <section key={level} className="group"><h2>{level}</h2>{awards.filter((a) => a.level === level).map((a) => <article key={a.name} className="award"><h3>{a.name}</h3><Facts rows={[["Eligibility", a.eligibility], ["Selection", a.criteria], ["Previous recipients", "To be added from convocation records"]]} /></article>)}</section>)}
      <h2>Department awards</h2><Tba text="Prizes given by the department, with eligibility and recipients" /><h2>Scholarships and fellowships</h2><h3>Undergraduate scholarships</h3><Tba text="Institute and merit-cum-means scholarships, with current rules" /><h3>Postgraduate scholarships</h3><Tba text="Schemes open to M.Sc. and M.Tech. students" /><h3>Research fellowships</h3><LinkList items={[{ label: "Prime Minister's Research Fellowship", href: "https://www.pmrf.in/", note: "National fellowship for doctoral research. See its website for eligibility and dates." }]} />
      <p className="note"><a href="https://www.iitkgp.ac.in/prize-medals-awards">Institute rules for prizes and medals</a></p></>;
    case "openings": return <><Sample />{openings.map((g) => <section key={g.category} className="group"><h2>{g.category}</h2>{g.items.map((o) => <article key={o.title} className="award"><h3>{o.title}</h3><p>{o.description}</p><Facts rows={[["Group", o.group], ["Eligibility", o.eligibility], ["How to apply", o.apply], ["Important dates", o.dates]]} />{o.document ? <p><a href={o.document}>Download the advertisement (PDF)</a></p> : <p className="note">Advertisement (PDF) to be added</p>}</article>)}</section>)}</>;
    case "activities": return <>{activities.map(([name, text]) => <section key={name} className="group activity"><h2>{name}</h2><div className="photo-row">{[1, 2, 3].map((i) => <ImagePlaceholder key={i} label={name} />)}</div><p>{text}</p><Tba text="Date and highlights" /></section>)}</>;
    case "voices": return <><Sample />{voices.map((v) => <article key={v} className="voice"><ImagePlaceholder label={v} className="portrait" /><div><h2>XYZ</h2><p className="note">{v}</p><h3>Life in the department</h3><p>The student&rsquo;s message will appear here.</p><h3>Academic and extracurricular experience</h3><p>To be added.</p><h3>Advice for prospective students</h3><p>To be added.</p></div></article>)}</>;
    case "news": return <><Sample /><NewsList items={news} categories={newsCategories} /></>;
    case "donate": return <DonationForm email={contact.email} />;
    case "ansatz": return <><p>Ansatz publishes articles by students on ideas and research across physics. Its name is the physicist&rsquo;s term for an educated guess that is later tested against results.</p>
      <ul className="issues">{[["Issue 3", "165lQ6BgK_GbW9JdK6EbTczQdoUlVVQBc"], ["Issue 2", "11QSALAAm2AJoiC-g2Px9-vzOaZ29YJ0B"], ["Issue 1", "14HEI0ySvv9NuAkvVY7WifKgZMUYRn4NT"]].map(([n, id]) => <li key={n}><ImagePlaceholder label={`Ansatz ${n} cover`} className="cover" /><h2>{n}</h2><p className="note">Year and highlights to be added</p><p><a href={`https://drive.google.com/file/d/${id}/view`}>Read {n.toLowerCase()}</a></p></li>)}</ul>
      <h2>Archive</h2><LinkList items={[{ label: "All issues and special editions", href: "https://drive.google.com/drive/folders/1T064xlyHYXjm-NwYRUvSNzCLkWnFK38s" }]} /><h2>Write for Ansatz</h2><p>Students can submit an article. The editors review it and work on it with the writer.</p><LinkList items={[{ label: "Submit an article", href: "https://forms.gle/bQDxssPttnXgGjAn8" }]} /></>;
  }
}

export function Blocks({ current }: { current: Resolved }) {
  return <>{current.page.blocks.map((b: Block, i) => {
    switch (b.t) {
      case "h": return <h2 key={i}>{b.text}</h2>;
      case "p": return <p key={i}>{b.text}</p>;
      case "tba": return <Tba key={i} text={b.text} />;
      case "image": return <ImagePlaceholder key={i} label={b.text} />;
      case "list": return <ul key={i} className="bullets">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
      case "links": return <LinkList key={i} items={b.items} />;
      case "facts": return <Facts key={i} rows={b.rows} />;
      case "w": return <WidgetView key={i} w={b.w} current={current} />;
    }
  })}</>;
}
export { ImagePlaceholder, LinkList, Tba, Facts };
