import type { Metadata } from "next";
import "@fontsource-variable/noto-serif-display";
import "@fontsource-variable/noto-serif";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "@fontsource/lato/900.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { childLinks, site } from "@/content/site";
import { allowIndexing, siteUrl } from "@/lib/config";

const name = "Department of Physics, IIT Kharagpur";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: name, template: `%s | ${name}` },
  description: "Programmes, research, people and events at the Department of Physics, Indian Institute of Technology Kharagpur.",
  robots: allowIndexing ? undefined : { index: false, follow: false },
};
const nav = site.map((s) => ({ title: s.title, path: `/${s.slug}`, children: s.children ? childLinks(s, `/${s.slug}`) : [] }));

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>
    <a className="skip" href="#content">Skip to content</a>
    <Header nav={nav} /><main id="content">{children}</main><Footer />
  </body></html>;
}
