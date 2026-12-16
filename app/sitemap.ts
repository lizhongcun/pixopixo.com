import type { MetadataRoute } from "next";
import { siteConfig } from "@/src/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.domain;
  return ["", "/about", "/contact", "/privacy", "/terms", "/community-guidelines", "/support", "/delete-account"].map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: path ? "yearly" : "monthly", priority: path ? 0.6 : 1 }));
}
