import { physoc, researchAreas } from "./facts";

export type LinkItem = { label: string; href: string; note?: string };
export type Block =
  | { t: "h" | "p" | "pending" | "image"; text: string }
  | { t: "list"; items: string[] }
  | { t: "links"; items: LinkItem[] }
  | { t: "programmes"; level: "undergraduate" | "graduate" }
  | { t: "children" | "contact" | "map" | "calendar" };
export type Page = { slug: string; title: string; intro: string; blocks: Block[]; children?: Page[] };

const h = (text: string): Block => ({ t: "h", text });
const p = (text: string): Block => ({ t: "p", text });
const pending = (text: string): Block => ({ t: "pending", text });
const image = (text: string): Block => ({ t: "image", text });
const links = (...items: LinkItem[]): Block => ({ t: "links", items });
const children: Block = { t: "children" };
const page = (slug: string, title: string, intro: string, blocks: Block[] = [], kids?: Page[]): Page => ({ slug, title, intro, blocks, children: kids });

const UG = "https://www.iitkgp.ac.in/curricula-ug";
const PG = "https://www.iitkgp.ac.in/curricula-pg";

export const site: Page[] = [
  page("about", "About", "The department, its history and how to reach it.", [children], [
    page("department", "About the Department", "Teaching and research in physics at IIT Kharagpur since 1951.", [
      image("Department building"),
      p("The Department of Physics was established in 1951. It offers undergraduate, postgraduate and doctoral programmes, and teaches physics courses to students across the institute."),
      h("Research strengths"), { t: "list", items: researchAreas },
      h("Infrastructure"), pending("A description of the department's buildings, laboratories and computing facilities."),
      h("Vision and mission"), pending("The department's approved vision and mission statements."),
    ]),
    page("quick-links", "Quick Links", "Pages that students, faculty and staff use most.", [
      h("Academic information"), links({ label: "Undergraduate curricula", href: UG }, { label: "Postgraduate curricula", href: PG }),
      h("Student information"), links({ label: "Academic advisors", href: "/academics/undergraduate/advisors" }, { label: "Awards and scholarships", href: "/academics/awards" }, { label: "PhySoc", href: "/student-life/physoc" }),
      h("Research"), links({ label: "Research labs", href: "/research/labs" }, { label: "Research papers", href: "/research/papers" }),
      h("Faculty and staff"), links({ label: "Faculty directory", href: "/people/faculty" }, { label: "Staff directory", href: "/people/staff" }),
      h("IIT Kharagpur"), links({ label: "Institute website", href: "https://www.iitkgp.ac.in/" }, { label: "Department page on the institute website", href: "https://www.iitkgp.ac.in/department/PH" }),
    ]),
    page("contact", "Contact and Directions", "Find the department or write to its office.", [{ t: "contact" }, h("Location"), { t: "map" }, h("Getting here"), pending("Directions from Kharagpur railway station and the campus gates."), h("Administrative contacts"), pending("Names, roles and contact details approved for publication.")]),
    page("openings", "Current Openings", "Positions in the department.", [h("Faculty positions"), pending("Faculty openings, or a link to the institute's recruitment page."), h("Postdoctoral fellows"), pending("Openings published by faculty members."), h("Other opportunities"), pending("Project staff and other departmental openings.")]),
    page("history", "History of the Department", "Key dates since the department was founded.", [h("1951"), p("The Department of Physics is established."), image("Archival photograph"), h("Later milestones"), pending("Dated milestones from department records, each with a source.")]),
    page("ansatz", "Ansatz", "The student-written physics web magazine from PhySoc.", [
      image("Ansatz cover"), p("Ansatz publishes articles by students on ideas and research across physics. Its name is the physicist's term for an educated guess that is later tested against results."),
      h("Read an issue"), links(
        { label: "Issue 1", href: "https://drive.google.com/file/d/14HEI0ySvv9NuAkvVY7WifKgZMUYRn4NT/view" },
        { label: "Issue 2", href: "https://drive.google.com/file/d/11QSALAAm2AJoiC-g2Px9-vzOaZ29YJ0B/view" },
        { label: "Issue 3", href: "https://drive.google.com/file/d/165lQ6BgK_GbW9JdK6EbTczQdoUlVVQBc/view" },
        { label: "Archive of all issues", href: "https://drive.google.com/drive/folders/1T064xlyHYXjm-NwYRUvSNzCLkWnFK38s" }),
      pending("Publication year and highlights for each issue."),
    ]),
  ]),
  page("academics", "Academic Programmes", "Study physics from a first degree to a doctorate.", [children], [
    page("undergraduate", "Undergraduate", "A four-year B.S. in Physics, with combined and second-major options.", [{ t: "programmes", level: "undergraduate" }, h("In this section"), children], [
      page("courses", "Courses", "The undergraduate curriculum by year and semester.", [links({ label: "Official undergraduate curricula", href: UG }), pending("Course codes, titles and credits, imported from the official curriculum.")]),
      page("laboratories", "Laboratories", "Teaching laboratories for undergraduate students.", [image("Teaching laboratory"), pending("Each laboratory's facilities, associated courses and person in charge.")]),
      page("advisors", "Academic Advisors", "Faculty advisors for each undergraduate batch.", [h("Third year"), pending("Prof. Sitikanta and Prof. Partha Roy Choudhury have been suggested; full names to be confirmed."), h("Second year"), pending("Prof. Jyotirmoy has been suggested; full name to be confirmed."), h("First, fourth and fifth years"), pending("Advisor names.")]),
      page("students", "Current Students", "Undergraduate students by batch.", [pending("Student entries, published only with each student's consent.")]),
      page("community", "Community", "Undergraduate life in the department.", [p("The Physics Society, PhySoc, is the department's official undergraduate student society. It runs talks, competitions, lab visits and mentorship for new students."), links({ label: "Visit the PhySoc section", href: "/student-life/physoc" })]),
    ]),
    page("graduate", "Graduate", "Postgraduate and doctoral study in physics.", [{ t: "programmes", level: "graduate" }, h("In this section"), children], [
      page("courses", "Courses", "Postgraduate curricula by programme and semester.", [links({ label: "Official postgraduate curricula", href: PG }), pending("Course codes, titles and credits, imported from the official curriculum.")]),
      page("laboratories", "Laboratories and Facilities", "Facilities used in postgraduate teaching and research.", [image("Postgraduate laboratory"), pending("Laboratory names, facilities and persons in charge.")]),
      page("advisors", "Academic Advisors", "Faculty advisors for each programme.", [pending("Advisor names for each postgraduate programme.")]),
      page("students", "Current Students", "Postgraduate students by programme.", [pending("Student entries, published only with each student's consent.")]),
      page("community", "Community", "Postgraduate life in the department.", [pending("An introduction to the postgraduate community.")]),
    ]),
    page("awards", "Awards and Scholarships", "Recognition and financial support for physics students.", [h("Institute awards"), pending("Award names, eligibility and selection criteria from institute records."), h("Department awards"), pending("Officially awarded department medals and their recipients."), h("Scholarships and fellowships"), pending("Schemes open to physics students, with official links.")]),
  ]),
  page("people", "People", "Faculty, researchers and staff of the department.", [children], [
    page("faculty", "Faculty", "Search the department's faculty.", [pending("Faculty profiles, checked against the institute's records.")]),
    page("postdocs", "Postdoctoral Fellows", "Postdoctoral researchers and their groups.", [pending("Postdoctoral fellows' profiles.")]),
    page("staff", "Staff", "Laboratory and office staff.", [h("Faculty and laboratory assistants"), pending("Staff profiles."), h("Office staff"), pending("Staff profiles.")]),
    page("scholars", "Research Scholars", "Doctoral researchers and their supervisors.", [pending("Research scholars' names, research areas and supervisors.")]),
  ]),
  page("research", "Research", "What the department studies, and where the work is done.", [children], [
    page("labs", "Research Labs", "The department's research laboratories.", [image("Research laboratory"), pending("A page for each laboratory, written by its faculty in charge.")]),
    page("areas", "Faculty by Research Area", "Find faculty through the subjects they work on.", [{ t: "list", items: researchAreas }, pending("Confirmed research areas and the faculty members in each.")]),
    page("papers", "Research Papers", "Publications by year.", [pending("Publications, added by faculty members through their own accounts.")]),
  ]),
  page("student-life", "Student Life", "The people and events around a physics degree.", [children], [
    page("physoc", "Physics Club: PhySoc", "The Physics Society is the department's official undergraduate student society.", [
      image("PhySoc event"), h("What PhySoc is for"), { t: "list", items: ["Bringing students and faculty together", "Making physics resources and people easier to reach", "Mentoring new students on internships and higher studies"] },
      h("What it runs"), { t: "list", items: ["Talks with researchers, professors and visiting scholars", "The Integration Bee and the Quantum Computation Cup", "Lab visits for junior students", "Chess and badminton tournaments"] },
      h("Ansatz"), links({ label: "Read PhySoc's magazine", href: "/about/ansatz" }), h("Follow PhySoc"), links(...physoc.social, { label: "Current PhySoc website", href: physoc.site }), h("Team"), pending("Current office bearers, with their agreement."),
    ]),
    page("activities", "Social Activities", "Events that students organise each year.", [...["Interaction sessions", "Badminton tournament", "Chess tournament", "Freshers' meet", "Farewell", "Science Day"].flatMap((a) => [h(a), image(a)]), pending("Dates, descriptions and highlights for each event.")]),
    page("voices", "Student Voices", "Students describe life at IIT Kharagpur Physics.", [...["Postgraduate department representative", "Undergraduate department representative", "PhySoc president", "PhySoc vice president", "Second-year undergraduate"].flatMap((r) => [h(r), pending("Message and photograph from the student.")])]),
  ]),
  page("news-events", "News & Events", "What is happening in the department.", [children], [
    page("news", "Department News", "Announcements, research results and achievements.", [image("News photograph"), pending("News articles from the department.")]),
    page("events", "Events Calendar", "Talks, competitions and department events.", [{ t: "calendar" }]),
  ]),
  page("support", "Support Our Department", "Help fund laboratories, scholarships and student work.", [
    p("Alumni, faculty, organisations and well-wishers can help the department grow."),
    h("What support makes possible"), { t: "list", items: ["Research infrastructure", "Student scholarships", "Laboratory development", "Academic initiatives", "Student activities"] },
    h("How to give"), pending("Online giving opens only after the institute approves an official donation route. No payments are taken on this site."),
    links({ label: "Ask about supporting the department", href: "/about/contact" }),
  ]),
];

export type Resolved = { page: Page; path: string; trail: { title: string; path: string }[]; section: Page };
export const allPages: Resolved[] = [];
const walk = (list: Page[], base: string, trail: Resolved["trail"], section?: Page) =>
  list.forEach((pg) => {
    const path = `${base}/${pg.slug}`;
    allPages.push({ page: pg, path, trail, section: section ?? pg });
    if (pg.children) walk(pg.children, path, [...trail, { title: pg.title, path }], section ?? pg);
  });
walk(site, "", []);
export const findPage = (path: string) => allPages.find((x) => x.path === path);

export const searchIndex = allPages.map(({ page: pg, path, trail }) => ({
  path, title: pg.title, intro: pg.intro, trail: trail.map((x) => x.title).join(" / "),
  text: pg.blocks.flatMap((b) => ("text" in b && b.t !== "pending" && b.t !== "image" ? [b.text] : b.t === "list" ? b.items : b.t === "links" ? b.items.map((i) => i.label) : [])).join(" "),
}));
