import { NextResponse } from "next/server";
import { siteConfig } from "@/config/siteConfig";
import { all13Tools } from "@/data/tools";
import { getAllProperties } from "@/data/properties";

export async function GET() {
  const baseUrl = siteConfig.url || "https://estatenest-ten.vercel.app";

  const staticUrls = [
    "",
    "/buy",
    "/rent",
    "/commercial",
    "/pg",
    "/plots",
    "/land",
    "/requirements",
    "/valuation",
    "/post-property",
    "/builders",
    "/property-in-ahmedabad",
    "/property-in-gandhinagar",
    "/tools",
    "/terms",
    "/privacy",
  ];

  const properties = getAllProperties().slice(0, 50);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${staticUrls.map(url => `
  <url>
    <loc>${baseUrl}${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${url === "" ? "1.0" : "0.8"}</priority>
  </url>`).join("")}
  ${all13Tools.map(tool => `
  <url>
    <loc>${baseUrl}${tool.href}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`).join("")}
  ${properties.map(p => `
  <url>
    <loc>${baseUrl}/property/${p.slug || p.id}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.75</priority>
  </url>`).join("")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "text/xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate",
    },
  });
}
