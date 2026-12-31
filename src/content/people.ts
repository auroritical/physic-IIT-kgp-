export { faculty, facultyAreas, type Faculty } from "./faculty";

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
