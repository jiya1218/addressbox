"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AHMEDABAD_GANDHINAGAR_IMAGES } from "@/data/ahmedabad_gandhinagar_images";
import { Search, MapPin, ArrowRight, UserCheck, ShieldCheck, CheckCircle, Mic, Sparkles, Building2, TrendingUp, Award, Users } from "lucide-react";
import AiVoiceSearch from "./AiVoiceSearch";

export default function HeroSection() {
  const router = useRouter();

  const [purpose, setPurpose] = useState<"BUY" | "RENT">("BUY");
  const [city, setCity] = useState("Ahmedabad");
  const [propertyCategory, setPropertyCategory] = useState<string>("RESIDENTIAL");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isVoiceSearchOpen, setIsVoiceSearchOpen] = useState(false);

  const categories = [
    { label: "Residential", value: "RESIDENTIAL" },
    { label: "Commercial", value: "COMMERCIAL" },
    { label: "PG/Co-living", value: "PG" },
    { label: "Plot", value: "PLOT" },
    { label: "Land", value: "LAND" },
    { label: "Bank Auction Property", value: "BANK_AUCTION", isNew: true }
  ];

  const suggestions: Record<string, string[]> = {
    Ahmedabad: ["Bopal", "Gota", "Prahladnagar", "Science City", "Sindhu Bhavan Road", "Shela", "Jagatpur", "Vastrapur", "Bodakdev", "Sola"],
    Gandhinagar: ["GIFT City", "Sargasan", "Kudasan", "Randesan", "Koba", "Raysan", "Infocity", "PDPU Road"]
  };

  const filteredSuggestions = searchQuery
    ? suggestions[city]?.filter(loc => loc.toLowerCase().includes(searchQuery.toLowerCase())) || []
    : suggestions[city] || [];

  const handleSearch = () => {
    const queryParams = new URLSearchParams({
      purpose,
      city,
      category: propertyCategory,
      query: searchQuery
    });
    router.push(`/search?${queryParams.toString()}`);
  };

  return (
    <section className="relative min-h-[720px] flex flex-col justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-100 dark:bg-slate-950 text-white">
      
      {/* Background Image Layer with Dark Slate Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={AHMEDABAD_GANDHINAGAR_IMAGES.hero.addressboxBg} 
          alt="Buy Sell Rent Properties in Ahmedabad Gandhinagar"
          className="w-full h-full object-cover opacity-25 scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-slate-50/88 to-slate-50 dark:from-slate-950/92 dark:via-slate-950/85 dark:to-slate-950" />
      </div>

      {/* Floating Property Card Badge 1 (Left) */}
      <div className="hidden lg:flex absolute top-28 left-10 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-2xl shadow-2xl animate-float items-center space-x-3 max-w-xs">
        <div className="bg-blue-600 p-2.5 rounded-xl text-white">
          <Building2 className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] text-blue-400 font-extrabold uppercase block">Trending in Bopal</span>
          <p className="text-xs font-black text-slate-900 dark:text-white">Shivalik Edge • 4 BHK</p>
          <span className="text-[10px] text-emerald-400 font-bold">₹ 3.62 Cr • 97% AI Match</span>
        </div>
      </div>

      {/* Floating Property Card Badge 2 (Right) */}
      <div className="hidden lg:flex absolute bottom-36 right-10 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-3.5 rounded-2xl shadow-2xl animate-float items-center space-x-3 max-w-xs" style={{ animationDelay: "2s" }}>
        <div className="bg-emerald-600 p-2.5 rounded-xl text-white">
          <TrendingUp className="w-5 h-5" />
        </div>
        <div>
          <span className="text-[10px] text-emerald-400 font-extrabold uppercase block">GIFT City SEZ Hub</span>
          <p className="text-xs font-black text-slate-900 dark:text-white">Commercial Tower</p>
          <span className="text-[10px] text-amber-300 font-bold">12.4% Annual Rental Yield</span>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
        
        {/* Main Header Title */}
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-500/30 px-3.5 py-1 rounded-full backdrop-blur-md text-blue-300 text-[11px] font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>GUJARAT&apos;S PREMIER DIRECT REAL ESTATE MARKETPLACE</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white font-display leading-tight">
            Find Your Dream Property. <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500 bg-clip-text text-transparent">
              Zero Brokerage. Pure Transparency.
            </span>
          </h1>

          <p className="max-w-xl mx-auto text-slate-700 dark:text-slate-300 text-xs sm:text-base font-semibold leading-relaxed">
            Explore 4,000+ RERA-verified luxury apartments, commercial hubs, villas, and plots directly from builders &amp; verified agents across Ahmedabad &amp; Gandhinagar.
          </p>
        </div>

        {/* Search Console (Glass Panel) */}
        <div className="max-w-3xl mx-auto bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-xl space-y-3 text-left">
          
          {/* Category Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setPropertyCategory(cat.value)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-black transition flex items-center space-x-1.5 cursor-pointer ${
                  propertyCategory === cat.value
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                    : "bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                <span>{cat.label}</span>
                {cat.isNew && <span className="badge-new">NEW</span>}
              </button>
            ))}
          </div>

          {/* Purpose, City & Input Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            
            {/* Buy / Rent Switch */}
            <div className="sm:col-span-3 bg-slate-100 dark:bg-slate-950 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 flex">
              <button
                onClick={() => setPurpose("BUY")}
                className={`w-1/2 py-2 text-xs font-black rounded-xl transition cursor-pointer ${purpose === "BUY" ? "bg-blue-600 text-white shadow" : "text-slate-600 dark:text-slate-400"}`}
              >
                Buy
              </button>
              <button
                onClick={() => setPurpose("RENT")}
                className={`w-1/2 py-2 text-xs font-black rounded-xl transition cursor-pointer ${purpose === "RENT" ? "bg-blue-600 text-white shadow" : "text-slate-600 dark:text-slate-400"}`}
              >
                Rent
              </button>
            </div>

            {/* City Selector */}
            <div className="sm:col-span-3 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2.5 rounded-2xl text-xs font-extrabold flex items-center">
              <MapPin className="w-4 h-4 text-blue-400 mr-2 flex-shrink-0" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-transparent text-white font-bold focus:outline-none cursor-pointer w-full"
              >
                <option value="Ahmedabad" className="bg-white dark:bg-slate-900 text-white">Ahmedabad</option>
                <option value="Gandhinagar" className="bg-white dark:bg-slate-900 text-white">Gandhinagar</option>
              </select>
            </div>

            {/* Locality Input */}
            <div className="sm:col-span-6 relative">
              <div className="flex items-center bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-2.5 focus-within:border-blue-500 transition">
                <Search className="w-4 h-4 text-slate-600 dark:text-slate-400 mr-2 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Locality, Project, Developer..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  className="w-full bg-transparent text-xs text-white placeholder:text-slate-600 dark:text-slate-400 font-medium focus:outline-none"
                />
                <button
                  onClick={() => setIsVoiceSearchOpen(true)}
                  className="ml-1 p-1.5 text-blue-400 hover:bg-blue-500/20 rounded-lg transition"
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>

              {/* Suggestions */}
              {showSuggestions && filteredSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-2xl z-30 max-h-60 overflow-y-auto">
                  <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 px-3 py-1 block">Popular Localities:</span>
                  {filteredSuggestions.map((loc, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSearchQuery(loc);
                        setShowSuggestions(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-blue-600 hover:text-white rounded-xl transition flex justify-between items-center"
                    >
                      <span>{loc}</span>
                      <ArrowRight className="w-3 h-3 text-slate-600 dark:text-slate-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black text-sm rounded-2xl shadow-xl shadow-blue-600/30 transition flex items-center justify-center space-x-2 uppercase tracking-wider cursor-pointer"
          >
            <span>SEARCH PROPERTIES NOW</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </button>

        </div>

        {/* Animated Key Statistics Counters Strip */}
        <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-slate-200 dark:border-slate-800">
          <div className="text-center space-y-1">
            <span className="text-2xl sm:text-3xl font-black text-blue-400 font-display">40,000+</span>
            <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Verified Properties</p>
          </div>
          <div className="text-center space-y-1">
            <span className="text-2xl sm:text-3xl font-black text-indigo-400 font-display">120+</span>
            <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Top Builders</p>
          </div>
          <div className="text-center space-y-1">
            <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-display">25,000+</span>
            <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Happy Buyers</p>
          </div>
          <div className="text-center space-y-1">
            <span className="text-2xl sm:text-3xl font-black text-amber-400 font-display">15+ Years</span>
            <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Market Excellence</p>
          </div>
        </div>

      </div>

      <AiVoiceSearch
        isOpen={isVoiceSearchOpen}
        onClose={() => setIsVoiceSearchOpen(false)}
        onQueryResolved={(q) => {
          setSearchQuery(q);
          setIsVoiceSearchOpen(false);
        }}
      />

    </section>
  );
}
