import seoRulesData from "./seo-rules.json";
import seoExcelMap from "./seo_excel_map.json";

export interface Locality {
  name: string;
  slug: string;
  city: "Ahmedabad" | "Gandhinagar";
}

export interface CategoryRule {
  category: string;
  prefix: string;
  type: "buy" | "rent";
  intent: string;
  title_template: string;
  meta_template: string;
  aeo_template: string;
}

export interface SeoPageDetails {
  slug: string;
  category: string;
  locality: string;
  localitySlug: string;
  city: "Ahmedabad" | "Gandhinagar";
  type: "buy" | "rent";
  pageTitle: string;
  metaTitle: string;
  metaDescription: string;
  aeoAnswerSnippet: string;
  h1: string;
  targetKeyword: string;
  searchIntent: string;
  canonicalUrl: string;
  crossLinkUrl: string;
  oppositeCityUrl?: string;
  relatedCategories: { title: string; url: string }[];
  localityList: Locality[];
}

export const ahmedabadLocalities: Locality[] = seoRulesData.ahmedabadLocalities as Locality[];
export const gandhinagarLocalities: Locality[] = seoRulesData.gandhinagarLocalities as Locality[];
export const allLocalities: Locality[] = [...ahmedabadLocalities, ...gandhinagarLocalities];

const buyRules: CategoryRule[] = seoRulesData.buyRules as CategoryRule[];
const rentRules: CategoryRule[] = seoRulesData.rentRules as CategoryRule[];

const allRulesSorted: CategoryRule[] = [...buyRules, ...rentRules].sort(
  (a, b) => b.prefix.length - a.prefix.length
);

const localityMap = new Map<string, Locality>(
  allLocalities.map((loc) => [loc.slug, loc])
);

/**
 * Returns top sample slugs for sitemap generation.
 */
export function getTopSeoPageSlugs(limit: number = 100): string[] {
  return Object.keys(seoExcelMap).slice(0, limit);
}

/**
 * High-performance O(1) slug resolution for all 30,724 Excel landing page URLs.
 */
export function getSeoPageDataBySlug(rawSlug: string): SeoPageDetails | null {
  const cleanSlug = rawSlug.replace(/^\/property-search\//, "").replace(/\/$/, "");

  // 1. Direct O(1) lookup from the extracted Excel Master Map (30,724 exact URLs)
  const excelMatch = (seoExcelMap as Record<string, any>)[cleanSlug];
  if (excelMatch) {
    const cityList = excelMatch.city === "Gandhinagar" ? gandhinagarLocalities : ahmedabadLocalities;
    return {
      ...excelMatch,
      city: excelMatch.city as "Ahmedabad" | "Gandhinagar",
      type: excelMatch.type as "buy" | "rent",
      relatedCategories: [
        { title: `Properties for Sale in ${excelMatch.locality}`, url: `/property-search/properties-for-sale-in-${excelMatch.localitySlug}-${excelMatch.city.toLowerCase()}` },
        { title: `Flats for Rent in ${excelMatch.locality}`, url: `/property-search/flats-for-rent-in-${excelMatch.localitySlug}-${excelMatch.city.toLowerCase()}` },
        { title: `Villas in ${excelMatch.locality}`, url: `/property-search/villas-for-sale-in-${excelMatch.localitySlug}-${excelMatch.city.toLowerCase()}` },
        { title: `Commercial Property in ${excelMatch.locality}`, url: `/property-search/commercial-property-for-sale-in-${excelMatch.localitySlug}-${excelMatch.city.toLowerCase()}` }
      ],
      localityList: cityList
    };
  }

  // 2. Pattern-matching fallback generator
  let city: "Ahmedabad" | "Gandhinagar" | null = null;
  let citySlug = "";
  let locPart = "";

  if (cleanSlug.endsWith("-gandhinagar")) {
    city = "Gandhinagar";
    citySlug = "gandhinagar";
    locPart = cleanSlug.slice(0, -"-gandhinagar".length);
  } else if (cleanSlug.endsWith("-ahmedabad")) {
    city = "Ahmedabad";
    citySlug = "ahmedabad";
    locPart = cleanSlug.slice(0, -"-ahmedabad".length);
  } else {
    return null;
  }

  for (const rule of allRulesSorted) {
    const prefixIn = `${rule.prefix}-in-`;
    if (locPart.startsWith(prefixIn)) {
      const locSlug = locPart.slice(prefixIn.length);
      const locObj = localityMap.get(locSlug);

      if (locObj) {
        const localityName = locObj.name;
        const cityName = city;

        const title = rule.title_template
          .replace(/\{locality\}/g, localityName)
          .replace(/\{city\}/g, cityName);

        const meta = rule.meta_template
          .replace(/\{locality\}/g, localityName)
          .replace(/\{city\}/g, cityName);

        const aeo = rule.aeo_template
          .replace(/\{locality\}/g, localityName)
          .replace(/\{city\}/g, cityName);

        const oppositeType = rule.type === "buy" ? "rent" : "buy";
        const oppRules = oppositeType === "rent" ? rentRules : buyRules;
        const targetCategoryBase = rule.category
          .replace("for Sale", "for Rent")
          .replace("for Rent", "for Sale");

        const matchingOppRule =
          oppRules.find((r) => r.category === targetCategoryBase) || oppRules[0];

        const crossLinkUrl = `/property-search/${matchingOppRule.prefix}-in-${locSlug}-${citySlug}`;

        const localityList = cityName === "Ahmedabad" ? ahmedabadLocalities : gandhinagarLocalities;

        return {
          slug: cleanSlug,
          category: rule.category,
          locality: localityName,
          localitySlug: locSlug,
          city: cityName,
          type: rule.type,
          pageTitle: `${title} | EstateNest`,
          metaTitle: `${title} | EstateNest`,
          metaDescription: meta,
          aeoAnswerSnippet: aeo,
          h1: title,
          targetKeyword: `${rule.category} in ${localityName}, ${cityName}`,
          searchIntent: rule.intent,
          canonicalUrl: `https://estatenest.in/property-search/${cleanSlug}`,
          crossLinkUrl,
          relatedCategories: [
            { title: `Flats for Sale in ${localityName}`, url: `/property-search/flats-for-sale-in-${locSlug}-${citySlug}` },
            { title: `Flats for Rent in ${localityName}`, url: `/property-search/flats-for-rent-in-${locSlug}-${citySlug}` },
            { title: `Villas in ${localityName}`, url: `/property-search/villas-for-sale-in-${locSlug}-${citySlug}` },
            { title: `Commercial Property in ${localityName}`, url: `/property-search/commercial-property-for-sale-in-${locSlug}-${citySlug}` }
          ],
          localityList
        };
      }
    }
  }

  return null;
}
