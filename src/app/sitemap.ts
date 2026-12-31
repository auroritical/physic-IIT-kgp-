import type { MetadataRoute } from "next";
import { allPages } from "@/content/site";
import { siteUrl } from "@/lib/config";
export default function sitemap(): MetadataRoute.Sitemap { return ["", ...allPages.map((x) => x.path)].map((path) => ({ url: siteUrl + path })); }
