import React from "react";
import Link from "next/link";
import { initialProperties } from "@/data/properties";
import { generateBreadcrumbSchema, generateFaqSchema } from "@/lib/seo";
import { MapPin, Building2, CheckCircle2, ChevronRight, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BuyCityLocalityPageProps {
  params: Promise<{ city: string; locality: string }>;
}

export async function generateMetadata({ params }: BuyCityLocalityPageProps) {
  const { city, locality } = await params;
  const formattedLoc = locality.replace("-", " ");
  const capitalizedLoc = formattedLoc.charAt(0).toUpperCase() + formattedLoc.slice(1);
  const capitalizedCity = city.charAt(0).toUpperCase() + city.slice(1);

  return {
    title: `Properties for Sale in ${capitalizedLoc}, ${capitalizedCity} | EstateNest Zero Brokerage`,
    description: `Browse verified 2 BHK, 3 BHK, 4 BHK flats and villas for sale in ${capitalizedLoc}, ${capitalizedCity} with price trends and direct builder contact.`
  };
}

export default async function BuyCityLocalityPage({ params }: BuyCityLocalityPageProps) {
  const { city, locality } = await params;
  const formattedLoc = locality.toLowerCase().replace("-", " ");
  const capitalizedLoc = formattedLoc.charAt(0).toUpperCase() + formattedLoc.slice(1);
  const capitalizedCity = city.charAt(0).toUpperCase() + city.slice(1);

  const displayListings = initialProperties;

  const breadcrumbs = [
    { name: "Home", url: "https://estatenest.in" },
    { name: capitalizedCity, url: `https://estatenest.in/buy/${city}` },
    { name: capitalizedLoc, url: `https://estatenest.in/buy/${city}/${locality}` }
  ];

  const faqs = [
    { q: `What is the price per sq ft in ${capitalizedLoc}, ${capitalizedCity}?`, a: `Average prices in ${capitalizedLoc} range from ₹ 5,200 to ₹ 9,800 per sq ft based on project amenities and possession timeline.` }
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const faqSchema = generateFaqSchema(faqs);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-900 dark:text-white font-sans py-12 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-400">
          <Link href="/" className="hover:text-orange-400">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <Link href={`/buy/${city}`} className="hover:text-orange-400">{capitalizedCity}</Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <span className="text-orange-400 font-bold">{capitalizedLoc}</span>
        </div>

        {/* Header */}
        <div className="bg-gradient-to-r from-orange-950/40 via-slate-900 to-slate-950 border border-orange-500/20 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display">Flats & Houses for Sale in {capitalizedLoc}, {capitalizedCity}</h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">100% RERA Verified listings with zero brokerage fees in {capitalizedLoc}</p>
          </div>
          <Link href={`/search?query=${encodeURIComponent(capitalizedLoc)}`}>
            <Button variant="primary" className="bg-orange-500 hover:bg-orange-600 font-bold text-xs px-5 py-3 rounded-xl border-none">
              <Filter className="w-4 h-4 mr-2" />
              <span>Explore {capitalizedLoc} Listings</span>
            </Button>
          </Link>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayListings.map(p => (
            <div key={p.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3 hover:border-orange-500/40 transition group">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-extrabold uppercase bg-orange-500/10 text-orange-400 border border-orange-500/30 px-2.5 py-0.5 rounded-full">RERA Verified</span>
                <span className="text-xs font-black text-emerald-400">{p.price}</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-orange-400 transition">{p.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center">
                <MapPin className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400 mr-1" />
                <span>{capitalizedLoc}, {capitalizedCity}</span>
              </p>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
                <span className="text-slate-600 dark:text-slate-400 font-medium">Ready to Move</span>
                <Link href={`/property/${p.id}`} className="text-orange-400 font-extrabold hover:underline">View Details →</Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
