"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { initialProperties, getAllProperties } from "@/data/properties";
import { AHMEDABAD_GANDHINAGAR_IMAGES } from "@/data/ahmedabad_gandhinagar_images";
import { 
  Search, MapPin, ArrowRight, ShieldCheck, UserCheck, Key, 
  ChevronDown, X, Mic, Compass, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AiVoiceSearch from "@/components/AiVoiceSearch";
import VastuCalculatorModal from "@/components/VastuCalculatorModal";
import EmiCalculator from "@/components/EmiCalculator";

export default function HomePage() {
  const router = useRouter();
  const [propertiesList, setPropertiesList] = useState<any[]>([]);

  React.useEffect(() => {
    setPropertiesList(getAllProperties());
  }, []);

  // Search parameters states
  const [purpose, setPurpose] = useState<"BUY" | "RENT">("BUY");
  const [city, setCity] = useState("Ahmedabad");
  const [propertyCategory, setPropertyCategory] = useState<string>("RESIDENTIAL");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Modal controls
  const [isVoiceSearchOpen, setIsVoiceSearchOpen] = useState(false);
  const [isVastuOpen, setIsVastuOpen] = useState(false);

  // FAQ accordion state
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
    { q: "Is there any brokerage fee on EstateNest?", a: "No, EstateNest operates on a strict Zero Brokerage model. You deal directly with verified property owners and builders, saving lakhs in commissions." },
    { q: "How are properties verified on the platform?", a: "Every listing on EstateNest undergoes strict validation including RERA registration checks (GUJRERA / AUDA), map coordinate verification, and builder title verification." },
    { q: "Can I get home loan assistance through EstateNest?", a: "Yes! We partner with leading institutions like SBI, HDFC, ICICI, and Bank of Baroda to offer instant pre-approved loans with zero processing charges." },
    { q: "How does EstateNest AI Vastu Calculator work?", a: "Our AI Vastu tool evaluates direction, entrance placement, and kitchen/bedroom quadrants against ancient Vastu principles to generate a harmony score." },
    { q: "Which areas in Gandhinagar have high investment appreciation?", a: "Properties around GIFT City, Sargasan, Kudasan, and Randesan yield high rental returns and asset growth due to tech corridors and metro connectivity." }
  ];

  const trendingLocalities = [
    { name: "GIFT City", city: "Gandhinagar", count: 110, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.giftCity, href: "/locality/gift-city" },
    { name: "Science City", city: "Ahmedabad", count: 145, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.scienceCity, href: "/locality/science-city" },
    { name: "Sindhu Bhavan Road", city: "Ahmedabad", count: 98, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.sbr, href: "/locality/sindhu-bhavan-road" },
    { name: "Sargasan", city: "Gandhinagar", count: 82, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.sargasan, href: "/locality/sargasan" },
    { name: "South Bopal", city: "Ahmedabad", count: 160, image: AHMEDABAD_GANDHINAGAR_IMAGES.localities.bopal, href: "/locality/bopal" }
  ];

  const displayFeaturedProps = (propertiesList.length > 0 ? propertiesList : initialProperties).slice(0, 6);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white min-h-screen relative font-sans transition-colors duration-250">
      
      {/* Hero Section */}
      <section className="relative min-h-[520px] flex items-center justify-center py-10 sm:py-12 px-4 sm:px-6 lg:px-8 z-10 overflow-hidden bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800">
        
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image 
            src={AHMEDABAD_GANDHINAGAR_IMAGES.hero.addressboxBg} 
            alt="Luxury Real Estate in Ahmedabad & Gandhinagar"
            width={1920}
            height={1080}
            priority
            className="w-full h-full object-cover opacity-20 dark:opacity-40 scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-slate-50/88 to-slate-50 dark:from-slate-950/92 dark:via-slate-950/85 dark:to-slate-950" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          
          {/* Top Pill Header */}
          <div className="inline-flex items-center space-x-2 bg-teal-100 dark:bg-slate-900/90 border border-teal-300 dark:border-teal-500/30 px-3.5 py-1 rounded-full shadow-sm backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-teal-600 dark:bg-teal-400 animate-ping" />
            <span className="text-[11px] font-black text-teal-800 dark:text-teal-300 tracking-wider uppercase">
              GUJARAT&apos;S PREMIER DIRECT REAL ESTATE MARKETPLACE
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight font-display leading-tight text-slate-900 dark:text-white">
            Find Your Dream Property. <br className="hidden sm:block" />
            <span className="text-teal-600 dark:text-teal-400">Zero Brokerage. Pure Transparency.</span>
          </h1>
          <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-base max-w-xl mx-auto leading-relaxed font-bold">
            Explore 4,000+ RERA-verified luxury apartments, commercial hubs, villas, and plots directly from builders &amp; verified agents in Ahmedabad &amp; Gandhinagar.
          </p>

          {/* Integrated Search Box Console */}
          <div className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-[24px] p-4 sm:p-6 shadow-xl max-w-3xl mx-auto mt-5 backdrop-blur-xl text-slate-900 dark:text-white">
            
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 justify-center mb-6 border-b border-slate-100 dark:border-slate-800 pb-5">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setPropertyCategory(cat.value)}
                  className={`relative px-4 py-2.5 rounded-xl text-xs font-extrabold tracking-wider transition cursor-pointer flex items-center space-x-1.5 ${
                    propertyCategory === cat.value
                      ? "bg-teal-600 text-white shadow-md shadow-teal-600/30"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <span>{cat.label}</span>
                  {cat.isNew && (
                    <span className="bg-rose-500 text-slate-900 dark:text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase ml-1">NEW</span>
                  )}
                </button>
              ))}
            </div>

            {/* Search Core Controls */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              
              {/* Buy / Rent Purpose Toggle */}
              <div className="md:col-span-3 bg-slate-100 dark:bg-slate-950 p-1.5 rounded-xl flex border border-slate-200 dark:border-slate-800">
                {(["BUY", "RENT"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPurpose(p)}
                    className={`flex-1 py-2 text-center text-xs font-extrabold rounded-lg transition capitalize cursor-pointer ${
                      purpose === p
                        ? "bg-teal-600 text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {p === "BUY" ? "Buy" : "Rent"}
                  </button>
                ))}
              </div>

              {/* City selector */}
              <div className="md:col-span-3">
                <select
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setSearchQuery("");
                  }}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-extrabold text-xs sm:text-sm rounded-xl py-3 px-4 focus:ring-2 focus:ring-teal-500 focus:outline-none cursor-pointer shadow-sm"
                >
                  <option value="Ahmedabad">Ahmedabad</option>
                  <option value="Gandhinagar">Gandhinagar</option>
                </select>
              </div>

              {/* Locality Autocomplete input */}
              <div className="md:col-span-4 relative">
                <div className="flex items-center bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-1.5 focus-within:border-teal-500 shadow-sm">
                  <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    placeholder="Locality, Project, Developer"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    className="w-full bg-transparent text-slate-900 dark:text-white border-none py-2 text-xs sm:text-sm outline-none placeholder:text-slate-600 dark:text-slate-400 font-bold"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery("")} className="text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Autocomplete suggestions */}
                {showSuggestions && (
                  <div className="absolute z-30 top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-left max-h-60 overflow-y-auto">
                    <div className="bg-slate-50 dark:bg-slate-950 px-4 py-2 text-[10px] uppercase font-black tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                      Top Localities in {city}
                    </div>
                    {filteredSuggestions.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setSearchQuery(loc);
                          setShowSuggestions(false);
                        }}
                        className="w-full px-4 py-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 font-bold text-left border-b border-slate-100 dark:border-slate-800 last:border-b-0 transition flex justify-between cursor-pointer"
                      >
                        <span>{loc}</span>
                        <span className="text-[10px] text-teal-600 dark:text-teal-400 font-extrabold">{city}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search trigger button */}
              <div className="md:col-span-2 flex space-x-2">
                <Button
                  onClick={handleSearch}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white font-black py-3 px-4 rounded-xl transition flex items-center justify-center space-x-2 border-none shadow-lg cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </Button>
              </div>

            </div>

            {/* Tools Action Bar */}
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap justify-between items-center gap-3">
              
              {/* Voice search trigger */}
              <button
                onClick={() => setIsVoiceSearchOpen(true)}
                className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 px-4 py-2.5 rounded-xl text-xs font-extrabold transition shadow-sm cursor-pointer"
              >
                <Mic className="w-4 h-4 text-teal-600 dark:text-teal-400 animate-pulse" />
                <span>AI Voice Search (EN/HI/GU)</span>
              </button>

              {/* AI Valuation Link */}
              <Link
                href="/valuation"
                className="flex items-center space-x-2 bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 px-4 py-2.5 rounded-xl text-xs font-extrabold transition shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>AI Home Value Estimator</span>
              </Link>

              {/* Vastu Score Calculator trigger */}
              <button
                onClick={() => setIsVastuOpen(true)}
                className="flex items-center space-x-2 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 px-4 py-2.5 rounded-xl text-xs font-extrabold transition shadow-sm cursor-pointer"
              >
                <Compass className="w-4 h-4 text-amber-500" />
                <span>AI Vastu Calculator</span>
              </button>

            </div>

          </div>

          {/* Trust Highlights */}
          <div className="mt-8 flex flex-wrap justify-center gap-8 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-extrabold pt-4">
            <span className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Personal Property Manager</span>
            </span>
            <span className="flex items-center space-x-2">
              <UserCheck className="w-5 h-5 text-emerald-400" />
              <span>Zero Brokerage</span>
            </span>
            <span className="flex items-center space-x-2">
              <Key className="w-5 h-5 text-emerald-400" />
              <span>100% RERA Verified Listings</span>
            </span>
          </div>

        </div>

      </section>

      {/* Builder Marquee */}
      <section className="bg-white dark:bg-slate-900 py-8 overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
          <h3 className="text-slate-600 dark:text-slate-400 font-black text-xs uppercase tracking-widest">
            TRUSTED BUILDER PARTNERS
          </h3>
        </div>
        <div className="relative w-full overflow-hidden py-2">
          <div className="animate-marquee whitespace-nowrap flex space-x-12 sm:space-x-16 items-center">
            {[...AHMEDABAD_GANDHINAGAR_IMAGES.builders, ...AHMEDABAD_GANDHINAGAR_IMAGES.builders, ...AHMEDABAD_GANDHINAGAR_IMAGES.builders].map((b, index) => (
              <div key={index} className="flex items-center justify-center shrink-0 h-14 w-40 sm:w-48 px-2">
                <img
                  src={b.logo}
                  alt={b.name}
                  className="max-h-12 max-w-full object-contain filter drop-shadow-sm hover:scale-105 transition-all duration-300 dark:brightness-200"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Localities */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
          <div>
            <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest">Prime Micro-Markets</span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-slate-900 dark:text-white font-display mt-1">Trending Localities in Ahmedabad & Gandhinagar</h2>
          </div>
          <Link href="/search" className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center space-x-1 mt-4 md:mt-0">
            <span>Explore All Localities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {trendingLocalities.map((loc, idx) => (
            <Link key={idx} href={loc.href} className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-500 transition duration-300 shadow-lg">
              <div className="h-44 w-full relative">
                <Image src={loc.image} alt={loc.name} width={400} height={300} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[10px] font-bold uppercase text-amber-400">{loc.city}</span>
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{loc.name}</h4>
                  <p className="text-[11px] text-slate-200 font-medium">{loc.count}+ Active Properties</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Properties Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
          <div>
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Verified Listings</span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-slate-900 dark:text-white font-display mt-1">Featured Properties & Projects</h2>
          </div>
          <Link href="/buy" className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center space-x-1 mt-4 md:mt-0">
            <span>View All Listings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayFeaturedProps.map((prop) => (
            <div key={prop.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden hover:border-teal-500 transition duration-300 group flex flex-col justify-between shadow-xl text-slate-900 dark:text-white">
              
              {/* Image & Badges */}
              <Link href={`/property/${prop.slug || prop.id}`} className="relative h-56 w-full block cursor-pointer">
                <Image src={prop.images?.[0] || "https://www.addressbox.com/uploads/large/b7e8e1d2-e5ea-4369-9244-a4e175532101_large.jpg"} alt={prop.name} width={800} height={600} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" unoptimized />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-70" />
                
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <span className="bg-emerald-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase shadow">Zero Brokerage</span>
                  {prop.isTrending && <span className="bg-teal-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase shadow">Trending</span>}
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                  <div>
                    <span className="text-xs text-amber-300 font-extrabold flex items-center space-x-1">
                      <Compass className="w-3.5 h-3.5" />
                      <span>{prop.vastuScore || 90}% Vastu Score</span>
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5 group-hover:text-teal-300 transition">{prop.name}</h3>
                  </div>
                </div>
              </Link>

              {/* Card Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center space-x-1 font-bold">
                    <MapPin className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                    <span>{prop.locality}, {prop.city}</span>
                  </p>
                  
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                    <div className="bg-slate-100 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-600 dark:text-slate-400 block uppercase">Configuration</span>
                      <span>{prop.bhk ? `${prop.bhk} BHK` : prop.subType}</span>
                    </div>
                    <div className="bg-slate-100 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] text-slate-600 dark:text-slate-400 block uppercase">Super Area</span>
                      <span>{prop.area}</span>
                    </div>
                  </div>

                  <div className="mt-3 text-[11px] text-slate-600 dark:text-slate-400">
                    <span className="font-extrabold text-slate-900 dark:text-white">RERA: </span>
                    <span className="truncate block font-mono">{prop.reraId || "Verified"}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block">Price</span>
                    <span className="text-lg font-black text-teal-600 dark:text-teal-400">{prop.priceString}</span>
                  </div>
                  <Link href={`/property/${prop.slug || prop.id}`}>
                    <Button className="bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow">View Details</Button>
                  </Link>
                </div>

              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Verified Agents Showcase */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
          <div>
            <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest">RERA Certified Partners</span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-slate-900 dark:text-white font-display mt-1">Verified Real Estate Agents</h2>
          </div>
          <Link href="/builders" className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center space-x-1 mt-4 md:mt-0">
            <span>Explore All Agents</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { slug: "rahul-patel", name: "Rahul Patel", agency: "Apex Realty Solutions", rera: "GJ/AHMEDABAD/AG/01928", rating: "4.9", deals: "320+", localities: "Bopal, Shela, Ambli" },
            { slug: "priya-shah", name: "Priya Shah", agency: "Capital Assets & Investments", rera: "GJ/GANDHINAGAR/AG/08821", rating: "4.8", deals: "195+", localities: "GIFT City, Sargasan" },
            { slug: "vikram-desai", name: "Vikram Desai", agency: "Heritage & Modern Spaces", rera: "GJ/AHMEDABAD/AG/05541", rating: "5.0", deals: "480+", localities: "Science City, SBR" }
          ].map((agent, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-lg hover:border-teal-500/50 transition group text-slate-900 dark:text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition">{agent.name}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">{agent.agency}</p>
                </div>
                <span className="text-xs font-black text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-full border border-amber-300 dark:border-amber-800">★ {agent.rating}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Specialist in <span className="text-slate-900 dark:text-white font-extrabold">{agent.localities}</span> • {agent.deals} Deals</p>
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
                <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 font-bold">RERA: {agent.rera}</span>
                <Link href={`/agent/${agent.slug}`} className="text-teal-600 dark:text-teal-400 font-extrabold hover:underline">View Profile →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EstateNest Home Loan Calculator Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-slate-200 dark:border-slate-800">
        <EmiCalculator />
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest">Got Questions?</span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-slate-900 dark:text-white font-display mt-1">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full text-left p-5 text-sm sm:text-base font-black text-slate-900 dark:text-white flex justify-between items-center transition hover:text-teal-600 dark:hover:text-teal-400 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openFaq === index ? "rotate-180 text-teal-600 dark:text-teal-400" : "text-slate-600 dark:text-slate-400"}`} />
              </button>
              {openFaq === index && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-semibold leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3 bg-slate-50/50 dark:bg-slate-950/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Modals */}
      <AiVoiceSearch isOpen={isVoiceSearchOpen} onClose={() => setIsVoiceSearchOpen(false)} />
      <VastuCalculatorModal isOpen={isVastuOpen} onClose={() => setIsVastuOpen(false)} />

    </div>
  );
}
