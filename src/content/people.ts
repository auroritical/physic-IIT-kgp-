export { faculty, facultyAreas, type Faculty } from "./faculty";

// Sample rows. They show the layout and page numbers; replace them with approved entries.
const n = (i: number) => String(i + 1).padStart(2, "0");
export const scholars = Array.from({ length: 45 }, (_, i) => ({ name: `Research Scholar XYZ ${n(i)}`, email: "xyz@phy.iitkgp.ac.in", area: ["Condensed Matter Physics", "Optics and Photonics", "Astrophysics and Cosmology"][i % 3], supervisor: `Prof. XYZ ${1 + (i % 4)}` }));
export const ugBatches = ["First year", "Second year", "Third year", "Fourth year", "Fifth year (B.S.-M.S.)"];
export const pgProgrammes = ["M.Sc. in Physics", "Joint M.Sc.-Ph.D. in Physics", "M.Tech. in Functional Materials and Devices"];
// Undergraduate faculty advisors, January 2027. Names must match src/content/faculty.ts.
export const ugAdvisors: { batch: string; names: string[]; unconfirmed?: boolean }[] = [
  { batch: "First year", names: ["Vishwanath Shukla"] },
  { batch: "Second year", names: ["Jyotirmoy Bhattacharya"] },
  { batch: "Third year", names: ["Sitikantha Dhurjati Das", "Partha Roy Chaudhuri"] },
  { batch: "Fourth year", names: ["Poornachandra Sekhar Burada"] },
  { batch: "Fifth year (B.S.-M.S.)", names: ["Shivakiran B N Bhaktha"], unconfirmed: true },
];
// Roll numbers are placeholders (XX = year of admission).
export const ugStudents = ugBatches.flatMap((group, g) => Array.from({ length: 8 }, (_, i) => ({ name: `Student XYZ ${n(g * 8 + i)}`, roll: `XXPH100${n(i)}`, group })));
export const pgStudents = pgProgrammes.flatMap((group, g) => Array.from({ length: 8 }, (_, i) => ({ name: `Student XYZ ${n(g * 8 + i)}`, roll: `XXPH400${n(g * 8 + i)}`, group })));
export const postdocs = Array.from({ length: 4 }, (_, i) => ({ name: `Dr. XYZ ${i + 1}`, lines: ["Research area to be added", "Supervisor: Prof. XYZ"] }));
// From the department's staff list on iitkgp.ac.in, read on 1 January 2027.
export type Person = { name: string; lines: string[]; email?: string };
const staff = (name: string, role: string, email?: string): Person => ({ name, lines: [role], email });
export const technicalStaff = [
  staff("Prasanta Mishra", "Technical Officer"),
  staff("Ujal Halder", "Technical Superintendent", "ujal@cts.iitkgp.ac.in"),
  staff("Akhilesh Kumar Singh", "Technical Superintendent", "akhilesh@phy.iitkgp.ac.in"),
  staff("Tapan Kumar Maity", "Technical Superintendent", "tkm@phy.iitkgp.ac.in"),
  staff("Martin Joseph Lakra", "Technical Superintendent", "martin@adm.iitkgp.ac.in"),
  staff("Manas Khan", "Junior Technical Superintendent", "manas@phy.iitkgp.ac.in"),
  staff("Manas Kumar Kuiry", "Junior Technical Superintendent", "mkkuiry@adm.iitkgp.ac.in"),
  staff("Arunabha Nandi", "Senior Technician / Senior Laboratory Assistant", "arunabha@adm.iitkgp.ac.in"),
  staff("Shreyasi Atta", "Junior Technician / Junior Laboratory Assistant", "attashreyasi09@adm.iitkgp.ac.in"),
  staff("Abhijeet Baidya", "Junior Technician / Junior Laboratory Assistant", "abhijeet25@adm.iitkgp.ac.in"),
  staff("Devabrata Patra", "Junior Technician / Junior Laboratory Assistant", "devabratapatra@phy.iitkgp.ac.in"),
];
export const officeStaff = [
  staff("Chiranjit Biswas", "Junior Executive", "chiranjit@adm.iitkgp.ac.in"),
  staff("Anupam Biswas", "Junior Assistant", "biswas.anupam@adm.iitkgp.ac.in"),
];
// PhySoc office bearers, from the society's own team page.
export const physocTeam: [string, string][] = [["Bhoomik Modi", "President"], ["Neeraj Laikara", "Vice President"], ["Sagarneel Ghoshal", "Advisor"], ["Sanjay", "Advisor"], ["Kazi Wasim Raj", "Social Chair"], ["Harsh Gupta", "Ansatz Editor-in-Chief"]];
// `message` holds the student's own words only. `about` is a line about them, shown until they send a message.
export const studentVoices: { name: string; year: string; message?: string; about?: string }[] = [
  { name: "Neeraj Laikara", year: "Third-year undergraduate", message: "Being a Physics student at IIT Kharagpur is much more than just lectures, equations and examinations. It’s about curiosity, friendships, late-night chats, exploring ideas and learning beyond the classroom. Each experience is part of the journey, whether it's interacting with professors, working on projects, organizing events or building a close-knit departmental community." },
  { name: "Kazi Wasim Raj", year: "Third-year undergraduate", message: "Most of us came to KGP with a JEE rank and a vague idea that physics was \"the interesting one\". Nobody told us how much of it would happen outside the classroom: on the cycle ride back, still arguing about question 3, or in the hostel at 2 a.m., when four people have four different answers and all of them look right. In between, there is PhySoc with its Integration Bee and Quantum Computation Cup, there is Illumination and Spring Fest, and there is chai that fixes almost everything. Some weeks are just deadlines, but there is always a senior who has survived the same course and a friend who is equally lost. If you are joining us soon, bring your questions. And a good cycle." },
  { name: "Harsh Gupta", year: "Third-year undergraduate", about: "Harsh is Editor-in-Chief of Ansatz, the physics magazine that PhySoc students write and edit." },
];
