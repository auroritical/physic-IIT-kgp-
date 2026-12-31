import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/lib/config";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return allowIndexing ? { rules: { userAgent: "*", allow: "/", disallow: "/search" }, sitemap: `${siteUrl}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
}
