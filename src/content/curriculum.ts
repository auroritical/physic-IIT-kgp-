// Copied from the institute's ERP curriculum pages on 1 January 2027. Do not edit from memory; check the source link.
const ERP = "https://erp.iitkgp.ac.in/ERPWebServices/curricula/CurriculaSubjectsList.jsp?curr_type=NEW";
export type Course = { code: string; title: string; ltp: string; credits: string };
export type Term = { name: string; courses: Course[]; slots?: string[] };
export type Curriculum = { id: string; title: string; source: string; years: { name: string; terms: Term[] }[] };

const c = (rows: string): Course[] => rows.trim().split("\n").map((r) => { const [code, title, ltp, credits] = r.split("|"); return { code, title, ltp, credits }; });

export const bs: Curriculum = { id: "bs", title: "B.S. in Physics", source: `${ERP}&splCode=PH2&stuType=UG`, years: [
  { name: "First year", terms: [{ name: "Semesters 1 and 2 (listed together in the official curriculum)", courses: c(`
BS10003|Science of Living Systems|2-0-0|2
CE13003|Engineering Drawing and Computer Graphics|1-0-3|3
CS10003|Programming and Data Structures|3-0-0|3
CS19003|Programming and Data Structures Laboratory|0-0-3|2
CY11003|Chemistry|3-1-0|4
CY19003|Chemistry Laboratory|0-0-3|2
DY17003|DIY Project|0-0-3|2
EA10007|Extra Academic Activity I|0-0-3|1
EA10008|Extra Academic Activity II|0-0-3|1
EE11003|Electrical Technology|3-1-0|4
EN19003|Engineering Laboratory|0-0-3|2
EV10003|Environmental Science|2-0-0|2
HS13003|English for Communication|2-0-2|3
MA11003|Advanced Calculus|3-1-0|4
MA11004|Linear Algebra, Numerical and Complex Analysis|3-1-0|4
ME11003|Basic Engineering Mechanics|3-1-0|4
PH11003|Physics of Waves|3-1-0|4
PH19003|Physics Laboratory|0-0-3|2`) }] },
  { name: "Second year", terms: [{ name: "Semester 3", courses: c(`
EC21201|Basic Electronics|3-1-0|4
PH21205|Classical Dynamics and Special Relativity|3-1-0|4
MA20205|Probability and Statistics|3-0-0|3
PH21209|Electromagnetism|3-1-0|4
EC29201|Basic Electronics Laboratory|0-0-3|2
PH29205|General Properties of Matter Lab|0-0-3|2
PH29207|Electromagnetism Lab|0-0-3|2
EA19003|Extra Academic Activity III|0-0-3|1`) }, { name: "Semester 4", courses: c(`
PH21212|Quantum Physics|3-1-0|4
PH21210|Thermal Physics|3-1-0|4
PH21214|Optics|3-1-0|4
PH29208|Thermal Physics Lab|0-0-3|2
PH20206|Mathematics for Physics I|3-0-0|3
PH29212|Optics Lab|0-0-3|2
EA19004|Extra Academic Activity IV|0-0-3|1`), slots: ["HSS-Breadth I"] }] },
  { name: "Third year", terms: [{ name: "Semester 5", courses: c(`
PH31207|Classical Mechanics|3-1-0|4
PH31205|Electrodynamics|3-1-0|4
PH30207|Mathematics for Physics II|3-0-0|3
PH31201|Quantum Mechanics|3-1-0|4
PH30201|Computational Physics|2-0-0|2
PH39209|Computational Physics Lab|0-0-3|2
PH39201|Modern Physics Lab|0-0-3|2`), slots: ["Breadth Elective I"] }, { name: "Semester 6", courses: c(`
PH30210|Nuclear Physics|3-0-0|3
PH30202|Atomic and Molecular Physics|3-0-0|3
PH30204|Condensed Matter Physics|3-0-0|3
PH31202|Statistical Physics|3-1-0|4
PH39204|Nuclear Physics Lab|0-0-3|2
PH39202|Condensed Matter Physics Lab|0-0-3|2
PH39214|Spectroscopy Lab|0-0-3|2`), slots: ["Depth Elective I"] }] },
  { name: "Fourth year", terms: [{ name: "Semester 7", courses: c(`PH48201|Summer Internship|0-0-0|2`), slots: ["Depth/Breadth Elective I", "Depth Elective II", "Depth Elective III", "Project I"] },
    { name: "Semester 8", courses: c(`
PH49201|Innovation Lab|0-0-3|2
PH40204|Particle Physics|3-0-0|3`), slots: ["Depth/Breadth Elective II", "Depth/Breadth Elective III", "Project II"] }] },
] };

