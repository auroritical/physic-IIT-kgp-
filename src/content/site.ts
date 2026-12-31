import { bs, msc, mtech } from "./curriculum";
import { programmes } from "./facts";
import { showSupport } from "@/lib/config";
import { faculty } from "./people";
import { labs } from "./records";

export type LinkItem = { label: string; href: string; note?: string };
export type Widget = "children" | "contact" | "map" | "agenda" | "faculty" | "postdocs" | "staff" | "scholars" | "ug-students" | "pg-students" | "ug-advisors" | "pg-advisors" | "ug-courses" | "pg-courses" | "ug-labs" | "pg-labs" | "programmes" | "labs" | "areas" | "papers" | "ug-awards" | "pg-awards" | "programme-table" | "head" | "lab-preview" | "physoc-home" | "news-home" | "societies" | "openings" | "activities" | "voices" | "news" | "donate" | "ansatz";
export type Block = { t: "h" | "p" | "tba" | "image"; text: string } | { t: "list"; items: string[] } | { t: "links"; items: LinkItem[] } | { t: "facts"; rows: [string, string][] } | { t: "w"; w: Widget }
  // Picture on one side, text on the other. Sides alternate down the page.
  | { t: "split"; image: string; title: string; text: string[]; items?: string[]; links?: [string, string][] };
export type Page = { slug: string; title: string; heading?: string; intro: string; blocks: Block[]; children?: Page[] };

const h = (text: string): Block => ({ t: "h", text });
const p = (text: string): Block => ({ t: "p", text });
const tba = (text: string): Block => ({ t: "tba", text });
const image = (text: string): Block => ({ t: "image", text });
const list = (...items: string[]): Block => ({ t: "list", items });
const w = (name: Widget): Block => ({ t: "w", w: name });
const split = (img: string, title: string, text: string[], rows?: [string, string][], items?: string[]): Block => ({ t: "split", image: img, title, text, links: rows, items });
const links = (...rows: [string, string][]): Block => ({ t: "links", items: rows.map(([label, href]) => ({ label, href })) });
const KGP = "https://www.iitkgp.ac.in";
const bsInfo = programmes[0];

const support: Page = { slug: "support", title: "Support Our Department", intro: "Help fund laboratories, scholarships and student work.", blocks: [image("Students in a laboratory"), p("Alumni, former students, faculty, organisations and well-wishers can all help the department grow."),
    h("What your support makes possible"), list("Research infrastructure and laboratory development", "Student scholarships", "Academic initiatives", "Student activities"), h("Your gift"), w("donate")] };
