import seoRulesData from "./seo-rules.json";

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

// Sort rules by prefix length descending to match longest prefixes first
const allRulesSorted: CategoryRule[] = [...buyRules, ...rentRules].sort(
  (a, b) => b.prefix.length - a.prefix.length
);

const localityMap = new Map<string, Locality>(
  allLocalities.map((loc) => [loc.slug, loc])
);

/**
 * High-performance O(1) slug resolution for all 30,723 landing page URLs.
 */
export function getSeoPageDataBySlug(rawSlug: string): SeoPageDetails | null {
  const cleanSlug = rawSlug.replace(/^\/property-search\//, "").replace(/\/$/, "");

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

        // Find cross-link URL (Buy <-> Rent)
        const oppositeType = rule.type === "buy" ? "rent" : "buy";
        const oppRules = oppositeType === "rent" ? rentRules : buyRules;
        const targetCategoryBase = rule.category
          .replace("for Sale", "for Rent")
          .replace("for Rent", "for Sale");

        const matchingOppRule =
          oppRules.find((r) => r.category === targetCategoryBase) || oppRules[0];

        const crossLinkUrl = `/property-search/${matchingOppRule.prefix}-in-${locSlug}-${citySlug}`;

        // Find opposite city link if same locality exists or city default
        const oppCity = city === "Ahmedabad" ? "Gandhinagar" : "Ahmedabad";
        const oppCityLocList = oppCity === "Ahmedabad" ? ahmedabadLocalities : gandhinagarLocalities;
        const oppLoc = oppCityLocList.find((l) => l.slug === locSlug);
        const oppositeCityUrl = oppLoc
          ? `/property-search/${rule.prefix}-in-${locSlug}-${oppCity.toLowerCase()}`
          : `/property-search/${rule.prefix}-in-${oppCityLocList[0].slug}-${oppCity.toLowerCase()}`;

        // Generate related category links in the same locality
        const sameTypeRules = rule.type === "buy" ? buyRules : rentRules;
        const relatedCategories = sameTypeRules
          .filter((r) => r.prefix !== rule.prefix)
          .slice(0, 8)
          .map((r) => ({
            title: r.title_template
              .replace(/\{locality\}/g, localityName)
              .replace(/\{city\}/g, cityName),
            url: `/property-search/${r.prefix}-in-${locSlug}-${citySlug}`
          }));

        const localityListInCity = city === "Ahmedabad" ? ahmedabadLocalities : gandhinagarLocalities;

        return {
          slug: cleanSlug,
          category: rule.category,
          locality: localityName,
          localitySlug: locSlug,
          city,
          type: rule.type,
          pageTitle: title,
          metaTitle: `${title} | Verified Listings - EstateNest`,
          metaDescription: meta,
          aeoAnswerSnippet: aeo,
          h1: title,
          targetKeyword: `${rule.category.toLowerCase()} in ${localityName.toLowerCase()} ${cityName.toLowerCase()}`,
          searchIntent: rule.intent,
          canonicalUrl: `https://www.addressbox.com/property-search/${cleanSlug}`,
          crossLinkUrl,
          oppositeCityUrl,
          relatedCategories,
          localityList: localityListInCity
        };
      }
    }
  }

  return null;
}

/**
 * Returns top sample slugs for site maps or static generation.
 */
export function getTopSeoPageSlugs(limitPerLocality: number = 3): string[] {
  const slugs: string[] = [];
  
  const sampleBuyRules = buyRules.slice(0, limitPerLocality);
  const sampleRentRules = rentRules.slice(0, limitPerLocality);
  const sampleRules = [...sampleBuyRules, ...sampleRentRules];

  for (const loc of ahmedabadLocalities.slice(0, 50)) {
    for (const rule of sampleRules) {
      slugs.push(`${rule.prefix}-in-${loc.slug}-ahmedabad`);
    }
  }

  for (const loc of gandhinagarLocalities.slice(0, 30)) {
    for (const rule of sampleRules) {
      slugs.push(`${rule.prefix}-in-${loc.slug}-gandhinagar`);
    }
  }

  return slugs;
}
