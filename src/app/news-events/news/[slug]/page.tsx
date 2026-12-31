import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import { ImagePlaceholder } from "@/components/ui";
import { news } from "@/content/records";
import { findPage } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => news.map((x) => ({ slug: x.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug, n = news.find((x) => x.slug === slug);
  return { title: n?.title, description: n?.summary };
}
export default async function Story({ params }: Props) {
  const slug = (await params).slug, n = news.find((x) => x.slug === slug);
  if (!n) notFound();
  const parent = findPage("/news-events/news")!;
  return <Shell current={parent} title={n.title} intro={`${n.date}. ${n.category}`} trail={[...parent.trail, { title: "Department News", path: parent.path }]} path={`${parent.path}/${slug}`} banner={false}>
    <ImagePlaceholder label="News photograph" className="article-photo" /><p>{n.summary}</p><p>The full article will appear here.</p></Shell>;
}