export const site: Page[] = [
  { slug: "about", title: "About", heading: "About the Department", intro: "Teaching and research in physics at IIT Kharagpur since 1951.", blocks: [
    image("Department building"),
    p("The Department of Physics was established in 1951. It teaches undergraduate, postgraduate and doctoral students, and offers physics courses to students across the institute."),
    p("Its faculty work in both theory and experiment, from cosmology and string theory to semiconductors, lasers and living matter."),
    split("Students and faculty", "Our Vision and Mission", ["To be added: the department's approved vision and mission."]),
    w("head"),
    split("Classroom or laboratory", "Academic Programmes", ["Students can join after school through JEE (Advanced), after a first degree through IIT JAM or GATE, or as doctoral researchers."], [["Undergraduate", "/academics/undergraduate"], ["Graduate", "/academics/graduate"]]),
    split("Research laboratory", "Research and Facilities", ["The department runs teaching laboratories for its courses, and research laboratories in condensed matter, magnetism, semiconductors, nuclear physics and Raman spectroscopy."], [["Research labs", "/research/labs"], ["Faculty by research area", "/research/areas"]]),
    split("Archival photograph", "Our History", ["The department has taught physics at Kharagpur since the institute's first years."], [["History of the department", "/about/history"]]),
  ], children: [
    { slug: "quick-links", title: "Quick Links", intro: "Links for students, faculty and staff. Some need an institute login.", blocks: [image("Department of Physics"),
      h("Academic information"), links(["Undergraduate curricula", KGP + "/curricula-ug"], ["Postgraduate curricula", KGP + "/curricula-pg"], ["Academic calendar", KGP + "/academic-calendar-ug"], ["Central Library", KGP + "/academics-library"]),
      h("Student information"), links(["ERP", "https://erp.iitkgp.ac.in"], ["Career Development Centre", "https://cdc.iitkgp.ac.in/"], ["Transcripts and certificates", "https://erp.iitkgp.ac.in/DupCertReqPortal/auth/welcome.htm"], ["Anti-ragging measures", KGP + "/anti-ragging-measures"], ["PhySoc", "/student-life/physoc"]),
      h("Research"), links(["Research papers", "/research/papers"], ["Prime Minister's Research Fellowship", "https://www.pmrf.in/"]),
      h("Faculty and staff"), links(["Faculty directory", "/people/faculty"], ["Institute mail", "https://iitkgpmail.iitkgp.ac.in/"], ["Communication directory (PDF)", KGP + "/assets/pdf/comdir.pdf"]),
      h("Administrative resources"), links(["Holidays", KGP + "/holidays"], ["Tenders", KGP + "/tenders"], ["Right to Information", KGP + "/right-to-information"], ["Internal Complaints Committee", KGP + "/internal-complaints-committee"]),
      h("IIT Kharagpur"), links(["Institute website", KGP + "/"], ["Announcements", KGP + "/iitkgp-announcements"], ["Campus map", KGP + "/campus-map"]),
    ] },
    { slug: "contact", title: "Contact and Directions", intro: "Find the department or write to its office.", blocks: [image("Department entrance"), w("contact"), w("map"),
      h("Getting to the department"), p("By air: fly to Kolkata, then continue to Kharagpur by train or road."), p("By rail: Kharagpur Junction is the nearest station. Taxis and auto-rickshaws run from the station to the campus."), links(["How to reach IIT Kharagpur", KGP + "/how-to-reach"], ["Campus map", KGP + "/campus-map"]),
      h("Parking"), tba("Visitor parking near the department"), h("Accessible entrance"), tba("Step-free route into the department"), h("Administrative contacts"), tba("Office contacts approved for publication")] },
    { slug: "openings", title: "Current Openings", intro: "Faculty, postdoctoral and other positions in the department.", blocks: [image("Department of Physics"), w("openings")] },
    { slug: "history", title: "History of the Department", intro: "The department since 1951.", blocks: [image("Archival photograph"), h("1951: The department is established"), p("The Department of Physics begins teaching and research at IIT Kharagpur."),
      h("Academic developments"), image("Archival photograph"), tba("Dated milestones in teaching"), h("Research achievements"), p("Honours listed by the department include the MRSI Medal Award, the MRSI-ICSC Superconductivity and Materials Science Annual Prize, and the UGC Homi J. Bhabha Award."), tba("Recipients and years"),
      h("Leadership through the years"), tba("Heads of the department, with photographs and terms"), h("The department today"), p("The department now teaches from the B.S. to the Ph.D., and its research covers a wide range of theory and experiment.")] },
    { slug: "ansatz", title: "Physics Newsletter: Ansatz", intro: "The student-written physics web magazine of PhySoc.", blocks: [image("Ansatz magazine"), w("ansatz")] },
  ] },
  { slug: "academics", title: "Academic Programmes", intro: "Study physics from a first degree to a doctorate.", blocks: [image("Students in the department"),
    p("The department teaches physics at every level. Undergraduates build a base in theory, computation and laboratory work. Postgraduates go further into a field and join a research group."),
    split("Undergraduate students", "Undergraduate", ["A four-year B.S. in Physics. Eligible students can move to the five-year B.S.-M.S. after the third year.", "Admission is through JEE (Advanced) rank."], [["Undergraduate studies", "/academics/undergraduate"], ["B.S. courses", "/academics/undergraduate/courses"]]),
    split("Postgraduate students", "Graduate", ["M.Sc., joint M.Sc.-Ph.D., M.Tech. and Ph.D. programmes.", "M.Sc. admission is through IIT JAM, and M.Tech. admission is through GATE."], [["Graduate studies", "/academics/graduate"], ["Compare the programmes", "/academics/graduate/programmes"]])], children: [
    { slug: "undergraduate", title: "Undergraduate", heading: "Undergraduate Studies", intro: "A four-year B.S. in Physics, with an option to move to the B.S.-M.S.", blocks: [image("Undergraduate students"),
      h("Undergraduate Programme"), p("The first year covers science, mathematics and engineering. Core physics begins in the second year with mechanics, electromagnetism, quantum physics, thermal physics and optics. The third year adds quantum mechanics, electrodynamics, and statistical, nuclear, atomic and condensed matter physics. The fourth year is for electives, a summer internship and a project."),
      { t: "facts", rows: [["Degree", bsInfo.name], ["Length", bsInfo.duration], ["Admission", bsInfo.admission]] }, p("Moving to the B.S.-M.S. after the third year is subject to institute rules."),
      split("Teaching laboratory", "Courses and Laboratories", ["See what you study in each semester, and where the laboratory work happens."], [["Courses", "/academics/undergraduate/courses"], ["Laboratories", "/academics/undergraduate/laboratories"]]),
      split("Student award ceremony", "Scholarships and Awards", ["Institute medals recognise academic results. Scholarships help students meet the cost of study."], [["See awards and scholarships", "/academics/undergraduate#awards"]]),
      split("Advisor meeting a student", "Advice and Support", ["Every batch has faculty advisors for questions about courses, progress and plans."], [["Academic advisors", "/academics/undergraduate/advisors"], ["Current students", "/academics/undergraduate/students"]]),
      w("ug-awards"), w("societies")], children: [
      { slug: "courses", title: "Courses", intro: "The B.S. curriculum by year and semester.", blocks: [image("Lecture"), w("ug-courses")] },
      { slug: "laboratories", title: "Laboratories", intro: "Physics laboratories in the B.S. curriculum.", blocks: [image("Teaching laboratory"), w("ug-labs")] },
      { slug: "advisors", title: "Academic Advisors", intro: "Faculty advisors for each undergraduate batch.", blocks: [image("Faculty advisors"), w("ug-advisors")] },
      { slug: "students", title: "Current Students", intro: "Undergraduate students by batch.", blocks: [image("Undergraduate students"), w("ug-students")] },
      { slug: "community", title: "Community", intro: "Undergraduate life in the department.", blocks: [image("PhySoc event"), h("About PhySoc"), p("The Physics Society is the department's official undergraduate student society. It connects students with faculty and with each other, and it puts enjoying physics first."),
        h("Objectives"), list("Bring students and faculty together", "Make physics resources, people and ideas easier to reach", "Help new students find their way"),
        h("Academic activities"), p("The PhySoc Academic Wing meets every Saturday."), h("Research interaction sessions"), p("Informal talks bring researchers, professors and visiting scholars to students. Junior students also tour the department's laboratories."),
        h("Mentorship"), p("Senior students advise new students on internships and higher studies."), h("Events and competitions"), list("Integration Bee", "Quantum Computation Cup", "Chess and badminton tournaments"),
        h("Links"), links(["PhySoc", "/student-life/physoc"], ["PhySoc events", "/student-life/physoc/events"], ["Student resources", "/student-life/physoc/resources"])] },
    ] },
    { slug: "graduate", title: "Graduate", heading: "Graduate Studies", intro: "Postgraduate and doctoral study in physics.", blocks: [image("Postgraduate students"),
      h("Graduate Programmes"), p("The department offers an M.Sc., a joint M.Sc.-Ph.D., an M.Tech. in Functional Materials and Devices, and a Ph.D."), w("programme-table"),
      split("Postgraduate laboratory", "Courses and Laboratories", ["M.Sc. students take core theory and laboratory courses, then electives and a project. M.Tech. students focus on functional materials and devices."], [["Programmes", "/academics/graduate/programmes"], ["Courses", "/academics/graduate/courses"], ["Laboratories and facilities", "/academics/graduate/laboratories"]]),
      split("Convocation", "Scholarships and Awards", ["Institute medals recognise the best results among graduating M.Sc. students. Fellowships support doctoral research."], [["See awards and scholarships", "/academics/graduate#awards"]]),
      split("Research group meeting", "Advice and Community", ["Faculty advisors guide each programme, and research groups bring students and scholars together."], [["Academic advisors", "/academics/graduate/advisors"], ["Current students", "/academics/graduate/students"], ["Research scholars", "/people/scholars"]]),
      w("pg-awards")], children: [
      { slug: "programmes", title: "Programmes", intro: "Length, admission route and content of each programme.", blocks: [image("Postgraduate students"), w("programmes")] },
      { slug: "courses", title: "Courses", intro: "Postgraduate curricula by programme and semester.", blocks: [image("Lecture"), w("pg-courses")] },
      { slug: "laboratories", title: "Laboratories and Facilities", intro: "Laboratories in the M.Sc. and M.Tech. curricula.", blocks: [image("Postgraduate laboratory"), w("pg-labs")] },
      { slug: "advisors", title: "Academic Advisors", intro: "Faculty advisors for each programme.", blocks: [image("Faculty advisors"), w("pg-advisors")] },
      { slug: "students", title: "Current Students", intro: "Postgraduate students by programme.", blocks: [image("Postgraduate students"), w("pg-students")] },
      { slug: "community", title: "Community", intro: "Postgraduate life in the department.", blocks: [image("Postgraduate community"), tba("An introduction from the postgraduate representative")] },
    ] },
  ] },
  { slug: "people", title: "People", intro: "Faculty, researchers and staff of the department.", blocks: [image("Department faculty and staff"),
    p("The department brings together faculty in theory and experiment, postdoctoral fellows, research scholars, and the staff who run its laboratories and office."),
    split("Faculty", "Faculty", ["Meet the people who teach physics and lead research here."], [["Meet our faculty", "/people/faculty"], ["Faculty by research area", "/research/areas"]]),
    split("Research scholars and postdoctoral fellows", "Researchers", ["Postdoctoral fellows and doctoral scholars carry out much of the department's day-to-day research."], [["Postdoctoral fellows", "/people/postdocs"], ["Research scholars", "/people/scholars"]]),
    split("Department staff", "Staff", ["Laboratory and office staff keep teaching and research running."], [["Staff", "/people/staff"]])], children: [
    { slug: "faculty", title: "Faculty", heading: "Meet Our Faculty", intro: "The people who teach and lead research in the department.", blocks: [image("Department faculty"), w("faculty")] },
    { slug: "postdocs", title: "Postdoctoral Fellows", intro: "Postdoctoral researchers and their groups.", blocks: [image("Postdoctoral fellows"), w("postdocs")] },
    { slug: "staff", title: "Staff", intro: "Laboratory and office staff.", blocks: [image("Department staff"), w("staff")] },
    { slug: "scholars", title: "Research Scholars", intro: "Doctoral researchers and their supervisors.", blocks: [image("Research scholars"), w("scholars")] },
  ] },
  { slug: "research", title: "Research", intro: "What the department studies, and where the work is done.", blocks: [image("Research in the department"),
    p("Research here spans theory, computation and experiment, across eleven broad areas of physics."), w("lab-preview"),
    split("Faculty member at work", "Faculty by Research Area", ["Find out who works on what, from astrophysics to quantum information."], [["Browse research areas", "/research/areas"]]),
    split("Journal or printed paper", "Research Papers", ["Publications by the department's faculty, listed by year."], [["Browse research papers", "/research/papers"]])], children: [
    { slug: "labs", title: "Research Labs", intro: "The department's research laboratories.", blocks: [image("Research laboratory"), w("labs")] },
    { slug: "areas", title: "Faculty by Research Area", intro: "Find faculty through the subjects they work on.", blocks: [image("Research in the department"), w("areas")] },
    { slug: "papers", title: "Research Papers", intro: "Publications by year.", blocks: [image("Research papers"), w("papers")] },
  ] },
  { slug: "student-life", title: "Student Life", intro: "The people and events around a physics degree.", blocks: [image("Student life in the department"),
    p("Students run their own society, magazine, talks and tournaments alongside their courses. New students meet the department at the Freshers' Meet, and the year closes with a farewell for the graduating batch."),
    split("PhySoc event", "Physics Club: PhySoc", ["The Physics Society is the department's official undergraduate student society."], [["Visit PhySoc", "/student-life/physoc"], ["PhySoc events", "/student-life/physoc/events"]]),
    split("Badminton tournament", "Social Activities", ["Tournaments, interaction sessions, Science Day and more."], [["See the activities", "/student-life/activities"]]),
    split("A student", "Student Voices", ["Students describe life at IIT Kharagpur Physics in their own words."], [["Read their messages", "/student-life/voices"]])], children: [
    { slug: "physoc", title: "Physics Club: PhySoc", intro: "The official undergraduate student society of the Department of Physics.", blocks: [image("PhySoc banner"), w("physoc-home")], children: [
      { slug: "team", title: "Our Team", intro: "The students who make PhySoc events happen.", blocks: [image("PhySoc team"), { t: "facts", rows: [["President", "Bhoomik Modi"], ["Vice President", "Neeraj Laikara"], ["Advisors", "Sagarneel Ghoshal, Sanjay"], ["Social Chair", "Kazi Wasim Raj"], ["Ansatz Editor-in-Chief", "Harsh Gupta"], ["Outreach Chair", "Rakshita"], ["Executive Member", "Sahil Patil"], ["Ansatz Artists", "Samrudh R Kashyap, Praneeth Mutchu, Isiri Harithas"], ["Senior Student Members", "Aman Kumar, Rudraksh Thakur, Skanda K M"], ["Student Members", "Abir Dutta, Aditya Senapati, Darshana Katariya, Gaurish Malik, KVVH Vasishta, Padma Youdon, Sidhant Jain, Subhra Gour"]] }] },
      { slug: "events", title: "Events", intro: "Talks, competitions and lab visits.", blocks: [image("PhySoc events"), h("Physics talks"), p("Informal, interactive talks with researchers, professors and visiting scholars."), image("Physics talk"), h("Competitions"), p("The Integration Bee and the Quantum Computation Cup run alongside chess and badminton tournaments."), image("Integration Bee"), h("Lab visits"), p("Guided laboratory tours for junior students, held every month or two."), image("Lab visit"), h("Events calendar"), w("agenda")] },
      { slug: "resources", title: "Resources", intro: "Academic help from students, for students.", blocks: [image("PhySoc Academic Wing"), h("Academic support"), links(["Phy'24: academic archive for the undergraduate batch of 2028", "https://sites.google.com/view/kgp-phy24/"]), h("Academic Wing"), p("PhySoc Academic Wing Meetings are held every Saturday."), h("Advising"), p("Student counsellors: Sagarneel and Sanjay."), links(["Faculty advisors", "/academics/undergraduate/advisors"])] },
      { slug: "sponsors", title: "Sponsors", intro: "Support PhySoc's work with physics students.", blocks: [image("PhySoc event"), h("Become a sponsor"), p("Sponsors reach physics students and the wider university community, and support educational events and student projects."), tba("Contact for sponsorship on phy.iitkgp.ac.in"), h("Current sponsors"), tba("Sponsors approved by the department")] },
    ] },
    { slug: "activities", title: "Social Activities", intro: "Events that students organise each year.", blocks: [image("Student activity"), w("activities")] },
    { slug: "voices", title: "Student Voices", intro: "Students describe life at IIT Kharagpur Physics.", blocks: [image("Physics students"), w("voices")] },
  ] },
  { slug: "news-events", title: "News & Events", intro: "The latest news and events from the Department of Physics.", blocks: [image("Department event"), w("news-home")], children: [
    { slug: "news", title: "Department News", intro: "Announcements, research results and achievements.", blocks: [image("Department news"), w("news")] },
    { slug: "events", title: "Events Calendar", intro: "Talks, competitions and department events.", blocks: [image("Talk or seminar"), w("agenda")] },
  ] },
  ...(showSupport ? [support] : []),
];

