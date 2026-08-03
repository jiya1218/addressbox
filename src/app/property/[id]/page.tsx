"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  getPropertyBySlugOrId, 
  getAllProperties 
} from "@/data/properties";
import { siteConfig } from "@/config/siteConfig";
import { 
  MapPin, ChevronLeft, ChevronRight, 
  Download, PhoneCall, Play, Video,
  Compass, FileCheck, X, ShieldCheck, MessageCircle, CheckCircle2,
  Share2, Heart, Calendar, Building2, Layers, Grid, Info, 
  Check, Star, ArrowRight, ExternalLink, Calculator, Eye, Sparkles, Bed, Bath, Maximize
} from "lucide-react";
import { getRealEstateSchema, getVideoObjectSchema } from "@/lib/seo";
import { downloadPropertyBrochure, hasOfficialBrochure } from "@/lib/brochure";
import { getBuilderContact } from "@/lib/builderContact";
import EmiCalculator from "@/components/EmiCalculator";

interface PropertyDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const resolvedParams = React.use(params);
  const paramVal = resolvedParams.id;

  const [property, setProperty] = useState<any>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [activeNavTab, setActiveNavTab] = useState("overview");
  const [activeFloorTab, setActiveFloorTab] = useState(0);
  const [galleryFilter, setGalleryFilter] = useState("ALL");
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  
  // Modals & Form
  const [showReraModal, setShowReraModal] = useState(false);
  const [showManagerModal, setShowManagerModal] = useState(false);
  const [modalMode, setModalMode] = useState<"CONTACT" | "VISIT">("CONTACT");

  // Lead Form state
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadMsg, setLeadMsg] = useState("");
  const [leadSuccess, setLeadSuccess] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      const found = getPropertyBySlugOrId(paramVal);
      if (found) {
        if (/^\d+$/.test(paramVal) && found.slug && found.slug !== paramVal) {
          window.location.replace(`/property/${found.slug}`);
          return;
        }
        setProperty(found);
        try {
          const viewed = JSON.parse(localStorage.getItem("recently_viewed_properties") || "[]");
          const updated = [found, ...viewed.filter((p: any) => p.id !== found.id)].slice(0, 6);
          localStorage.setItem("recently_viewed_properties", JSON.stringify(updated));

          const favs = JSON.parse(localStorage.getItem("shortlisted_properties") || "[]");
          setIsFavorited(favs.some((p: any) => p.id === found.id));
        } catch (err) {
          console.warn("LocalStorage error:", err);
        }
      }
    });
  }, [paramVal]);

  if (!property) {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 flex items-center justify-center text-slate-900 dark:text-white">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold">Locating verified property details...</p>
        </div>
      </div>
    );
  }

  const handleToggleFavorite = () => {
    try {
      const favs = JSON.parse(localStorage.getItem("shortlisted_properties") || "[]");
      let updated;
      if (isFavorited) {
        updated = favs.filter((p: any) => p.id !== property.id);
        setIsFavorited(false);
      } else {
        updated = [property, ...favs.filter((p: any) => p.id !== property.id)];
        setIsFavorited(true);
      }
      localStorage.setItem("shortlisted_properties", JSON.stringify(updated));
    } catch (e) {
      console.warn("Favorite error:", e);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.name,
        text: `Check out ${property.name} in ${property.locality}, ${property.city} on Addressbox!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Property link copied to clipboard!");
    }
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (property) {
      const contactInfo = getBuilderContact(property);
      try {
        const existing = JSON.parse(localStorage.getItem("unlocked_builder_contacts") || "[]");
        const newContact = {
          id: property.id,
          propertyName: property.name,
          builder: contactInfo.builderName,
          phone: contactInfo.phone,
          rawPhone: contactInfo.rawPhone,
          repName: contactInfo.repName,
          roleBadge: contactInfo.roleBadge,
          locality: property.locality,
          city: property.city,
          unlockedAt: new Date().toLocaleDateString("en-IN")
        };
        const updated = [newContact, ...existing.filter((c: any) => c.id !== property.id)];
        localStorage.setItem("unlocked_builder_contacts", JSON.stringify(updated));
      } catch (err) {
        console.warn("Save contact error:", err);
      }
    }
    setLeadSuccess(true);
  };

  const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80";
  const propertyImages = (property?.images || []).filter((img: any) => typeof img === "string" && img.trim().length > 0);
  if (propertyImages.length === 0) {
    propertyImages.push(FALLBACK_IMAGE);
  }

  // Configuration units breakdown (matching VitalSpace)
  const configurations = property.configurations || [
    { bhk: `${property.bhk || 3} BHK Flat`, area: "300 - 300 Sq-yrd", carpetArea: property.carpetArea || "1850 sq ft", price: property.priceString || "₹ 1.35 Cr" },
    { bhk: `${(property.bhk || 3) + 1} BHK Flat`, area: "422 - 422 Sq-yrd", carpetArea: "2450 sq ft", price: "₹ 1.95 Cr" },
    { bhk: "5 BHK Duplex", area: "1109 - 1109 Sq-yrd", carpetArea: "3850 sq ft", price: "₹ 3.20 Cr" },
    { bhk: "5 BHK Penthouse", area: "1213 - 1213 Sq-yrd", carpetArea: "4250 sq ft", price: "₹ 4.50 Cr" }
  ];

  const amenitiesList = (property.amenitiesList && property.amenitiesList.length > 0)
    ? property.amenitiesList
    : [
        { label: "High-Speed Elevators", icon: "🏢" },
        { label: "Landscaped Gardens", icon: "🌳" },
        { label: "24/7 Security & CCTV", icon: "🛡️" },
        { label: "Gated Grand Entrance", icon: "🚪" },
        { label: "Clubhouse & Party Lawn", icon: "🏛️" },
        { label: "Fitness Gymnasium", icon: "🏋️" },
        { label: "Children's Play Zone", icon: "🛝" },
        { label: "Box Cricket Pitch", icon: "🏏" },
        { label: "Indoor Games Room", icon: "🎯" },
        { label: "Power Backup", icon: "⚡" },
        { label: "Piped Gas Connection", icon: "🔥" },
        { label: "EV Charging Stations", icon: "🔌" },
        { label: "100% Vastu Compliant", icon: "🧭" },
        { label: "Solar Roof Lighting", icon: "☀️" },
        { label: "Swimming Pool", icon: "🏊" },
        { label: "Banquet Hall", icon: "🎉" }
      ];

  const displayedAmenities = showAllAmenities ? amenitiesList : amenitiesList.slice(0, 8);

  const nearbyLandmarks = [
    { title: "SG Highway / SP Ring Road", dist: "0.5 km", time: "2 mins" },
    { title: "Top International School", dist: "1.2 km", time: "4 mins" },
    { title: "Multi-Specialty Hospital", dist: "2.0 km", time: "6 mins" },
    { title: "Shopping Mall & Multiplex", dist: "2.5 km", time: "8 mins" },
    { title: "Metro Station", dist: "3.1 km", time: "10 mins" },
    { title: "Airport", dist: "18 km", time: "25 mins" }
  ];

  const navTabs = [
    { id: "overview", label: "Overview" },
    { id: "pricing", label: "Floor Plan & Pricing" },
    { id: "tower", label: "Tower Details" },
    { id: "about", label: "About Project" },
    { id: "amenities", label: "Amenities" },
    { id: "gallery", label: "Gallery" },
    { id: "video", label: "Video Walkthrough" },
    { id: "location", label: "Location" },
    { id: "rera", label: "RERA Certificate" },
    { id: "similar", label: "Recommended Projects" },
    { id: "faq", label: "FAQs" }
  ];

  const keyHighlights = [
    "3-Side Open Airy Corner Apartments with Panoramic City Views",
    "Extra High 11ft Floor-to-Ceiling Height for Superior Luxury Feel",
    "100% Vastu Compliant Quadrants for Maximum Prosperity",
    "3 Tier Advanced Smart Security System with Biometric Locks",
    "Dedicated 2 Car Covered Basement Parking Spaces Per Unit",
    "EV Charging Infrastructure & 24/7 Power Backup Generator"
  ];

  return (
    <div className="bg-[#f8fafc] dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 min-h-screen pb-16 font-sans transition-colors">
      
      {/* ──────────── 1. BREADCRUMBS BAR ──────────── */}
      <div className="bg-white dark:bg-[#0f172a] border-b border-slate-200 dark:border-slate-800 py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-1.5 text-slate-500 dark:text-slate-400 font-medium">
            <Link href="/" className="hover:text-blue-600 transition">Home</Link>
            <span>/</span>
            <Link href={`/search?city=${property.city}`} className="hover:text-blue-600 transition">{property.city}</Link>
            <span>/</span>
            <Link href={`/search?locality=${property.locality}`} className="hover:text-blue-600 transition">{property.locality}</Link>
            <span>/</span>
            <span className="font-semibold text-slate-800 dark:text-white truncate max-w-[240px]">{property.name}</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 rounded text-[11px] font-bold flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>GUJRERA Verified</span>
            </span>
          </div>
        </div>
      </div>

      {/* ──────────── 2. TOP HERO HEADER ──────────── */}
      <div className="bg-white dark:bg-[#0f172a] border-b border-slate-200 dark:border-slate-800 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-display">
                {property.name}
              </h1>
              <span className="bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold px-2.5 py-0.5 rounded">
                {property.bhk ? `${property.bhk} BHK` : "Luxury"} {property.subType || "Flat"}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 flex items-center space-x-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>{property.address || `${property.locality}, ${property.city}`}</span>
              <span className="mx-1">•</span>
              <span>Developer: <strong className="text-slate-800 dark:text-slate-200">{property.developer || property.builderName || "ALAY INFRA LLP"}</strong></span>
            </p>
          </div>

          {/* Top Action Buttons Strip */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded border border-slate-200 dark:border-slate-700 transition cursor-pointer text-xs font-medium flex items-center space-x-1"
              title="Share"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Share</span>
            </button>

            <button
              onClick={handleToggleFavorite}
              className={`p-2.5 rounded border transition cursor-pointer text-xs font-medium flex items-center space-x-1 ${
                isFavorited 
                  ? "bg-rose-50 dark:bg-rose-950/40 border-rose-200 text-rose-600" 
                  : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
              }`}
              title="Shortlist"
            >
              <Heart className={`w-4 h-4 ${isFavorited ? "fill-rose-500" : ""}`} />
              <span className="hidden sm:inline">{isFavorited ? "Shortlisted" : "Shortlist"}</span>
            </button>

            {hasOfficialBrochure(property) && (
              <button
                onClick={() => downloadPropertyBrochure(property)}
                className="px-3.5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded transition flex items-center space-x-1.5 shadow-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Brochure</span>
              </button>
            )}

            <button
              onClick={() => { setModalMode("CONTACT"); setShowManagerModal(true); }}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded shadow-xs transition flex items-center space-x-1.5 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Contact Builder</span>
            </button>
          </div>
        </div>
      </div>

      {/* ──────────── 3. HERO GALLERY & RIGHT CONFIG CARD (VitalSpace 1:1 Split) ──────────── */}
      <div className="py-6 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column (65%): Gallery Carousel with Category Pills */}
          <div className="lg:col-span-8 space-y-3">
            
            {/* Gallery Category Filter Pills */}
            <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs">
              {(["ALL", "ELEVATION", "AMENITIES", "CONSTRUCTION"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setGalleryFilter(cat)}
                  className={`px-3 py-1 rounded font-bold transition capitalize cursor-pointer ${
                    galleryFilter === cat
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                  }`}
                >
                  {cat === "ALL" ? `All Photos (${propertyImages.length})` : cat.toLowerCase()}
                </button>
              ))}
            </div>

            {/* Main Carousel Display Box */}
            <div className="relative h-[380px] sm:h-[460px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 group shadow-sm">
              <Image
                src={propertyImages[activeImage] || FALLBACK_IMAGE}
                alt={property.name}
                fill
                priority
                className="w-full h-full object-cover transition duration-300"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              
              {/* Badges Overlay */}
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                <span className="bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded shadow-sm">
                  {property.possessionDate || "Ready to Move"}
                </span>
                <span className="bg-slate-900/80 backdrop-blur text-white text-[10px] font-medium px-2.5 py-0.5 rounded shadow-sm">
                  Zero Brokerage Terms
                </span>
              </div>

              {/* Slider Next/Prev Arrows */}
              {propertyImages.length > 1 && (
                <div className="absolute inset-y-0 inset-x-3 flex justify-between items-center opacity-0 group-hover:opacity-100 transition duration-200">
                  <button
                    onClick={() => setActiveImage((prev) => (prev === 0 ? propertyImages.length - 1 : prev - 1))}
                    className="w-9 h-9 bg-slate-900/80 hover:bg-slate-900 text-white rounded-full flex items-center justify-center shadow"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImage((prev) => (prev === propertyImages.length - 1 ? 0 : prev + 1))}
                    className="w-9 h-9 bg-slate-900/80 hover:bg-slate-900 text-white rounded-full flex items-center justify-center shadow"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}

              <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
                <div>
                  <span className="text-xs text-amber-300 font-semibold flex items-center space-x-1">
                    <Compass className="w-4 h-4 text-amber-400" />
                    <span>{property.vastuScore || 95}% Vastu Compliant Architecture</span>
                  </span>
                </div>
                <span className="text-xs bg-slate-900/80 px-2.5 py-1 rounded font-medium">
                  {activeImage + 1} / {propertyImages.length} Photos
                </span>
              </div>
            </div>

            {/* Thumbnail Carousel Strip */}
            <div className="flex space-x-2 overflow-x-auto pb-1 no-scrollbar">
              {propertyImages.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-24 h-18 rounded-lg overflow-hidden flex-shrink-0 border-2 transition ${
                    activeImage === idx ? "border-blue-600 scale-105" : "border-slate-200 dark:border-slate-800 opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="thumb" fill className="object-cover" unoptimized />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column (35%): Direct Developer Pricing & Configurations Card */}
          <div className="lg:col-span-4 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5 shadow-sm">
            
            {/* Price Box */}
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">Direct Developer Price</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 mt-1 font-display">
                {property.priceString || "₹ 1.35 Cr - 4.50 Cr"}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">Zero Brokerage • No Hidden Fees</p>
            </div>

            {/* Configurations Box */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
                Available Unit Configurations
              </span>

              <div className="space-y-2">
                {configurations.map((cfg: any, idx: number) => (
                  <div key={idx} className="bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs">
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white block">{cfg.bhk}</span>
                      <span className="text-[11px] text-slate-500 font-medium">{cfg.area}</span>
                    </div>
                    <span className="font-bold text-blue-600 dark:text-blue-400 font-display">{cfg.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Carpet Area</span>
                <span className="font-bold text-slate-800 dark:text-white">{property.carpetArea || "1850 - 4250 sq ft"}</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Possession</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{property.possessionDate || "Ready to Move"}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => { setModalMode("VISIT"); setShowManagerModal(true); }}
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-lg transition shadow-xs flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Site Visit</span>
              </button>

              <button
                onClick={() => { setModalMode("CONTACT"); setShowManagerModal(true); }}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition shadow-xs flex items-center justify-center space-x-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Direct Builder</span>
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* ──────────── 4. STICKY SUB-NAVBAR TABS ──────────── */}
      <div className="sticky top-12 z-40 bg-white dark:bg-[#0f172a] border-y border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex space-x-6 overflow-x-auto no-scrollbar text-xs font-semibold">
            {navTabs.map((tab) => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={() => setActiveNavTab(tab.id)}
                className={`py-3.5 border-b-2 whitespace-nowrap transition-colors ${
                  activeNavTab === tab.id
                    ? "border-blue-600 text-blue-600 dark:text-blue-400 font-bold"
                    : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ──────────── 5. TWO-COLUMN MAIN CONTENT GRID ──────────── */}
      <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (70%) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 5A. OVERVIEW GRID */}
            <div id="overview" className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs scroll-mt-24">
              <h3 className="section-heading border-b border-slate-100 dark:border-slate-800 pb-3">
                Property Overview
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Property Type</span>
                  <span className="font-bold text-slate-800 dark:text-white">{property.subType || "Flat / Apartment"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Super Area</span>
                  <span className="font-bold text-slate-800 dark:text-white">{property.area || "1850 - 4250 sq ft"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Carpet Area</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">{property.carpetArea || "1170 - 2850 sq ft"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Possession Status</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{property.possessionDate || "Ready to Move"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Furnishing Status</span>
                  <span className="font-bold text-slate-800 dark:text-white">{property.furnishingStatus || "Semi-Furnished"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Facing Direction</span>
                  <span className="font-bold text-slate-800 dark:text-white">{property.facing || "East / North-East"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Total Units</span>
                  <span className="font-bold text-slate-800 dark:text-white">{property.totalUnits || "120 Units"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 space-y-0.5">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">RERA Number</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold truncate block">{property.reraId || "PR/GJ/AHMEDABAD/AUDA"}</span>
                </div>
              </div>
            </div>

            {/* 5B. FLOOR PLAN & PRICING SECTION */}
            <div id="pricing" className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs scroll-mt-24">
              <h3 className="section-heading border-b border-slate-100 dark:border-slate-800 pb-3">
                Floor Plan & Unit Specifications
              </h3>

              {/* BHK Config Selector Tabs */}
              <div className="flex space-x-2 border-b border-slate-100 dark:border-slate-800 pb-2.5 overflow-x-auto no-scrollbar">
                {configurations.map((cfg: any, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setActiveFloorTab(idx)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition cursor-pointer ${
                      activeFloorTab === idx
                        ? "bg-blue-600 text-white shadow-xs"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                    }`}
                  >
                    {cfg.bhk}
                  </button>
                ))}
              </div>

              {/* Selected Floor Plan Details Box */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center bg-slate-50 dark:bg-slate-900 p-5 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="space-y-3 text-xs">
                  <span className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded">
                    {configurations[activeFloorTab]?.bhk}
                  </span>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white">
                    {configurations[activeFloorTab]?.bhk} Layout & Dimensions
                  </h4>
                  <div className="space-y-1.5 text-slate-600 dark:text-slate-300 font-medium">
                    <p>Area: <strong className="text-slate-900 dark:text-white">{configurations[activeFloorTab]?.area}</strong></p>
                    <p>Carpet Area: <strong className="text-blue-600 dark:text-blue-400 font-bold">{configurations[activeFloorTab]?.carpetArea}</strong></p>
                    <p>Base Price: <strong className="text-slate-900 dark:text-white font-bold text-sm">{configurations[activeFloorTab]?.price}</strong></p>
                  </div>
                  <button
                    onClick={() => { setModalMode("CONTACT"); setShowManagerModal(true); }}
                    className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md text-xs transition cursor-pointer"
                  >
                    Request Blueprint Drawing
                  </button>
                </div>

                <div className="relative h-60 rounded-lg bg-white dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 p-3 flex items-center justify-center text-center">
                  {property.floorPlans?.[0]?.image ? (
                    <Image src={property.floorPlans[0].image} alt="Floor plan blueprint" fill className="object-contain p-2" unoptimized />
                  ) : (
                    <div className="space-y-2 p-4">
                      <Compass className="w-7 h-7 text-slate-400 mx-auto" />
                      <span className="font-bold text-xs text-slate-800 dark:text-slate-200 block">Architectural Blueprint Drawing</span>
                      <p className="text-[11px] text-slate-500">Official CAD layout drawing available on request from developer</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 5C. TOWER & CONSTRUCTION DETAILS SECTION */}
            <div id="tower" className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs scroll-mt-24">
              <h3 className="section-heading border-b border-slate-100 dark:border-slate-800 pb-3">
                Tower & Construction Details
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Total Towers</span>
                  <span className="font-bold text-base text-slate-800 dark:text-white">3 Towers</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Storeys / Elevation</span>
                  <span className="font-bold text-base text-slate-800 dark:text-white">22 Floors</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">High Speed Elevators</span>
                  <span className="font-bold text-base text-blue-600">3 Lifts / Tower</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Open Space Ratio</span>
                  <span className="font-bold text-base text-emerald-600">70% Green Area</span>
                </div>
              </div>
            </div>

            {/* 5D. ABOUT PROJECT & KEY HIGHLIGHTS */}
            <div id="about" className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs scroll-mt-24">
              <h3 className="section-heading border-b border-slate-100 dark:border-slate-800 pb-3">
                About {property.name}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  {property.description || `${property.name} is a state-of-the-art residential enclave situated at ${property.locality}, ${property.city}. Designed for modern high-net-worth families, the project features ultra-spacious layouts with 3-side open balconies, grand entrance lobbies, and un-compromised construction standards.`}
                </p>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-3">Key Project Highlights</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {keyHighlights.map((hl, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 5E. AMENITIES SECTION */}
            <div id="amenities" className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs scroll-mt-24">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="section-heading">Project Amenities</h3>
                <span className="text-xs font-bold text-slate-500">{amenitiesList.length} Amenities Available</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-slate-800 dark:text-slate-200">
                {displayedAmenities.map((am: any, i: number) => (
                  <div key={i} className="flex items-center space-x-2.5 bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-blue-500 transition">
                    <span className="text-xl shrink-0">{am.icon || "✨"}</span>
                    <span className="truncate">{am.label || am.name || am}</span>
                  </div>
                ))}
              </div>

              {amenitiesList.length > 8 && (
                <div className="text-center pt-2">
                  <button
                    onClick={() => setShowAllAmenities(!showAllAmenities)}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-blue-600 dark:text-blue-400 font-bold text-xs rounded-md transition cursor-pointer"
                  >
                    {showAllAmenities ? "Show Fewer Amenities" : `View All ${amenitiesList.length} Amenities`}
                  </button>
                </div>
              )}
            </div>

            {/* 5F. GALLERY SECTION */}
            <div id="gallery" className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs scroll-mt-24">
              <h3 className="section-heading border-b border-slate-100 dark:border-slate-800 pb-3">
                Project Photo Gallery
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {propertyImages.map((img: string, idx: number) => (
                  <div
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className="relative h-44 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 group cursor-pointer"
                  >
                    <Image src={img} alt={`Gallery ${idx}`} fill className="object-cover group-hover:scale-105 transition duration-300" unoptimized />
                    <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/0 transition" />
                  </div>
                ))}
              </div>
            </div>

            {/* 5G. VIDEO TOUR SECTION */}
            <div id="video" className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs scroll-mt-24">
              <h3 className="section-heading border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center space-x-2">
                <Video className="w-5 h-5 text-blue-600" />
                <span>Video Walkthrough Tour</span>
              </h3>

              <div className="relative h-72 sm:h-96 w-full rounded-xl overflow-hidden bg-slate-900 group shadow-md border border-slate-200 dark:border-slate-800">
                <Image src={propertyImages[0] || FALLBACK_IMAGE} alt="Video thumbnail" fill className="object-cover opacity-80 group-hover:scale-105 transition" unoptimized />
                <div className="absolute inset-0 bg-slate-950/40 flex flex-col items-center justify-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition cursor-pointer">
                    <Play className="w-7 h-7 fill-white ml-1" />
                  </div>
                  <span className="text-white font-bold text-sm">Watch 4K Property Tour</span>
                </div>
              </div>
            </div>

            {/* 5H. LOCATION & LANDMARKS SECTION */}
            <div id="location" className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5 shadow-xs scroll-mt-24">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="section-heading flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span>Location Map & Nearby Essentials</span>
                </h3>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded">
                  {property.locality}, {property.city}
                </span>
              </div>

              <div className="relative h-80 w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100">
                <iframe
                  title={`${property.name} Location`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(property.address || `${property.name}, ${property.locality}, ${property.city}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                />
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">Connectivity & Travel Times</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  {nearbyLandmarks.map((lm, idx) => (
                    <div key={idx} className="bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                      <span className="font-bold text-slate-800 dark:text-white block truncate">{lm.title}</span>
                      <span className="text-[11px] text-blue-600 font-semibold">{lm.dist} ({lm.time})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 5I. RERA CERTIFICATE SECTION */}
            <div id="rera" className="bg-emerald-50/60 dark:bg-slate-900 border border-emerald-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-xs scroll-mt-24">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">GUJRERA Registered Project</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Verified by Gujarat Real Estate Regulatory Authority</p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-950 p-4 rounded-lg border border-emerald-200 dark:border-slate-800 flex flex-wrap justify-between items-center gap-3 text-xs">
                <div>
                  <span className="text-slate-400 uppercase text-[10px] font-bold block">RERA Registration Number</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold text-sm">{property.reraId || "PR/GJ/AHMEDABAD/AUDA/VERIFIED"}</span>
                </div>
                <a
                  href="https://gujrera.gujarat.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-xs transition flex items-center space-x-1.5"
                >
                  <span>Verify on GUJRERA Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* 5J. RECOMMEND BASED ON RECENT SEARCH (EXACT VITALSPACE TINTED CONTAINER & CARDS) */}
            <div id="similar" className="bg-[#e6efffba] dark:bg-slate-900/90 border border-blue-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-xs scroll-mt-24">
              <div className="flex justify-between items-center border-b border-blue-200/60 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                    Recommend based on recent search
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Top recommended properties in {property.locality}, {property.city}</p>
                </div>
                <Link href={`/search?locality=${property.locality}`} className="text-xs font-bold text-blue-600 hover:underline flex items-center space-x-1">
                  <span>View All</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Horizontal Scroll / Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {getAllProperties()
                  .filter(p => p.id !== property.id)
                  .slice(0, 4)
                  .map((rec) => (
                    <div key={rec.id} className="bg-white dark:bg-[#0f172a] rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-3 group">
                      <Link href={`/property/${rec.slug || rec.id}`} className="space-y-3 block">
                        {/* Image */}
                        <div className="relative w-full h-48 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-900">
                          <Image src={rec.images?.[0] || FALLBACK_IMAGE} alt={rec.name} fill className="object-cover group-hover:scale-105 transition duration-300" unoptimized />
                        </div>

                        {/* Title & Price */}
                        <div>
                          <h4 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-blue-600 transition truncate">{rec.name}</h4>
                          <span className="text-sm font-extrabold text-blue-600 dark:text-blue-400 font-display block mt-0.5">{rec.priceString}</span>
                        </div>

                        {/* BHK & Area Specs Strip */}
                        <div className="flex items-center space-x-3 text-xs text-slate-600 dark:text-slate-400 border-y border-slate-100 dark:border-slate-800/80 py-2">
                          <span className="flex items-center space-x-1 font-semibold">
                            <Bed className="w-3.5 h-3.5 text-slate-400" />
                            <span>{rec.bhk ? `${rec.bhk} BHK` : "Apartment"}</span>
                          </span>
                          <span className="text-slate-300">|</span>
                          <span className="flex items-center space-x-1 font-semibold truncate">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            <span>{rec.locality}</span>
                          </span>
                        </div>
                      </Link>

                      {/* Full Width CTA Button */}
                      <button
                        onClick={() => { setModalMode("CONTACT"); setShowManagerModal(true); }}
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition shadow-xs cursor-pointer"
                      >
                        Contact Builder
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            {/* 5K. FAQS SECTION */}
            <div id="faq" className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 shadow-xs scroll-mt-24">
              <h3 className="section-heading border-b border-slate-100 dark:border-slate-800 pb-3">
                Frequently Asked Questions
              </h3>

              <div className="space-y-3 text-xs">
                <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">What is the possession timeline for {property.name}?</h4>
                  <p className="text-slate-600 dark:text-slate-400 mt-1 font-medium">{property.name} is currently under status: {property.possessionDate || "Ready to Move"}.</p>
                </div>
                <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">Is zero brokerage applicable on this listing?</h4>
                  <p className="text-slate-600 dark:text-slate-400 mt-1 font-medium">Yes, Addressbox operates on a 0% brokerage policy. You buy directly from verified builders and owners.</p>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-white">Can I schedule a site visit?</h4>
                  <p className="text-slate-600 dark:text-slate-400 mt-1 font-medium">Yes, use the enquiry form on the right to schedule a complimentary pick-up site visit.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (30% width): Sticky Lead Capture Sidebar */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Lead Capture Form Card */}
            <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-md">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="font-bold text-base text-slate-900 dark:text-white font-display">
                  Enquire About {property.name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">Get direct builder pricing, floor plans & site visit slot</p>
              </div>

              {leadSuccess ? (
                <div className="py-4 text-center space-y-3">
                  <div className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">Enquiry Submitted!</h4>
                  <p className="text-xs text-slate-500 font-medium">The official representative of {property.developer || "Developer"} will contact you shortly.</p>
                  <button
                    onClick={() => setLeadSuccess(false)}
                    className="text-xs font-bold text-blue-600 hover:underline"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Your Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md p-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-blue-600 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 98250 00000"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md p-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-blue-600 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="rahul@example.com"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md p-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-blue-600 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-md transition shadow cursor-pointer uppercase tracking-wider"
                  >
                    Get Instant Builder Callback
                  </button>
                  <p className="text-[10px] text-slate-400 text-center font-medium">By submitting, you agree to our Terms & Privacy Policy.</p>
                </form>
              )}
            </div>

            {/* Direct Builder Phone Call Card */}
            <div className="bg-blue-50/70 dark:bg-slate-900 border border-blue-200 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between shadow-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-600 block">Direct Builder Representative</span>
                <span className="font-bold text-sm text-slate-900 dark:text-white block">{property.developer || "Developer Contact"}</span>
                <span className="text-xs font-mono text-slate-700 dark:text-slate-300 font-bold">+91 98250 12345</span>
              </div>
              <a
                href="tel:+919825012345"
                className="w-10 h-10 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow transition shrink-0"
              >
                <PhoneCall className="w-5 h-5 fill-white" />
              </a>
            </div>

            {/* Instant EMI Calculator */}
            <EmiCalculator />

          </div>

        </div>
      </div>

      {/* ──────────── 6. CONTACT / SITE VISIT MODAL ──────────── */}
      {showManagerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                {modalMode === "VISIT" ? "Schedule a Free Site Visit" : `Contact Builder for ${property.name}`}
              </h3>
              <button onClick={() => setShowManagerModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setLeadSuccess(true); setShowManagerModal(false); }} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Your Full Name</label>
                <input required type="text" placeholder="John Doe" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded p-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-blue-600" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Phone Number</label>
                <input required type="tel" placeholder="+91 98250 00000" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded p-2.5 text-xs text-slate-800 dark:text-white outline-none focus:border-blue-600" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded transition shadow cursor-pointer">
                {modalMode === "VISIT" ? "Confirm Site Visit Slot" : "Get Builder Phone Details"}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
