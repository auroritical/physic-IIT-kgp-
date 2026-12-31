// Names and profile links: Physics faculty list on iitkgp.ac.in (1 January 2027).
// Designation, email and interests are filled only where they were read from the member's official profile.
export type Faculty = { slug: string; name: string; official: string; designation?: string; position?: string; email?: string; interests: string[] };
const list = `Achintya Dhar|ph-YmVEUnNlL3dSZ0dFZnlNYklrUGxkUT09
Ajay Kumar Singh|ph-singh
Alpana Nayak|ph-anayak
Amal Kumar Das|ph-amal
Amar Nath Gupta|ph-ang
Amreesh Chandra|ph-achandra
Aniket Patra|ph-patraaniket177
Aniruddha Bhattacharya|EC/faculty/ec-anbh303
Anushree Roy|ph-anushree
Arghya Taraphder|ph-dE9IWDdjUVAwWk1FVU5zU1JQRG5kZz09
Debamalya Banerjee|ph-debamalya
Debmalya Chakraborty|ph-debmalya.chakraborty
Debraj Choudhury|ph-debraj
Dibyashree Sengupta|ph-dibyashree
Dipak Kumar Goswami|ph-dipak
Jagannath Sutradhar|ph-jagannath_sutradhar
Jyotirmoy Bhattacharya|ph-jyoti
Kamal Lochan Panigrahi|ph-panigrahi
Kamalesh Jana|ph-kjana
Kartick Tarafder|ph-kartick
Maruthi Manoj Brundavanam|ph-bmmanoj
Nitin Kaushal|ph-nkaushal
Partha Roy Chaudhuri|ph-roycp
Pintu Patra|ph-pintupatra
Poornachandra Sekhar Burada|ph-psburada
Pragya Shukla|ph-shukla
Prasanta Kumar Datta|ph-pkdatta
Raghunath Ghara|ph-rghara
Rickmoy Samanta|ph-rickmoysamanta
Rimi Banerjee|ph-banerjeerimi26
Saikat Das|ph-saikat
Sajal Dhara|ph-sajaldhara
Samit Kumar Ray|ph-physkr
Samudra Roy|ph-samudra.roy
Sandipan Sengupta|ph-sandipan
Sanjeev Kumar Srivastava|ph-sanjeev
Sayan Kar|ph-sayan
Shivakiran B N Bhaktha|ph-kiranbhaktha
Sitikantha Dhurjati Das|ph-sitikantha.das
Somnath Bharadwaj|ph-somnath
Sonjoy Majumder|ph-sonjoym
Soumangsu Bhusan Chakraborty|ph-soumangsu
Sudhansu Sekhar Mandal|ph-sudhansu
Sugata Pratik Khastgir|ph-pratik
Tamoghna Das|ph-tamoghna
Tapan Kumar Nath|ph-tnath
Tirtha Sankar Ray|ph-tsray
Vishwanath Shukla|ph-vishwanath.shukla`;
const details: Record<string, Partial<Faculty>> = {
  "Achintya Dhar": { designation: "Professor", email: "adhar@phy.iitkgp.ac.in", interests: ["Organic Electronics", "Solar Photovoltaics", "Semiconductor Thin Films", "Thin Film Heterostructure"] },
  "Alpana Nayak": { email: "anayak@phy.iitkgp.ac.in" },
  "Aniket Patra": { email: "patraaniket177@phy.iitkgp.ac.in" },
  "Saikat Das": { designation: "Assistant Professor", email: "saikat@phy.iitkgp.ac.in", interests: ["Quantum Materials and Applications", "Experimental Condensed Matter Physics", "Thin Film Heterostructure", "Magnetism and Spintronics"] },
  "Sitikantha Dhurjati Das": { designation: "Assistant Professor" },
  "Somnath Bharadwaj": { position: "Head of the Department" },
  "Soumangsu Bhusan Chakraborty": { designation: "Assistant Professor" },
  "Sugata Pratik Khastgir": { designation: "Professor", email: "pratik@phy.iitkgp.ac.in", interests: ["Mathematical Physics", "Integrable Models"] },
};
export const faculty: Faculty[] = list.split("\n").map((row) => {
  const [name, ref] = row.split("|");
  return { slug: name.toLowerCase().replace(/[^a-z]+/g, "-"), name, official: `https://www.iitkgp.ac.in/department/${ref.includes("/") ? ref : "PH/faculty/" + ref}`, interests: [], ...details[name] };
});

// Sample rows. They show the layout and page numbers; replace them with approved entries.
const n = (i: number) => String(i + 1).padStart(2, "0");
export const scholars = Array.from({ length: 45 }, (_, i) => ({ name: `Research Scholar XYZ ${n(i)}`, email: "xyz@phy.iitkgp.ac.in", area: ["Condensed Matter Physics", "Optics and Photonics", "Astrophysics and Cosmology"][i % 3], supervisor: `Prof. XYZ ${1 + (i % 4)}` }));
export const ugBatches = ["First year", "Second year", "Third year", "Fourth year", "Fifth year (B.S.-M.S.)"];
export const pgProgrammes = ["M.Sc. in Physics", "Joint M.Sc.-Ph.D. in Physics", "M.Tech. in Functional Materials and Devices"];
export const ugStudents = ugBatches.flatMap((group, g) => Array.from({ length: 6 }, (_, i) => ({ name: `Student XYZ ${n(g * 6 + i)}`, group, programme: g === 4 ? "B.S.-M.S. in Physics" : "B.S. in Physics" })));
export const pgStudents = pgProgrammes.flatMap((group, g) => Array.from({ length: 8 }, (_, i) => ({ name: `Student XYZ ${n(g * 8 + i)}`, group, programme: group })));
export const postdocs = Array.from({ length: 4 }, (_, i) => ({ name: `Dr. XYZ ${i + 1}`, lines: ["Research area to be added", "Supervisor: Prof. XYZ"] }));
export const labStaff = Array.from({ length: 4 }, (_, i) => ({ name: `XYZ ${i + 1}`, lines: ["Laboratory Assistant", "Responsibility to be added", "Laboratory location to be added"] }));
export const officeStaff = Array.from({ length: 4 }, (_, i) => ({ name: `XYZ ${i + 5}`, lines: ["Office Staff", "Responsibility to be added", "Office location to be added"] }));
