import Link from "next/link";
import { Agenda, Calendar, Contact, ImagePlaceholder, Map } from "@/components/ui";
import { programmes } from "@/content/facts";
import { news } from "@/content/records";

const [bs, ...graduate] = programmes;

export default function Home() {
  return <>
    <section className="hero"><ImagePlaceholder label="Department banner" />
      <div className="wrap"><div className="hero-panel"><h1>Department of Physics</h1><p>Teaching and research at the Indian Institute of Technology Kharagpur since 1951.</p>
        <div className="actions"><Link className="button light" href="/about">About the department</Link><Link href="/academics">Programmes</Link><Link href="/research">Research</Link></div></div></div></section>

    <section className="wrap section"><h2>Our programmes</h2>
      <div className="programme-grid"><article className="lead"><ImagePlaceholder label="Undergraduate students" /><h3><Link href="/academics/undergraduate">{bs.name}</Link></h3><p>{bs.summary}</p><p className="note">{bs.duration} Admission is through {bs.admission}.</p></article>
        <ul>{graduate.map((x) => <li key={x.slug}><h3><Link href={`/academics/graduate/programmes#${x.slug}`}>{x.name}</Link></h3><p className="note">Admission: {x.admission}</p></li>)}</ul></div></section>

    <section className="tint"><div className="wrap section"><div className="section-head"><h2>Recent news</h2><Link href="/news-events/news">All department news</Link></div>
      <div className="news">{news.slice(0, 3).map((x) => <article key={x.slug}><ImagePlaceholder label="News photograph" /><p className="note">{x.date}</p><h3><Link href={`/news-events/news/${x.slug}`}>{x.title}</Link></h3><p>{x.summary}</p></article>)}</div></div></section>

    <section className="wrap section"><div className="section-head"><h2>Events calendar</h2><Link href="/news-events/events">Open the events page</Link></div><div className="wide-only"><Calendar /></div><div className="narrow-only"><Agenda /></div></section>

    <section className="physoc"><div className="wrap"><div><h2>PhySoc, the Physics Society</h2><p>PhySoc is the department&rsquo;s official undergraduate student society. It brings students and faculty together and helps new students find their way into physics.</p>
      <dl><dt>Talks and interaction</dt><dd>Informal sessions with researchers, professors and visiting scholars.</dd><dt>Competitions</dt><dd>The Integration Bee, the Quantum Computation Cup, chess and badminton.</dd><dt>Lab visits and mentorship</dt><dd>Tours for junior students, and advice on internships and higher studies.</dd></dl>
      <div className="actions"><Link className="button" href="/student-life/physoc">Explore PhySoc</Link><Link href="/news-events/events">Upcoming activities</Link></div></div><ImagePlaceholder label="PhySoc event" /></div></section>

    <section className="wrap section visit"><div><h2>Visit and contact</h2><Contact /><Link href="/about/contact">Directions to the department</Link></div><Map /></section>
  </>;
}
