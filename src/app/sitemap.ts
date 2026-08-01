import { MetadataRoute } from "next";
import { getAllProperties } from "@/data/properties";
import { seoPagesData } from "@/data/seo-pages";
import { getTopSeoPageSlugs } from "@/data/seo-master";
import { all13Tools } from "@/data/tools";
import { siteConfig } from "@/config/siteConfig";

/**
 * Dynamic Sitemap Generator adhering to Google's 50,000 URL / 50MB per sitemap limit.
 * Next.js automatically generates a master sitemap index (/sitemap.xml) pointing to:
 * - /sitemap/0.xml (Static core pages & tools)
 * - /sitemap/1.xml (Property detail pages for 4,166 listings)
 * - /sitemap/2.xml (Micro-market locality search landing pages)
 */
export async function generateSitemaps() {
  return [{ id: 0 }, { id: 1 }, { id: 2 }];
}

export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  if (Number(id) === 0) {
    // 1. Static Base Routes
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
      "/map",
      "/terms",
      "/privacy",
      "/blog/rera-gujarat-guide",
    ].map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: route === "" ? 1.0 : 0.8,
    }));

    // 2. 13 Tool & Calculator Pages
    const toolRoutes = all13Tools.map((tool) => ({
      url: `${baseUrl}${tool.href}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

    return [...staticRoutes, ...toolRoutes];
  }

  if (Number(id) === 1) {
    // 3. Property Detail Pages (4,166 dataset properties)
    const properties = getAllProperties();
    return properties.map((p) => ({
      url: `${baseUrl}/property/${p.slug || p.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    }));
  }

  if (Number(id) === 2) {
    // 4. Legacy Programmatic SEO Routes
    const seoPageRoutes = seoPagesData.map((page) => ({
      url: `${baseUrl}${page.slug.endsWith("/") ? page.slug.slice(0, -1) : page.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: page.priority === "High" ? 0.9 : 0.7,
    }));

    // 5. Generated Micro-Market SEO/AEO Routes
    const masterSampleSlugs = getTopSeoPageSlugs(4);
    const masterSeoRoutes = masterSampleSlugs.map((slug) => ({
      url: `${baseUrl}/property-search/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

    return [...seoPageRoutes, ...masterSeoRoutes];
  }

  return [];
}
