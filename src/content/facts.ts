// Verified facts only. Each entry names the source it was checked against (1 January 2027).

// Source: https://www.iitkgp.ac.in/department/PH
export const contact = {
  address: ["Department of Physics", "Indian Institute of Technology Kharagpur", "Kharagpur 721302", "West Bengal, India"],
  email: "hod@phy.iitkgp.ac.in",
  phone: "+91-3222-282286",
};

export type Programme = { name: string; level: "undergraduate" | "graduate"; summary: string; code?: string; status?: string };

// Sources: ERP curricula lists linked from iitkgp.ac.in/curricula-ug and /curricula-pg;
// the joint M.Sc.-Ph.D. and Ph.D. come from iitkgp.ac.in/department/PH.
export const programmes: Programme[] = [
  { name: "B.S. in Physics", level: "undergraduate", code: "PH2", summary: "Four-year undergraduate programme. Eligible students can move to a five-year B.S.-M.S. after the third year, subject to institute rules." },
  { name: "Double Major in Physics", level: "undergraduate", code: "DM_PH2", summary: "A second major in Physics, listed in the institute's undergraduate curricula." },
  { name: "Physics with Financial Engineering", level: "undergraduate", code: "PHJ", summary: "A combined curriculum listed by the institute under the Department of Physics." },
  { name: "Physics with Engineering Entrepreneurship", level: "undergraduate", code: "PHK", summary: "A combined curriculum listed by the institute under the Department of Physics." },
  { name: "M.Sc. in Physics", level: "graduate", code: "PH4", summary: "Two-year postgraduate programme in Physics." },
  { name: "Joint M.Sc.-Ph.D. in Physics", level: "graduate", summary: "A combined route from postgraduate study to doctoral research.", status: "Current intake to be confirmed by the department" },
  { name: "Solid State Technology", level: "graduate", code: "PH2", summary: "Postgraduate (M.Tech.) specialisation offered by the department.", status: "Current intake to be confirmed by the department" },
  { name: "Functional Materials and Devices", level: "graduate", code: "PH3", summary: "Postgraduate specialisation listed under the Department of Physics.", status: "Degree title and current intake to be confirmed by the department" },
  { name: "Ph.D. in Physics", level: "graduate", summary: "Doctoral research supervised by the department's faculty." },
];

// Source: https://www.iitkgp.ac.in/department/PH (selection; grouping to be confirmed by the department)
export const researchAreas = [
  "Astrophysics and Cosmology", "Atomic and Molecular Physics", "Biophysics", "Condensed Matter Physics",
  "Nonlinear Dynamics and Hydrodynamics", "Nuclear and High-Energy Physics", "Optics and Photonics",
  "Quantum Information", "Statistical Physics",
];

// Source: https://physociitkgp.org/
export const physoc = {
  site: "https://physociitkgp.org/",
  email: "phyiitkharagpur@gmail.com",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/PhySoc_IItKGP/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/phy-soc-iit-kharagpur/" },
    { label: "YouTube", href: "https://www.youtube.com/@PhySoc-IITKGP" },
  ],
};
