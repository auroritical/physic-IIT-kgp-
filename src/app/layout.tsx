import type { Metadata } from "next";
import "@fontsource-variable/stix-two-text";
import "@fontsource-variable/libre-franklin";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/content/site";
import { approved, siteUrl } from "@/lib/config";

const name = "Department of Physics, IIT Kharagpur";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: name, template: `%s | ${name}` },
  description: "Programmes, research, people and events at the Department of Physics, Indian Institute of Technology Kharagpur.",
  robots: approved ? undefined : { index: false, follow: false },
};
const nav = site.map((s) => ({ title: s.title, path: `/${s.slug}`, children: (s.children ?? []).map((c) => ({ title: c.title, path: `/${s.slug}/${c.slug}` })) }));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>
    <a className="skip" href="#content">Skip to content</a>
    {!approved && <p className="preview-strip">Preview of a proposed design. This is not the official website of the department.</p>}
    <Header nav={nav} /><main id="content">{children}</main><Footer />
  </body></html>;
}
