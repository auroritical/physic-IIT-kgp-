// Verified facts. Each group names the source it was checked against (1 January 2027).

// Source: https://www.iitkgp.ac.in/department/PH
export const contact = {
  address: ["Department of Physics", "Indian Institute of Technology Kharagpur", "Kharagpur 721302", "West Bengal, India"],
  email: "hod@phy.iitkgp.ac.in",
  phone: "+91-3222-282286",
};

// Sources: ERP curricula lists (iitkgp.ac.in/curricula-ug, /curricula-pg) and iitkgp.ac.in/department/PH.
// Admission routes and the B.S. to B.S.-M.S. option were supplied by the department team.
export type Programme = { slug: string; name: string; level: "undergraduate" | "graduate"; duration: string; admission: string; summary: string };
export const programmes: Programme[] = [
  { slug: "bs", name: "B.S. in Physics", level: "undergraduate", duration: "Four years, with an option to move to the five-year B.S.-M.S.", admission: "JEE (Advanced) rank", summary: "Core physics, mathematics and laboratory work, followed by electives, a summer internship and a project." },
  { slug: "msc", name: "M.Sc. in Physics", level: "graduate", duration: "Two years", admission: "IIT JAM", summary: "Core theory and laboratory courses in the first year, then electives and a two-semester project." },
  { slug: "msc-phd", name: "Joint M.Sc.-Ph.D. in Physics", level: "graduate", duration: "M.Sc. followed by doctoral research", admission: "IIT JAM", summary: "A combined route from postgraduate courses to doctoral research." },
  { slug: "mtech", name: "M.Tech. in Functional Materials and Devices", level: "graduate", duration: "Two years", admission: "GATE", summary: "Functional materials, quantum devices and computational design, with a three-semester project." },
  { slug: "phd", name: "Ph.D. in Physics", level: "graduate", duration: "Set by institute rules", admission: "The institute's Ph.D. admission process", summary: "Doctoral research supervised by the department's faculty." },
];

// Source: https://www.iitkgp.ac.in/department/PH (selection from the published list)
export const researchAreas = [
  "Astrophysics and Cosmology", "Atomic and Molecular Physics", "Biophysics", "Condensed Matter Physics",
  "Mathematical Physics", "Nonlinear Dynamics and Hydrodynamics", "Nuclear and High-Energy Physics",
  "Optics and Photonics", "Quantum Information", "Statistical Physics",
];

// Source: https://physociitkgp.org/
export const physocSocial = [
  { label: "Instagram", href: "https://www.instagram.com/PhySoc_IItKGP/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/phy-soc-iit-kharagpur/" },
  { label: "YouTube", href: "https://www.youtube.com/@PhySoc-IITKGP" },
];
