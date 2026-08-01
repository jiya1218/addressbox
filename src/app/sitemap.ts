import { MetadataRoute } from "next";
import { getAllProperties } from "@/data/properties";
import { seoPagesData } from "@/data/seo-pages";
import { getTopSeoPageSlugs } from "@/data/seo-master";
import { all13Tools } from "@/data/tools";
import { siteConfig } from "@/config/siteConfig";

/**
 * Single Unified Sitemap Generator for EstateNest / AddressBox
 * Serves automatically at /sitemap.xml
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url || "https://estatenest-ten.vercel.app";

  // 1. Static Core Routes
  const staticRoutes = [
    "",
    "/buy",
    "/rent",
    "/commercial",
    "/pg",
    "/plots",
    "/land",
    "/pricing",
    "/requirements",
    "/valuation",
    "/post-property",
    "/builders",
    "/property-in-ahmedabad",
    "/property-in-gandhinagar",
    "/tools",
    "/map",
    "/terms",
    "/privacy",
    "/blog/rera-gujarat-guide",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  // 2. 13 Tool & Calculator Pages
  const toolRoutes = all13Tools.map((tool) => ({
    url: `${baseUrl}${tool.href}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  // 3. Featured Property Detail Pages
  const properties = getAllProperties().slice(0, 100);
  const propertyRoutes = properties.map((p) => ({
    url: `${baseUrl}/property/${p.slug || p.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  // 4. Micro-Market SEO Routes
  const masterSampleSlugs = getTopSeoPageSlugs(4).slice(0, 50);
  const masterSeoRoutes = masterSampleSlugs.map((slug) => ({
    url: `${baseUrl}/property-search/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...toolRoutes, ...propertyRoutes, ...masterSeoRoutes];
}
