"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  MapPin, Grid, List, PhoneCall, CheckCircle2, X, Sparkles, Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAllProperties } from "@/data/properties";
import { getBuilderContact } from "@/lib/builderContact";

interface Property {
  id: number | string;
  slug?: string;
  name: string;
  developer: string;
  type: string;
  subType?: string;
  mainCategory?: string;
  bhk: number;
  price: number;
  priceString: string;
  locality: string;
  city: string;
  area: string;
  images: string[];
  carpetArea?: string;
  furnishingStatus?: string;
  bathroomsBalconies?: string;
  floorDetails?: string;
  contactPhone?: string;
  contactPerson?: string;
  purpose?: string;
  isVerified?: boolean;
  possessionDate?: string;
  postedBy?: string;
  furnished?: string;
}

interface SearchListingsProps {
  initialProperties?: Property[];
  defaultPurpose?: string;
  defaultType?: string;
  defaultCategory?: string;
  defaultQuery?: string;
  defaultBhk?: string;
  defaultMaxBudget?: number;
}

export default function SearchListings({ 
  initialProperties,
  defaultPurpose = "BUY",
  defaultType = "RESIDENTIAL",
  defaultQuery = "",
  defaultBhk = "",
  defaultMaxBudget
}: SearchListingsProps) {
  const [properties] = useState<Property[]>(initialProperties || getAllProperties());
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Filter States
  const [purpose, setPurpose] = useState<"BUY" | "RENT">(defaultPurpose.toUpperCase() === "RENT" ? "RENT" : "BUY");
  const [type, setType] = useState<"RESIDENTIAL" | "COMMERCIAL" | "PLOT">(
    defaultType.toUpperCase() === "COMMERCIAL" ? "COMMERCIAL" : defaultType.toUpperCase() === "PLOT" ? "PLOT" : "RESIDENTIAL"
  );
  const [selectedBhk, setSelectedBhk] = useState<string[]>(defaultBhk ? [defaultBhk] : []);
  const [selectedFurnishing, setSelectedFurnishing] = useState<string[]>([]);
  const [selectedPostedBy, setSelectedPostedBy] = useState<string[]>([]);
  const [isReadyToMove, setIsReadyToMove] = useState<boolean | null>(null);
  const [maxBudget, setMaxBudget] = useState<number>(defaultMaxBudget || 80000000);
  const [searchQuery, setSearchQuery] = useState(defaultQuery);

  // Modal Inquiry
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const handleBhkChange = (bhk: string) => {
    setSelectedBhk((prev) =>
      prev.includes(bhk) ? prev.filter((item) => item !== bhk) : [...prev, bhk]
    );
  };

  const handleFurnishingChange = (status: string) => {
    setSelectedFurnishing((prev) =>
      prev.includes(status) ? prev.filter((item) => item !== status) : [...prev, status]
    );
  };

  const handlePostedByChange = (source: string) => {
    setSelectedPostedBy((prev) =>
      prev.includes(source) ? prev.filter((item) => item !== source) : [...prev, source]
    );
  };

  // Filter Algorithm
  const filtered = properties.filter((p) => {
    // 1. Purpose
    const propPurpose = p.purpose ? p.purpose.toUpperCase() : "BUY";
    if (propPurpose !== purpose) return false;

    // 2. Main Type
    if (type === "COMMERCIAL" && !p.type?.toLowerCase().includes("commercial")) return false;
    if (type === "PLOT" && !p.type?.toLowerCase().includes("plot") && !p.type?.toLowerCase().includes("land")) return false;
    if (type === "RESIDENTIAL" && (p.type?.toLowerCase().includes("commercial") || p.type?.toLowerCase().includes("plot"))) return false;

    // 3. Budget
    if (p.price && p.price > maxBudget) return false;

    // 4. BHK
    if (selectedBhk.length > 0) {
      const bhkStr = p.bhk ? String(p.bhk) : "";
      const matches = selectedBhk.some((val) => {
        if (val === "4+") return p.bhk >= 4;
        return bhkStr === val;
      });
      if (!matches) return false;
    }

    // 5. Furnishing
    if (selectedFurnishing.length > 0) {
      if (!p.furnished || !selectedFurnishing.includes(p.furnished)) return false;
    }

    // 6. Posted By
    if (selectedPostedBy.length > 0) {
      if (!p.postedBy || !selectedPostedBy.includes(p.postedBy)) return false;
    }

    // 7. Possession Status
    if (isReadyToMove !== null) {
      const isReady = p.possessionDate?.toLowerCase().includes("ready") || p.possessionDate?.toLowerCase().includes("completed");
      if (isReadyToMove && !isReady) return false;
      if (!isReadyToMove && isReady) return false;
    }

    // 8. Text Query
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchLoc = p.locality.toLowerCase().includes(q);
      const matchDev = p.developer.toLowerCase().includes(q);
      if (!matchName && !matchLoc && !matchDev) return false;
    }

    return true;
  });

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeProperty) {
      const contactInfo = getBuilderContact(activeProperty);
      try {
        const existing = JSON.parse(localStorage.getItem("unlocked_builder_contacts") || "[]");
        const newContact = {
          id: activeProperty.id,
          propertyName: activeProperty.name,
          builder: contactInfo.builderName,
          phone: contactInfo.phone,
          rawPhone: contactInfo.rawPhone,
          repName: contactInfo.repName,
          roleBadge: contactInfo.roleBadge,
          logoInitial: contactInfo.logoInitial,
          locality: activeProperty.locality,
          city: activeProperty.city,
          unlockedAt: new Date().toLocaleDateString("en-IN")
        };
        const updated = [newContact, ...existing.filter((c: any) => c.id !== activeProperty.id)];
        localStorage.setItem("unlocked_builder_contacts", JSON.stringify(updated));
      } catch (err) {
        console.warn("Error saving builder contact:", err);
      }
    }
    setLeadSubmitted(true);
  };

  const formatPrice = (price: number) => {
    if (price >= 10000000) return `₹ ${(price / 10000000).toFixed(2)} Cr`;
    if (price >= 100000) return `₹ ${(price / 100000).toFixed(0)} Lac`;
    return `₹ ${price.toLocaleString()}`;
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-10 px-4 sm:px-6 lg:px-8 text-slate-900 dark:text-white relative transition-colors duration-250 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Search header controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6 gap-4">
          <div>
            <h1 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-slate-900 dark:text-white tracking-tight font-display">
              {filtered.length} Premium Verified Listings
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1 font-semibold">
              Ahmedabad & Gandhinagar • Zero Brokerage • Direct Owner & Builder Listings
            </p>
          </div>
          
          <div className="flex items-center space-x-3 self-end">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-xl border ${viewMode === "grid" ? "border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400" : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"} transition cursor-pointer`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-xl border ${viewMode === "list" ? "border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400" : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"} transition cursor-pointer`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Global parameter toggler bar */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-wrap gap-4 items-center shadow-xl">
          <div className="bg-slate-100 dark:bg-slate-950 p-1 rounded-xl flex border border-slate-200 dark:border-slate-800 w-full sm:w-auto">
            {(["BUY", "RENT"] as const).map((p) => (
              <button
                key={p}
                onClick={() => {
                  setPurpose(p);
                  setMaxBudget(p === "RENT" ? 150000 : 80000000);
                }}
                className={`flex-1 sm:flex-none px-4 py-1.5 text-xs font-bold rounded-lg transition capitalize cursor-pointer ${
                  purpose === p ? "bg-teal-600 text-white shadow" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {p === "BUY" ? "Buy" : "Rent"}
              </button>
            ))}
          </div>

          <div className="bg-slate-100 dark:bg-slate-950 p-1 rounded-xl flex border border-slate-200 dark:border-slate-800 w-full sm:w-auto">
            {(["RESIDENTIAL", "COMMERCIAL", "PLOT"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`flex-1 sm:flex-none px-4 py-1.5 text-xs font-bold rounded-lg transition capitalize cursor-pointer ${
                  type === t ? "bg-teal-600 text-white shadow" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {t.toLowerCase()}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 flex-grow">
            <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search by Locality, Project or Builder..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none text-slate-900 dark:text-white text-xs sm:text-sm outline-none w-full font-semibold placeholder:text-slate-600 dark:text-slate-400"
            />
          </div>
        </div>

        {/* Dual layout panel */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Advanced Filters Panel */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 h-fit space-y-6 shadow-xl">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-slate-800">
              <span className="font-extrabold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                <Filter className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>Advanced Filters</span>
              </span>
              <button 
                onClick={() => {
                  setSelectedBhk([]);
                  setSelectedFurnishing([]);
                  setSelectedPostedBy([]);
                  setIsReadyToMove(null);
                  setMaxBudget(purpose === "RENT" ? 150000 : 80000000);
                  setSearchQuery("");
                }}
                className="text-xs text-teal-600 dark:text-teal-400 hover:underline font-bold cursor-pointer"
              >
                Clear All
              </button>
            </div>

            {/* Budget range slider */}
            <div className="space-y-2">
              <label className="block text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">
                Max Budget: {formatPrice(maxBudget)}
              </label>
              <input
                type="range"
                min={purpose === "RENT" ? 5000 : 1000000}
                max={purpose === "RENT" ? 250000 : 120000000}
                step={purpose === "RENT" ? 5000 : 1000000}
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-teal-600 bg-slate-200 dark:bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
            </div>

            {/* BHK select (Only for Residential) */}
            {type === "RESIDENTIAL" && (
              <div className="space-y-3">
                <label className="block text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">BHK Type</label>
                <div className="flex flex-col space-y-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                  {["1", "2", "3", "4+"].map((bhk) => (
                    <label key={bhk} className="flex items-center space-x-2.5 cursor-pointer hover:text-teal-600 dark:hover:text-white transition">
                      <input
                        type="checkbox"
                        checked={selectedBhk.includes(bhk)}
                        onChange={() => handleBhkChange(bhk)}
                        className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 bg-slate-100 dark:bg-slate-950 accent-teal-600"
                      />
                      <span>{bhk} BHK</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Furnishing Status */}
            {type === "RESIDENTIAL" && (
              <div className="space-y-3">
                <label className="block text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Furnishing</label>
                <div className="flex flex-col space-y-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                  {["Furnished", "Semi-Furnished", "Unfurnished"].map((f) => (
                    <label key={f} className="flex items-center space-x-2.5 cursor-pointer hover:text-teal-600 dark:hover:text-white transition">
                      <input
                        type="checkbox"
                        checked={selectedFurnishing.includes(f)}
                        onChange={() => handleFurnishingChange(f)}
                        className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 bg-slate-100 dark:bg-slate-950 accent-teal-600"
                      />
                      <span>{f}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Posted By listing source */}
            <div className="space-y-3">
              <label className="block text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Listed By</label>
              <div className="flex flex-col space-y-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                {["Owner", "Agent", "Builder"].map((p) => (
                  <label key={p} className="flex items-center space-x-2.5 cursor-pointer hover:text-teal-600 dark:hover:text-white transition">
                    <input
                      type="checkbox"
                      checked={selectedPostedBy.includes(p)}
                      onChange={() => handlePostedByChange(p)}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 bg-slate-100 dark:bg-slate-950 accent-teal-600"
                    />
                    <span>{p}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Possession construction status */}
            <div className="space-y-3">
              <label className="block text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-wider">Possession Status</label>
              <div className="flex flex-col space-y-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                <label className="flex items-center space-x-2.5 cursor-pointer hover:text-teal-600 dark:hover:text-white transition">
                  <input
                    type="radio"
                    name="possession"
                    checked={isReadyToMove === true}
                    onChange={() => setIsReadyToMove(true)}
                    className="w-4 h-4 rounded-full border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 bg-slate-100 dark:bg-slate-950 accent-teal-600"
                  />
                  <span>Ready to Move</span>
                </label>
                <label className="flex items-center space-x-2.5 cursor-pointer hover:text-teal-600 dark:hover:text-white transition">
                  <input
                    type="radio"
                    name="possession"
                    checked={isReadyToMove === false}
                    onChange={() => setIsReadyToMove(false)}
                    className="w-4 h-4 rounded-full border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 bg-slate-100 dark:bg-slate-950 accent-teal-600"
                  />
                  <span>Under Construction</span>
                </label>
                <label className="flex items-center space-x-2.5 cursor-pointer hover:text-teal-600 dark:hover:text-white transition">
                  <input
                    type="radio"
                    name="possession"
                    checked={isReadyToMove === null}
                    onChange={() => setIsReadyToMove(null)}
                    className="w-4 h-4 rounded-full border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 bg-slate-100 dark:bg-slate-950 accent-teal-600"
                  />
                  <span>Any</span>
                </label>
              </div>
            </div>

          </div>

          {/* Properties Listings Grid */}
          <div className="lg:col-span-3 space-y-6">
            {filtered.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-16 text-center space-y-4 shadow-xl">
                <Sparkles className="w-12 h-12 text-slate-600 dark:text-slate-400 dark:text-slate-600 mx-auto" />
                <h3 className="font-extrabold text-slate-900 dark:text-slate-900 dark:text-white text-lg">No properties match your filter</h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-xs mx-auto">
                  Try widening your budget filter, clearing BHK selectors, or updating your text search to find listings.
                </p>
                <Button 
                  onClick={() => {
                    setSelectedBhk([]);
                    setSelectedFurnishing([]);
                    setSelectedPostedBy([]);
                    setIsReadyToMove(null);
                    setMaxBudget(purpose === "RENT" ? 150000 : 80000000);
                    setSearchQuery("");
                  }}
                  className="bg-teal-600 hover:bg-teal-700 text-white font-bold"
                  size="sm"
                >
                  Reset All Filters
                </Button>
              </div>
            ) : (
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-6" : "space-y-6"}>
                {filtered.map((p) => (
                  <div
                    key={p.id}
                    className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl transition duration-300 hover:border-teal-500/50 group ${
                      viewMode === "list" ? "flex flex-col md:flex-row" : "flex flex-col"
                    }`}
                  >
                    {/* Visual slider block */}
                    <Link href={`/property/${p.slug || p.id}`} className={`relative bg-slate-100 dark:bg-slate-950 overflow-hidden block cursor-pointer ${viewMode === "list" ? "md:w-72 h-64 md:h-auto flex-shrink-0" : "h-56"}`}>
                      <Image
                        src={p.images?.[0] || "https://www.addressbox.com/uploads/large/f6f34e32-57d9-4dd3-af5d-9a23f3edcd76_large.jpg"}
                        alt={p.name}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 bg-slate-900/90 border border-slate-700 text-slate-100 text-[9px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg shadow-sm">
                        {p.postedBy || "Verified"} Listing
                      </span>
                    </Link>

                    {/* Information cards */}
                    <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between items-start">
                          <Link href={`/property/${p.slug || p.id}`} className="block group/title cursor-pointer">
                            <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-slate-900 dark:text-white group-hover/title:text-teal-600 dark:group-hover/title:text-teal-400 transition tracking-tight">
                              {p.name}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-xs font-bold">By {p.developer}</p>
                          </Link>
                          <div className="text-right">
                            <span className="text-sm sm:text-base font-black text-teal-600 dark:text-teal-400 block">{formatPrice(p.price)}</span>
                            <span className="text-[9px] text-slate-600 dark:text-slate-400 font-extrabold uppercase">Zero Brokerage</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-1 text-xs font-semibold text-slate-600 dark:text-slate-400 mt-2">
                          <MapPin className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                          <span>{(p.locality || "Gota").replace(/Loading map\.\.\. Circle,?/gi, "").replace(/Loading map\.\.\.,?/gi, "").trim() || "Gota"}, {p.city}</span>
                        </div>

                        {/* Highlighting tags */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/60 p-3 rounded-xl text-[10px] font-bold text-slate-700 dark:text-slate-300 mt-4">
                          <div>
                            <span className="text-[9px] text-slate-600 dark:text-slate-400 dark:text-slate-500 block uppercase font-bold tracking-wider">Built-Up</span>
                            <span>{p.area}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-600 dark:text-slate-400 dark:text-slate-500 block uppercase font-bold tracking-wider">Carpet Area</span>
                            <span className="text-teal-600 dark:text-teal-400 font-extrabold">{p.carpetArea}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-600 dark:text-slate-400 dark:text-slate-500 block uppercase font-bold tracking-wider">Furnishing</span>
                            <span>{p.furnishingStatus || p.furnished || "Semi-Furnished"}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-slate-600 dark:text-slate-400 dark:text-slate-500 block uppercase font-bold tracking-wider">Baths & Balcony</span>
                            <span>{p.bathroomsBalconies || `${p.bhk || 3} Baths, 1 Balcony`}</span>
                          </div>
                        </div>
                      </div>

                      {/* CTAs */}
                      <div className="flex items-center space-x-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                        <Link 
                          href={`/property/${p.slug || p.id}`}
                          className="flex-1 text-center py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-extrabold transition border border-slate-200 dark:border-slate-700"
                        >
                          View Details
                        </Link>
                        <button
                          className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition flex items-center justify-center space-x-1.5 shadow"
                          onClick={() => setActiveProperty(p)}
                        >
                          <PhoneCall className="w-3.5 h-3.5" />
                          <span>Call Seller</span>
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Seller Contact Modal */}
      {activeProperty && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-900 dark:text-white">Contact Seller for {activeProperty.name}</h3>
              <button onClick={() => setActiveProperty(null)} className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {leadSubmitted && activeProperty ? (
              (() => {
                const contactInfo = getBuilderContact(activeProperty);
                return (
                  <div className="py-2 space-y-5 text-center">
                    {/* Top Soft Teal Card with Builder Logo, Name, Role Badge, Phone, and Green Call Button */}
                    <div className="bg-teal-50/80 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 rounded-2xl p-4 flex items-center justify-between text-left shadow-sm">
                      <div className="flex items-center space-x-3">
                        <div className="w-11 h-11 rounded-full bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800 flex items-center justify-center font-black text-teal-600 dark:text-teal-400 text-xs shadow-xs">
                          {contactInfo.logoInitial}
                        </div>
                        <div>
                          <div className="flex items-center space-x-1.5">
                            <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                              {contactInfo.builderName}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 mt-0.5">
                            <span className="bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">
                              {contactInfo.roleBadge}
                            </span>
                            <span className="font-mono text-slate-900 dark:text-slate-100 font-extrabold text-xs">
                              {contactInfo.phone}
                            </span>
                          </div>
                        </div>
                      </div>
                      <a
                        href={`tel:${contactInfo.rawPhone}`}
                        className="w-10 h-10 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-md transition"
                        title="Call Builder Now"
                      >
                        <PhoneCall className="w-5 h-5 fill-white" />
                      </a>
                    </div>

                    {/* Center Big Green Checkmark */}
                    <div className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                      <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                    </div>

                    {/* Heading */}
                    <div>
                      <h4 className="text-xl font-black text-slate-900 dark:text-slate-900 dark:text-white tracking-tight">Inquiry Submitted Successfully!</h4>
                    </div>

                    {/* Middle Info Box */}
                    <div className="bg-slate-100 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold leading-relaxed">
                      You can now view your connected property information in your{" "}
                      <Link href="/dashboard" className="text-slate-900 dark:text-white font-extrabold underline decoration-teal-500 decoration-2 hover:text-teal-600">
                        Contacted Properties
                      </Link>{" "}
                      section.
                    </div>

                    {/* Subtext */}
                    <div className="space-y-0.5">
                      <h5 className="font-extrabold text-slate-900 dark:text-slate-900 dark:text-white text-sm">Thank You!</h5>
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">Thank you for your interest, the owner will contact you soon.</p>
                    </div>

                    {/* Action Buttons: Close and Contacted Properties */}
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setLeadSubmitted(false);
                          setActiveProperty(null);
                        }}
                        className="py-3 px-4 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 font-extrabold text-xs rounded-2xl transition cursor-pointer shadow-xs"
                      >
                        Close
                      </button>
                      <Link href="/dashboard">
                        <button
                          type="button"
                          className="w-full py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-2xl transition shadow-md cursor-pointer"
                        >
                          Contacted Properties
                        </button>
                      </Link>
                    </div>

                  </div>
                );
              })()
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Your Name</label>
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Phone Number</label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98250 00000"
                    className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-teal-600"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow transition"
                >
                  Get Instant Owner / Builder Number
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
