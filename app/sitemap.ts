export const dynamic = "force-static";

import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aureviahealthcare.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/contact",
    "/free-consultation",
    "/terms-conditions",
    "/privacy-policy",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changefreq: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  return staticRoutes;
}