export type NavLink = { title: string; path: string };
export const childLinks = (pg: Page, path: string): NavLink[] => (pg.children ?? []).map((x) => ({ title: x.title, path: `${path}/${x.slug}` }));
export type Resolved = { page: Page; path: string; trail: NavLink[]; section: Page };
export const allPages: Resolved[] = [];
const walk = (items: Page[], base: string, trail: NavLink[], section?: Page) => items.forEach((pg) => {
  const path = `${base}/${pg.slug}`;
  allPages.push({ page: pg, path, trail, section: section ?? pg });
  if (pg.children) walk(pg.children, path, [...trail, { title: pg.title, path }], section ?? pg);
});
walk(site, "", []);
export const findPage = (path: string) => allPages.find((x) => x.path === path);

const curriculumText = (list: typeof bs[]) => list.flatMap((x) => x.years.flatMap((y) => y.terms.flatMap((t) => t.courses.map((c) => `${c.code} ${c.title}`)))).join(" ");
const extra: Record<string, string> = { "/academics/undergraduate/courses": curriculumText([bs]), "/academics/graduate/courses": curriculumText([msc, mtech]), "/academics/graduate/programmes": programmes.map((x) => `${x.name} ${x.admission}`).join(" ") };
export const searchIndex = [
  ...allPages.map(({ page: pg, path, trail }) => ({ path, title: pg.heading ?? pg.title, intro: pg.intro, trail: trail.map((x) => x.title).join(" / "),
    text: pg.blocks.flatMap((b) => (b.t === "h" || b.t === "p" ? [b.text] : b.t === "list" ? b.items : b.t === "links" ? b.items.map((i) => i.label) : b.t === "split" ? [b.title, ...b.text] : b.t === "facts" ? b.rows.map((r) => r.join(" ")) : [])).join(" ") + " " + (extra[path] ?? "") })),
  ...faculty.map((f) => ({ path: `/people/faculty/${f.slug}`, title: f.name, intro: [f.position, f.designation, ...f.interests].filter(Boolean).join(", ") || "Faculty member", trail: "People / Faculty", text: "" })),
  ...labs.map((l) => ({ path: `/research/labs/${l.slug}`, title: l.name, intro: "Research laboratory", trail: "Research / Research Labs", text: "" })),
];
