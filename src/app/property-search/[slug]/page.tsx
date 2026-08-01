import React from "react";
import Metadata from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSeoPageDataBySlug } from "@/data/seo-master";
import { seoPagesData } from "@/data/seo-pages";
import { getAllProperties } from "@/data/properties";
import SearchListings from "@/features/properties/SearchListings";
import {
  Building2,
  MapPin,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  Bot,
  ArrowRightLeft,
  Compass,
  Tag,
  Search
} from "lucide-react";

interface LocalitySeoPageProps {
  params: Promise<{ slug: string }>;
}

async function resolvePageData(slug: string) {
  // 1. Try high-performance O(1) master resolver (covers all 30,723 generated pages)
  const masterData = getSeoPageDataBySlug(slug);
  if (masterData) {
    return masterData;
  }

  // 2. Fallback to static legacy data
  const targetSlug = `/property-search/${slug}/`;
  const legacyData = seoPagesData.find(
    (p) => p.slug === targetSlug || p.slug === `/property-search/${slug}`
  );

  if (legacyData) {
    const isRent = legacyData.pageTitle.toLowerCase().includes("rent");
    const city = legacyData.city === "Gandhinagar" ? "Gandhinagar" : "Ahmedabad";
    return {
      slug,
      category: legacyData.h1,
      locality: legacyData.h1.split(" in ")[1]?.split(",")[0] || "Locality",
      localitySlug: slug.split("-in-")[1]?.replace(/-ahmedabad|-gandhinagar/, "") || "",
      city,
      type: (isRent ? "rent" : "buy") as "buy" | "rent",
      pageTitle: legacyData.pageTitle,
      metaTitle: legacyData.metaTitle,
      metaDescription: legacyData.metaDescription,
      aeoAnswerSnippet: `This page lists ${legacyData.h1.toLowerCase()} in ${city}, Gujarat with verified listings, current prices, floor plans, amenities, and photos updated regularly.`,
      h1: legacyData.h1,
      targetKeyword: legacyData.targetKeyword,
      searchIntent: legacyData.searchIntent,
      canonicalUrl: `https://www.addressbox.com/property-search/${slug}`,
      crossLinkUrl: `/property-search/${slug}`,
      relatedCategories: [],
      localityList: []
    };
  }

  return null;
}

export async function generateMetadata({ params }: LocalitySeoPageProps) {
  const resolvedParams = await params;
  const pageData = await resolvePageData(resolvedParams.slug);

  if (!pageData) {
    return {
      title: "Property Search | EstateNest Gujarat Real Estate",
      description:
        "Search residential flats, luxury villas, commercial office spaces & plots in Ahmedabad & Gandhinagar with zero brokerage."
    };
  }

  return {
    title: pageData.metaTitle,
    description: pageData.metaDescription,
    keywords: `${pageData.targetKeyword}, ${pageData.category}, real estate ${pageData.locality}, properties in ${pageData.city}`,
    alternates: {
      canonical: pageData.canonicalUrl
    },
    openGraph: {
      title: pageData.metaTitle,
      description: pageData.metaDescription,
      url: pageData.canonicalUrl,
      siteName: "EstateNest",
      locale: "en_IN",
      type: "website"
    }
  };
}

