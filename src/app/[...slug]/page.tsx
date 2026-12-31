import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { Blocks } from "@/components/ui";
import { allPages, findPage } from "@/content/site";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => allPages.map((x) => ({ slug: x.path.slice(1).split("/") }));
const resolve = async (params: Props["params"]) => findPage("/" + (await params).slug.join("/"));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const title = r.page.heading ?? r.page.title;
  return { title: r.trail.length > 1 ? `${title}, ${r.trail.at(-1)!.title}` : title, description: r.page.intro, alternates: { canonical: r.path + "/" } };
}
export default async function InnerPage({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  return <Shell current={r}><Blocks current={r} /></Shell>;
}
