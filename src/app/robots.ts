import type { MetadataRoute } from "next";
import { approved, siteUrl } from "@/lib/config";
export default function robots(): MetadataRoute.Robots {
  return approved ? { rules: { userAgent: "*", allow: "/", disallow: "/search" }, sitemap: `${siteUrl}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
}