export default async function LocalitySeoPage({ params }: LocalitySeoPageProps) {
  const resolvedParams = await params;
  const pageData = await resolvePageData(resolvedParams.slug);

  if (!pageData) {
    notFound();
  }

  // Live Catalog Filtering
  const allProperties = getAllProperties();
  const lowerSlug = resolvedParams.slug.toLowerCase();

  const matchingListings = allProperties.filter((p) => {
    const locMatch =
      p.locality && lowerSlug.includes(p.locality.toLowerCase().replace(/\s+/g, "-"));
    const cityMatch = p.city && lowerSlug.includes(p.city.toLowerCase());
    const bhkMatch = p.bhk && lowerSlug.includes(`${p.bhk}bhk`);
    return locMatch || cityMatch || bhkMatch;
  });

  const displayListings =
    matchingListings.length >= 2 ? matchingListings : allProperties.slice(0, 6);

  // Structured Data Schemas (AEO FAQPage + Speakable + RealEstateListing)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `What is available for ${pageData.category} in ${pageData.locality}, ${pageData.city}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": pageData.aeoAnswerSnippet
        }
      }
    ]
  };

  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": pageData.pageTitle,
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [".aeo-answer-snippet", ".seo-h1"]
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.addressbox.com" },
      { "@type": "ListItem", "position": 2, "name": pageData.city, "item": `https://www.addressbox.com/${pageData.city.toLowerCase()}` },
      { "@type": "ListItem", "position": 3, "name": pageData.locality, "item": pageData.canonicalUrl }
    ]
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "numberOfItems": displayListings.length,
    "itemListElement": displayListings.slice(0, 10).map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "RealEstateListing",
        "name": item.name,
        "url": (item as any).url || `https://www.addressbox.com/property/${item.slug || item.id}`,
        "price": item.price || 0,
        "priceCurrency": "INR",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": item.locality,
          "addressRegion": item.city,
          "addressCountry": "IN"
        }
      }
    }))
  };

  return (
    <>
      {/* Inject Structured Data Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-900 dark:text-white py-10 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center space-x-2 text-xs font-bold text-slate-600 dark:text-slate-400">
            <Link href="/" className="hover:text-orange-500 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href={pageData.city === "Ahmedabad" ? "/buy" : "/buy"}
              className="hover:text-orange-500 transition-colors"
            >
              {pageData.city}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-950 dark:text-slate-100 font-extrabold">
              {pageData.locality}
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-orange-600 dark:text-orange-400 font-extrabold truncate max-w-[200px] sm:max-w-none">
              {pageData.category}
            </span>
          </div>

          {/* City & Buy/Rent Quick Switcher Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-black uppercase text-slate-600 dark:text-slate-400 tracking-wider">
                Micro-Market:
              </span>
              <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                <span
                  className={`px-3 py-1 rounded-lg text-xs font-black transition-all ${
                    pageData.city === "Ahmedabad"
                      ? "bg-orange-500 text-white shadow"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  Ahmedabad
                </span>
                <span
                  className={`px-3 py-1 rounded-lg text-xs font-black transition-all ${
                    pageData.city === "Gandhinagar"
                      ? "bg-orange-500 text-white shadow"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  Gandhinagar
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Link
                href={pageData.crossLinkUrl}
                className="inline-flex items-center space-x-2 bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-900/50 px-4 py-2 rounded-xl text-xs font-black border border-orange-200 dark:border-orange-800 transition-all shadow-sm"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>
                  Switch to {pageData.type === "buy" ? "Rent" : "Buy"} Listings in {pageData.locality}
                </span>
              </Link>
            </div>
          </div>

          {/* SEO Hero Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-orange-500/10 border border-orange-500/30 rounded-full text-orange-600 dark:text-orange-400 text-xs font-black">
                <MapPin className="w-4 h-4 text-orange-500" />
                <span>
                  Verified {pageData.type.toUpperCase()} Catalog — {pageData.locality}, {pageData.city}
                </span>
              </div>

              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                Intent: {pageData.searchIntent}
              </span>
            </div>

            <h1 className="seo-h1 text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-slate-900 dark:text-white font-display tracking-tight leading-tight">
              {pageData.h1}
            </h1>

            {/* AEO (AI Engine Optimization) Answer Snippet Box */}
            <div className="aeo-answer-snippet bg-gradient-to-r from-orange-500/5 via-amber-500/5 to-transparent border-l-4 border-orange-500 rounded-r-2xl p-4 sm:p-5 space-y-2">
              <div className="flex items-center space-x-2 text-orange-600 dark:text-orange-400 text-xs font-black uppercase tracking-wider">
                <Bot className="w-4 h-4 text-orange-500" />
                <span>AI Overview & Quick Answer</span>
              </div>
              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 font-semibold leading-relaxed">
                {pageData.aeoAnswerSnippet}
              </p>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              {pageData.metaDescription}
            </p>

            <div className="flex flex-wrap gap-4 pt-2 text-xs font-extrabold text-slate-600 dark:text-slate-400">
              <span className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 px-3.5 py-2 rounded-xl">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>100% GUJRERA Verified Listings</span>
              </span>
              <span className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 px-3.5 py-2 rounded-xl">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <span>Zero Brokerage Direct Deals</span>
              </span>
              <span className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 px-3.5 py-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 text-blue-500" />
                <span>Verified Builder & Owner Photos</span>
              </span>
            </div>
          </div>

          {/* Related Categories in Locality Cross-Linking */}
          {pageData.relatedCategories && pageData.relatedCategories.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-4">
              <div className="flex items-center space-x-2 text-slate-900 dark:text-white font-extrabold text-sm sm:text-base">
                <Compass className="w-4 h-4 text-orange-500" />
                <span>Explore Other Property Options in {pageData.locality}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {pageData.relatedCategories.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.url}
                    className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/60 hover:bg-orange-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/60 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-300 hover:text-orange-600 transition-all group"
                  >
                    <span className="truncate">{item.title}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400 group-hover:text-orange-500 shrink-0 ml-1" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Live Filterable Catalog */}
          <SearchListings initialProperties={displayListings} />

          {/* Locality Directory Footer Navigator */}
          {pageData.localityList && pageData.localityList.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="text-base font-black text-slate-900 dark:text-slate-900 dark:text-white flex items-center space-x-2">
                  <Building2 className="w-4 h-4 text-orange-500" />
                  <span>Popular Localities in {pageData.city}</span>
                </h3>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  {pageData.localityList.length} Localities Indexed
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 text-xs font-semibold">
                {pageData.localityList.slice(0, 36).map((loc, idx) => (
                  <Link
                    key={idx}
                    href={`/property-search/properties-for-sale-in-${loc.slug}-${pageData.city.toLowerCase()}`}
                    className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-orange-50 dark:hover:bg-slate-800 hover:text-orange-600 transition-colors truncate"
                  >
                    {loc.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
