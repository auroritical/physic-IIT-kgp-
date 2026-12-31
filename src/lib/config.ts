export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
// Search engines stay blocked until the site is live on its IIT Kharagpur address.
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
// Hidden for now at the department's request. Change to true to bring back the header search and the Support page links.
export const showSearch = false;
export const showSupport = false;
const PHYSOC_CALENDAR = "409587cb401864dd7f1f5d6dfd125ad3c3b4bf13018a20940bd4d6809d12ff13@group.calendar.google.com";
export const calendarId = process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_ID || PHYSOC_CALENDAR;
export const usingPhysocCalendar = calendarId === PHYSOC_CALENDAR;
