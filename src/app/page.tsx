import Link from "next/link";
import { HomeNews, Hero } from "@/components/HomeParts";
import { Agenda, Calendar, Contact, Map, Split } from "@/components/ui";
import { Icon } from "@/components/icons";
import { news } from "@/content/records";

export default function Home() {
  return <>
    <Hero slides={[
      { title: "Study Physics at IIT Kharagpur", text: "From a four-year B.S. to a Ph.D.", link: "See the programmes", href: "/academics", image: "Department from the garden" },
      { title: "Research in the Department", text: "Theory, computation and experiment in eleven areas of physics.", link: "Explore our research", href: "/research", image: "Faculty of the department" },
      { title: "News and Events", text: "Talks, results and announcements from the department.", link: "See what is on", href: "/news-events", image: "Ansatz magazine" },
    ]} />
    <section className="wrap statement"><h1>Department of Physics</h1><p>Teaching and research at the Indian Institute of Technology Kharagpur since 1951.</p></section>
    <div className="blue"><div className="wrap home-splits">
      <Split image="Department entrance and garden" title="Our Story" text={["The department began in 1951, in the first years of the institute. More than seven decades later, it takes students from their first physics course to a doctorate, in classrooms and laboratories on the same campus."]} links={[["Read more", "/about"]]} />
      <Split image="Optical measurement" title="Research" text={["Our faculty study the very large and the very small, from cosmology and gravity to quantum materials and living matter.", "Some work with theory and large simulations. Others build experiments with lasers, detectors and very low temperatures."]} links={[["Explore our research", "/research"]]} />
      <Split image="Students in class" title="Our Programmes" text={[]} links={[["B.S. in Physics", "/academics/undergraduate"], ["M.Sc. in Physics", "/academics/graduate/programmes#msc"], ["Joint M.Sc.-Ph.D. in Physics", "/academics/graduate/programmes#msc-phd"], ["M.Tech. in Functional Materials and Devices", "/academics/graduate/programmes#mtech"], ["Ph.D. in Physics", "/academics/graduate/programmes#phd"]]} />
    </div></div>
    <section className="wrap section"><h2>News</h2><HomeNews items={news.slice(0, 9)} /></section>
    <section className="tint"><div className="wrap section"><h2>Events Calendar</h2><div className="wide-only"><Calendar /></div><div className="narrow-only"><Agenda /></div></div></section>
    <section className="wrap section visit"><Map /><div><h2>Plan Your Visit</h2><Contact /><Link className="button outline" href="/about/contact">Contact us <Icon name="arrow" /></Link></div></section>
  </>;
}