export const msc: Curriculum = { id: "msc", title: "M.Sc. in Physics", source: `${ERP}&splCode=PH4&stuType=UG`, years: [
  { name: "First year", terms: [{ name: "Semester 1", courses: c(`
GE10001|Gender Sensitization|0-0-0|0
PH31207|Classical Mechanics|3-1-0|4
PH31205|Electrodynamics|3-1-0|4
PH41205|Mathematical Methods for Physicists|3-1-0|4
PH31201|Quantum Mechanics|3-1-0|4
PH30201|Computational Physics|2-0-0|2
PH39209|Computational Physics Lab|0-0-3|2
PH39201|Modern Physics Lab|0-0-3|2
PH39205|Electromagnetism and Optics Lab|0-0-3|2`) }, { name: "Semester 2", courses: c(`
PH30210|Nuclear Physics|3-0-0|3
PH30202|Atomic and Molecular Physics|3-0-0|3
PH30204|Condensed Matter Physics|3-0-0|3
PH31202|Statistical Physics|3-1-0|4
PH39204|Nuclear Physics Lab|0-0-3|2
PH39206|Condensed Matter Physics Lab I|0-0-3|2
PH39214|Spectroscopy Lab|0-0-3|2`), slots: ["Depth Elective I"] }] },
  { name: "Second year", terms: [{ name: "Semester 3", courses: c(`
PH40203|Condensed Matter Physics II|3-0-0|3
PH49201|Innovation Lab|0-0-3|2
PH49203|Condensed Matter Physics Lab II|0-0-3|2
PH40201|Modern Optics|3-0-0|3
PH48201|Summer Internship|0-0-0|2`), slots: ["Breadth Elective I", "Depth Elective II", "Project I"] }, { name: "Semester 4", courses: c(`
PH40204|Particle Physics|3-0-0|3
PH40202|Order and Chaos|3-0-0|3`), slots: ["Breadth Elective II", "Depth Elective III", "Depth Elective IV", "Project II"] }] },
] };

export const mtech: Curriculum = { id: "mtech", title: "M.Tech. in Functional Materials and Devices", source: `${ERP}&splCode=PH3&stuType=PG`, years: [
  { name: "First year", terms: [{ name: "Semester 1", courses: c(`
GE10001|Gender Sensitization|0-0-0|0
PH61201|Advances in Functional Materials|3-1-0|4
PH61013|Principles of Quantum Devices|3-1-0|4
PH69007|FMD Laboratory I|0-0-6|4
PH69245|Seminar|0-0-3|2`), slots: ["Depth Elective I", "Depth Elective II", "Depth Elective III"] }, { name: "Semester 2", courses: c(`
PH60016|Experimental Techniques for Functional Materials|4-0-0|4
PH62002|Computational Methods for Materials Design|2-0-3|4
PH69202|FMD Laboratory|0-0-3|2`), slots: ["Breadth Elective I", "Depth/Breadth Elective I", "Depth Elective IV", "Project I"] }] },
  { name: "Second year", terms: [{ name: "Semester 3", courses: c(`PH68221|Summer Internship|0-0-6|4`), slots: ["Project II"] }, { name: "Semester 4", courses: [], slots: ["Project III"] }] },
] };
