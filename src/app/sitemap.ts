import type { MetadataRoute } from "next";
import { searchIndex } from "@/content/site";
import { siteUrl } from "@/lib/config";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return ["", ...searchIndex.map((x) => x.path)].map((path) => ({ url: `${siteUrl}${path}/` })); }
