import Link from "next/link";
import { Calendar, Contact, ImagePlaceholder, Map } from "@/components/ui";
import { programmes } from "@/content/facts";

const names = (level: string) => programmes.filter((x) => x.level === level);

export default function Home() {
  return <>
    <section className="hero"><ImagePlaceholder label="Department banner" />
      <div className="wrap"><div className="hero-panel"><h1>Department of Physics</h1><p>Teaching and research at the Indian Institute of Technology Kharagpur since 1951.</p>
        <div className="actions"><Link className="button light" href="/about/department">About the department</Link><Link href="/academics">Programmes</Link><Link href="/research">Research</Link></div></div></div></section>

    <section className="wrap section"><h2>Our programmes</h2>
      <div className="programme-split">{([["undergraduate", "Undergraduate"], ["graduate", "Graduate"]] as const).map(([level, title]) => <div key={level}><ImagePlaceholder label={`${title} study`} /><h3><Link href={`/academics/${level}`}>{title}</Link></h3><ul>{names(level).map((x) => <li key={x.name}><Link href={`/academics/${level}`}>{x.name}</Link></li>)}</ul></div>)}</div></section>

    <section className="tint"><div className="wrap section"><div className="section-head"><h2>Recent news</h2><Link href="/news-events/news">All department news</Link></div>
      <div className="news">{[0, 1, 2].map((i) => <article key={i}><ImagePlaceholder label="News photograph" /><p className="note">Date to be added</p><h3>News title to be added</h3><p>A short description of the story will appear here.</p></article>)}</div></div></section>

    <section className="wrap section"><div className="section-head"><h2>Events calendar</h2><Link href="/news-events/events">Open the events page</Link></div><Calendar /></section>

    <section className="physoc"><div className="wrap"><div><h2>PhySoc, the Physics Society</h2><p>PhySoc is the department&rsquo;s official undergraduate student society. It brings students and faculty together and helps new students find their way into physics.</p>
      <dl><dt>Talks and interaction</dt><dd>Informal sessions with researchers, professors and visiting scholars.</dd><dt>Competitions</dt><dd>The Integration Bee, the Quantum Computation Cup, chess and badminton.</dd><dt>Lab visits and mentorship</dt><dd>Tours for junior students, and advice on internships and higher studies.</dd></dl>
      <div className="actions"><Link className="button" href="/student-life/physoc">Explore PhySoc</Link><Link href="/news-events/events">Upcoming activities</Link></div></div><ImagePlaceholder label="PhySoc event" /></div></section>

    <section className="wrap section visit"><div><h2>Visit and contact</h2><Contact /><Link href="/about/contact">Directions to the department</Link></div><Map /></section>
  </>;
}
