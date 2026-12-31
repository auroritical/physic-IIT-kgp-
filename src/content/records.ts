import { msc, mtech, bs, type Curriculum } from "./curriculum";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Laboratory names: "Research Laboratories" on iitkgp.ac.in/department/PH (teaching laboratories left out).
export const labs = ["Advanced Condensed Matter Laboratory (FIST)", "Atmospheric Physics (Computational)", "Condensed Matter Physics Laboratory", "Double Beta Decay Simulations", "Electronic Materials", "Ferroelectronics, Multiferroics and Thermoelectrics", "Magnetism and Magnetic Materials", "Microscience", "Non-linear Instability", "Nuclear Physics", "Radiation Measurements and Systems Laboratory", "Raman Spectroscopy", "Semiconductor Laboratory", "Solid State Ionics and Material Processing", "Spintronics and Magnetic Materials"].map((name) => ({ name, slug: slug(name) }));

// Teaching laboratories come from the laboratory courses in the official curricula.
const labCourses = (...list: Curriculum[]) => {
  const seen = new Map<string, string>();
  list.forEach((x) => x.years.forEach((y) => y.terms.forEach((t) => t.courses.forEach((c) => { if (c.code.startsWith("PH") && /\bLab/.test(c.title)) seen.set(c.code, c.title); }))));
  return [...seen].map(([code, title]) => ({ code, title }));
};
export const ugLabs = labCourses(bs);
export const pgLabs = labCourses(msc, mtech);

// Source: https://www.iitkgp.ac.in/prize-medals-awards
export type Award = { name: string; level: "Undergraduate awards" | "Postgraduate awards"; eligibility: string; criteria: string };
export const awards: Award[] = [
  { name: "Institute Silver Medal (undergraduate)", level: "Undergraduate awards", eligibility: "Graduating undergraduate students. The institute's page does not yet name the B.S. programme, so this needs confirming.", criteria: "Highest CGPA in the graduating course." },
  { name: "Chairman, Board of Governors Gold Medal", level: "Undergraduate awards", eligibility: "Outgoing students with disabilities, with a CGPA of at least 8.00.", criteria: "Best all-round performance: 80 per cent academic record and 20 per cent extra-academic activity." },
  { name: "Prof. J. C. Bose Memorial Gold Medal", level: "Postgraduate awards", eligibility: "Graduating students of the two-year M.Sc. courses in the science departments.", criteria: "Highest CGPA at the end of the fourth semester." },
  { name: "Institute Silver Medal (M.Sc.)", level: "Postgraduate awards", eligibility: "Graduating students of the two-year M.Sc. courses.", criteria: "Highest CGPA in the graduating course at the end of the fourth semester." },
];

// Sample entries below show layout, filters and page numbers; replace them with real ones.
export const papers = [2026, 2025, 2024, 2023, 2022].flatMap((year) => [1, 2, 3].map((i) => ({ year, title: `Research paper title XYZ ${year}-${i}`, authors: `Author XYZ ${i}, Co-author XYZ`, journal: "Journal name to be added", faculty: `Prof. XYZ ${i}`, doi: "" })));
export const newsCategories = ["Department announcements", "Research achievements", "Faculty news", "Student achievements", "Academic updates", "Awards", "Events"];
export const news = Array.from({ length: 14 }, (_, i) => ({ slug: `sample-${i + 1}`, title: `News title XYZ ${i + 1}`, category: newsCategories[i % newsCategories.length], date: "Date to be added", summary: "A short description of the story will appear here." }));
export type Opening = { title: string; group: string; description: string; eligibility: string; apply: string; dates: string; document?: string };
const sampleOpening = (title: string): Opening => ({ title, group: "Research group XYZ", description: "Short description to be added.", eligibility: "To be added.", apply: "To be added.", dates: "Opening and closing dates to be added." });
export const openings: { category: string; items: Opening[] }[] = [
  { category: "Faculty positions", items: [sampleOpening("Faculty position XYZ")] },
  { category: "Postdoctoral positions", items: [sampleOpening("Postdoctoral Fellow XYZ")] },
  { category: "Other opportunities", items: [sampleOpening("Project position XYZ")] },
];
