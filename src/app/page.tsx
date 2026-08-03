"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { initialProperties, getAllProperties } from "@/data/properties";
import { AHMEDABAD_GANDHINAGAR_IMAGES } from "@/data/ahmedabad_gandhinagar_images";
import { COMMERCIAL_OFFICE_IMAGES, VILLA_BUNGALOW_IMAGES, PLOT_LAND_IMAGES, MODERN_APARTMENT_IMAGES } from "@/data/realPropertyImages";
import { 
  Search, MapPin, ArrowRight, ChevronDown, X, Mic, Compass, 
  Sparkles, ChevronRight, CheckCircle2, ChevronLeft
} from "lucide-react";
import PartnerMarquee from "@/components/PartnerMarquee";
import TrendingProjectsSection from "@/components/TrendingProjectsSection";
import TopDevelopersSection from "@/components/TopDevelopersSection";
import PopularLinksSection from "@/components/PopularLinksSection";
import NewsSection from "@/components/NewsSection";
import AiVoiceSearch from "@/components/AiVoiceSearch";
import VastuCalculatorModal from "@/components/VastuCalculatorModal";

export default function HomePage() {
  const router = useRouter();
  const [propertiesList, setPropertiesList] = useState<any[]>([]);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setPropertiesList(getAllProperties());
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [purpose, setPurpose] = useState<"BUY" | "RENT">("BUY");
  const [city, setCity] = useState("Ahmedabad");
  const [propertyCategory, setPropertyCategory] = useState<string>("RESIDENTIAL");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isVoiceSearchOpen, setIsVoiceSearchOpen] = useState(false);
  const [isVastuOpen, setIsVastuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const categories = [
    { label: "Residential", value: "RESIDENTIAL" },
    { label: "Commercial", value: "COMMERCIAL" },
    { label: "PG/Co-living", value: "PG" },
    { label: "Plot", value: "PLOT" },
    { label: "Land", value: "LAND" },
    { label: "Bank Auction Property", value: "BANK_AUCTION", isNew: true }
  ];

  const suggestions: Record<string, string[]> = {
    Ahmedabad: ["Bopal", "Gota", "Prahladnagar", "Science City", "Sindhu Bhavan Road", "Shela", "Jagatpur", "Vastrapur", "Bodakdev", "Sola", "Naroda", "Sanand", "Lambha", "Vastral"],
    Gandhinagar: ["GIFT City", "Sargasan", "Kudasan", "Randesan", "Koba", "Raysan", "Infocity", "PDPU Road"]
  };

  const filteredSuggestions = searchQuery
    ? suggestions[city].filter(loc => loc.toLowerCase().includes(searchQuery.toLowerCase()))
    : suggestions[city];

  const handleSearch = () => {
    const queryParams = new URLSearchParams({
      purpose,
      city,
      category: propertyCategory,
      query: searchQuery
    });
    router.push(`/search?${queryParams.toString()}`);
  };

  const faqData = [
    { q: "Is there any brokerage fee on Addressbox?", a: "No, Addressbox operates on a strict Zero Brokerage model. You deal directly with verified property owners and builders, saving lakhs in commissions." },
    { q: "How are properties verified on the platform?", a: "Every listing on Addressbox undergoes strict validation including RERA registration checks (GUJRERA / AUDA), map coordinate verification, and builder title verification." },
    { q: "Can I get home loan assistance through Addressbox?", a: "Yes! We partner with leading institutions like SBI, HDFC, ICICI, and Bank of Baroda to offer instant pre-approved loans with zero processing charges." },
    { q: "How does AI Vastu Calculator work?", a: "Our AI Vastu tool evaluates direction, entrance placement, and kitchen/bedroom quadrants against ancient Vastu principles to generate a harmony score." },
    { q: "Which areas in Gandhinagar have high investment appreciation?", a: "Properties around GIFT City, Sargasan, Kudasan, and Randesan yield high rental returns and asset growth due to tech corridors and metro connectivity." }
  ];

  const trendingLocalities = [
    { name: "South Bopal", city: "Ahmedabad", count: 160, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.bopal, href: "/locality/bopal" },
    { name: "GIFT City", city: "Gandhinagar", count: 110, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.giftCity, href: "/locality/gift-city" },
    { name: "Science City", city: "Ahmedabad", count: 145, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.scienceCity, href: "/locality/science-city" },
    { name: "Sindhu Bhavan Road", city: "Ahmedabad", count: 98, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.sbr, href: "/locality/sindhu-bhavan-road" },
    { name: "Sargasan", city: "Gandhinagar", count: 82, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.sargasan, href: "/locality/sargasan" }
  ];

  const displayProperties = propertiesList.length > 0 ? propertiesList : initialProperties;
  // Use real scraped Addressbox properties for New Projects and Owner Properties
  const newProjectProps = displayProperties.filter(p => p.postedBy === "Builder" || p.developer).slice(0, 4);
  const ownerProps = displayProperties.slice(4, 9);

  return (
    <div className="bg-white dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 min-h-screen relative transition-colors duration-200">
      
      {/* ──────────── 1. HERO SECTION (Real Scraped Addressbox Architecture Photo) ──────────── */}
      <section className="relative min-h-[560px] flex items-center justify-center py-14 sm:py-20 px-4 z-10 overflow-hidden bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src={AHMEDABAD_GANDHINAGAR_IMAGES.hero.addressboxBg}
            alt="Real Estate Architecture"
            width={1920}
            height={1080}
            priority
            unoptimized
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/30 to-slate-950/70" />
        </div>

        <div className="relative z-10 w-full addressbox-container text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white drop-shadow-md">
              Right Property, Right Now
            </h1>
            <p className="text-white/90 text-sm sm:text-lg max-w-2xl mx-auto font-medium drop-shadow-sm">
              A new home, a new office or any other property you need, it&apos;s all here. Get started.
            </p>
          </div>

          {/* Search Console */}
          <div className="relative z-30 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-700 rounded-xl p-5 sm:p-7 shadow-2xl max-w-5xl mx-auto text-slate-800 dark:text-white">
            
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 justify-center mb-5 pb-4 border-b border-slate-100 dark:border-slate-800">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setPropertyCategory(cat.value)}
                  className={`relative px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition cursor-pointer flex items-center space-x-1.5 ${
                    propertyCategory === cat.value
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <span>{cat.label}</span>
                  {cat.isNew && (
                    <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ml-1">NEW</span>
                  )}
                </button>
              ))}
            </div>

            {/* Search Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              
              {/* Purpose Toggle */}
              <div className="md:col-span-3 bg-slate-100 dark:bg-slate-900 p-1 rounded-md flex border border-slate-200 dark:border-slate-700">
                {(["BUY", "RENT"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPurpose(p)}
                    className={`flex-1 py-2.5 text-center text-xs sm:text-sm font-bold rounded transition capitalize cursor-pointer ${
                      purpose === p
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {p === "BUY" ? "Buy" : "Rent"}
                  </button>
                ))}
              </div>

              {/* City Dropdown */}
              <div className="md:col-span-3">
                <select
                  value={city}
                  onChange={(e) => { setCity(e.target.value); setSearchQuery(""); }}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold text-xs sm:text-sm rounded-md py-3 px-3.5 focus:ring-1 focus:ring-blue-500 focus:outline-none cursor-pointer"
                >
                  <option value="Ahmedabad">Ahmedabad</option>
                  <option value="Gandhinagar">Gandhinagar</option>
                </select>
              </div>

              {/* Locality Search */}
              <div className="md:col-span-4 relative" ref={suggestionsRef}>
                <div className="flex items-center bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md px-3.5 py-1 focus-within:ring-1 focus-within:ring-blue-500 focus-within:border-blue-500">
                  <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search Locality, Project, Developer..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    className="w-full bg-transparent text-slate-800 dark:text-white border-none py-2 text-xs sm:text-sm outline-none placeholder:text-slate-400 font-medium"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery("")} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Suggestions Dropdown */}
                {showSuggestions && (
                  <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-white dark:bg-[#0f172a] rounded-lg shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden text-left max-h-64 overflow-y-auto">
                    <div className="bg-slate-100 dark:bg-slate-900 px-4 py-2.5 text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                      Top Localities in {city}
                    </div>
                    {filteredSuggestions.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => { setSearchQuery(loc); setShowSuggestions(false); }}
                        className="w-full px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 hover:bg-blue-50 dark:hover:bg-slate-800 font-medium text-left border-b border-slate-50 dark:border-slate-800 last:border-b-0 transition flex justify-between cursor-pointer"
                      >
                        <span>{loc}</span>
                        <span className="text-[11px] text-slate-400 font-semibold">{city}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Button */}
              <div className="md:col-span-2 flex">
                <button
                  onClick={handleSearch}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-md transition flex items-center justify-center space-x-2 shadow cursor-pointer text-sm tracking-wide uppercase"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
              </div>
            </div>

            {/* AI Tools Row */}
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setIsVoiceSearchOpen(true)}
                className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                <Mic className="w-4 h-4 text-blue-600" />
                <span>Voice Search</span>
              </button>
              <Link
                href="/valuation"
                className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs sm:text-sm font-semibold transition"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>AI Valuation</span>
              </Link>
              <button
                onClick={() => setIsVastuOpen(true)}
                className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                <Compass className="w-4 h-4 text-blue-600" />
                <span>Vastu Calculator</span>
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="mt-6 flex flex-wrap justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-white/90 font-medium">
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Personal Property Manager</span>
            </span>
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Zero Brokerage</span>
            </span>
            <span className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Verified Listings</span>
            </span>
          </div>
        </div>
      </section>

      {/* ──────────── 2. OUR PARTNERS ──────────── */}
      <PartnerMarquee />

      {/* ──────────── 3. TRENDING PROJECTS (Real Scraped Addressbox Dataset) ──────────── */}
      <TrendingProjectsSection />

      {/* ──────────── 4. NEW PROJECTS (Real Scraped Addressbox Dataset) ──────────── */}
      <section className="py-12 section-alt border-y border-slate-100 dark:border-slate-800">
        <div className="addressbox-container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white font-display">New Projects</h2>
            <Link href="/projects" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-0.5">
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProjectProps.map((prop) => (
              <Link key={prop.id} href={`/property/${prop.slug || prop.id}`} className="ab-card group flex flex-col">
                <div className="relative h-56 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                  <Image 
                    src={prop.images?.[0] || "https://www.addressbox.com/uploads/large/b7e8e1d2-e5ea-4369-9244-a4e175532101_large.jpg"} 
                    alt={prop.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition duration-500" 
                    unoptimized
                  />
                  <div className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">NEW PROJECT</div>
                </div>
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-800 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{prop.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{prop.developer || prop.builderName || "Zion Group"}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">{prop.bhk ? `${prop.bhk} BHK` : "Flat/Apartment"} • {prop.locality}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white font-display">{prop.priceString || `₹ ${prop.price || "1.00 Cr"}`}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── 5. SEARCH PROPERTY IN AHMEDABAD (Real Scraped Addressbox Images) ──────────── */}
      <section className="py-12 bg-[#f4f7fb] dark:bg-[#0d111a] border-b border-slate-100 dark:border-slate-800">
        <div className="addressbox-container">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white font-display">
              Search Property in Ahmedabad
            </h2>
            <div className="flex items-center space-x-2">
              <button className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 5-Column Tall Portrait Cards (Real Addressbox Scraped Images) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { label: "Office for Sale", count: "2398+ Properties", img: COMMERCIAL_OFFICE_IMAGES[0] },
              { label: "Office for Lease", count: "467+ Properties", img: COMMERCIAL_OFFICE_IMAGES[1] },
              { label: "Shop for Sale", count: "1819+ Properties", img: COMMERCIAL_OFFICE_IMAGES[2] },
              { label: "Shop for Lease", count: "129+ Properties", img: COMMERCIAL_OFFICE_IMAGES[3] },
              { label: "Showroom for Sale", count: "422+ Properties", img: COMMERCIAL_OFFICE_IMAGES[4] }
            ].map((cat, idx) => (
              <div key={idx} className="group cursor-pointer text-center">
                {/* Tall Portrait Image Container */}
                <div className="relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 bg-white">
                  <Image 
                    src={cat.img} 
                    alt={cat.label} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    unoptimized
                  />
                </div>
                {/* Title & Subtext Below Image */}
                <div className="mt-3.5 space-y-0.5 text-center">
                  <h3 className="font-bold text-base text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors font-display">
                    {cat.label}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {cat.count}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── 6. TOP LOCALITIES (Real Scraped Addressbox Locality Images) ──────────── */}
      <section className="py-12 bg-white dark:bg-[#0b0f19]">
        <div className="addressbox-container">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white font-display">Top Localities</h2>
            <div className="flex items-center space-x-2">
              <button className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 5-Column Tall Portrait Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {trendingLocalities.map((loc, idx) => (
              <Link key={idx} href={loc.href} className="group cursor-pointer text-center">
                {/* Tall Portrait Image Box */}
                <div className="relative h-72 sm:h-80 w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 bg-white">
                  <Image 
                    src={loc.image} 
                    alt={loc.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    unoptimized
                  />
                </div>
                {/* Title & Subtext Below Image */}
                <div className="mt-3.5 space-y-0.5 text-center">
                  <h3 className="font-bold text-base text-slate-800 dark:text-white group-hover:text-blue-600 transition-colors font-display">
                    {loc.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {loc.count}+ Listings
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── 7. OWNER PROPERTIES (Real Scraped Addressbox Dataset) ──────────── */}
      <section className="py-12 section-alt border-y border-slate-100 dark:border-slate-800">
        <div className="addressbox-container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white font-display">Owner Properties</h2>
            <Link href="/buy?ownerOnly=true" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-0.5">
              <span>View More</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {ownerProps.map((prop) => (
              <Link key={prop.id} href={`/property/${prop.slug || prop.id}`} className="ab-card group flex flex-col">
                <div className="relative h-48 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                  <Image 
                    src={prop.images?.[0] || "https://www.addressbox.com/uploads/large/076df113-3252-4bbc-97a4-91ef20c5edd1_large.jpg"} 
                    alt={prop.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition duration-500" 
                    unoptimized
                  />
                  <div className="absolute top-2.5 left-2.5 bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">OWNER LISTING</div>
                </div>
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white line-clamp-1 group-hover:text-blue-600 transition-colors">{prop.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{prop.bhk ? `${prop.bhk} BHK` : "Resale"} • {prop.locality}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-800 dark:text-white">{prop.priceString || `₹ ${prop.price || "85 Lac"}`}</span>
                    <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded">Contact</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── 8. PROJECTS BY TOP DEVELOPERS ──────────── */}
      <TopDevelopersSection />

      {/* ──────────── 9. POPULAR LINKS ──────────── */}
      <PopularLinksSection />

      {/* ──────────── 10. BLOGS & NEWS ──────────── */}
      <section className="py-10 addressbox-container border-t border-slate-100 dark:border-slate-800">
        <NewsSection />
      </section>

      {/* ──────────── 11. FAQ ──────────── */}
      <section className="py-10 section-alt border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <h2 className="section-heading text-center">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {faqData.map((faq, index) => (
              <div key={index} className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden shadow-xs">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left p-4 sm:p-5 text-sm sm:text-base font-bold text-slate-800 dark:text-white flex justify-between items-center transition hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 shrink-0 ml-4 ${openFaq === index ? "rotate-180 text-blue-600" : "text-slate-400"}`} />
                </button>
                {openFaq === index && (
                  <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODALS */}
      <AiVoiceSearch isOpen={isVoiceSearchOpen} onClose={() => setIsVoiceSearchOpen(false)} />
      <VastuCalculatorModal isOpen={isVastuOpen} onClose={() => setIsVastuOpen(false)} />

    </div>
  );
}
