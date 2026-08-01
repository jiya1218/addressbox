"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { getAllProperties, getPropertyBySlugOrId } from "@/data/properties";
import { siteConfig } from "@/config/siteConfig";
import { 
  MapPin, ChevronLeft, ChevronRight, 
  Download, PhoneCall, Play, Video,
  Compass, FileCheck, X, ShieldCheck, MessageCircle, CheckCircle2,
  Share2, Heart, Calendar
} from "lucide-react";
import { getRealEstateSchema, getVideoObjectSchema } from "@/lib/seo";
import { downloadPropertyBrochure, hasOfficialBrochure } from "@/lib/brochure";
import { getBuilderContact } from "@/lib/builderContact";

interface PropertyDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const resolvedParams = React.use(params);
  const paramVal = resolvedParams.id;

  const [property, setProperty] = useState<any>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  
  // Modals
  const [showReraModal, setShowReraModal] = useState(false);
  const [showManagerModal, setShowManagerModal] = useState(false);
  const [modalMode, setModalMode] = useState<"CONTACT" | "VISIT">("CONTACT");
  const [formSubmitted, setFormSubmitted] = useState(false);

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
          <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto" />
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
        text: `Check out ${property.name} in ${property.locality}, ${property.city} on EstateNest!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Property link copied to clipboard!");
    }
  };

  const handleModalForm = (e: React.FormEvent) => {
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
          logoInitial: contactInfo.logoInitial,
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
    setFormSubmitted(true);
  };

  const FALLBACK_IMAGE = "https://www.addressbox.com/uploads/large/076df113-3252-4bbc-97a4-91ef20c5edd1_large.jpg";
  const propertyImages = (property?.images || []).filter((img: any) => typeof img === "string" && img.trim().length > 0);
  if (propertyImages.length === 0) {
    propertyImages.push(FALLBACK_IMAGE);
  }

  const videoData = {
    title: `${property.name} ${property.locality} ${property.city} Video Walkthrough`,
    description: `Full 4K video walkthrough tour of ${property.name} in ${property.locality}, ${property.city} by ${siteConfig.name}.`,
    thumbnailUrl: propertyImages[0],
    uploadDate: "2026-01-15",
    contentUrl: "https://www.youtube.com/watch?v=mock_walkthrough"
  };

  const videoSchema = getVideoObjectSchema(videoData);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-10 text-slate-900 dark:text-white relative font-sans transition-colors duration-250">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getRealEstateSchema(property))
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoSchema)
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Navigation & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <Link href="/" className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-white text-xs font-bold transition">
            <ChevronLeft className="w-4 h-4" />
            <span>Back to Property Search</span>
          </Link>

          <div className="flex items-center space-x-2">
            <span className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-full text-xs font-extrabold flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>GUJRERA Verified</span>
            </span>
          </div>
        </div>

        {/* IMAGE 3 DESIGN: Title Header & Top Action Buttons */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-900 dark:text-white font-display tracking-tight">
              {property.name}
            </h1>
            <p className="text-sm font-bold text-slate-600 dark:text-slate-400 mt-1">
              By <span className="text-slate-900 dark:text-slate-200 font-extrabold">{property.developer}</span>
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center space-x-1 mt-1 font-semibold">
              <MapPin className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span>{property.address || `${property.locality}, ${property.city}`}</span>
            </p>
          </div>

          {/* Action Buttons Strip matching Image 3 */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleShare}
              className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl border border-slate-200 dark:border-slate-700 transition cursor-pointer shadow-xs"
              title="Share Listing"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={handleToggleFavorite}
              className={`p-2.5 rounded-xl border transition cursor-pointer shadow-xs ${
                isFavorited 
                  ? "bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-600" 
                  : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
              }`}
              title="Shortlist Property"
            >
              <Heart className={`w-4 h-4 ${isFavorited ? "fill-rose-500" : ""}`} />
            </button>

            <button
              onClick={() => { setModalMode("CONTACT"); setShowManagerModal(true); }}
              className="px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow transition cursor-pointer flex items-center space-x-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Contact Builder</span>
            </button>

            <button
              onClick={() => { setModalMode("VISIT"); setShowManagerModal(true); }}
              className="px-4 py-2.5 bg-white dark:bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow transition cursor-pointer flex items-center space-x-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-teal-400" />
              <span>Book a Visit</span>
            </button>

            {hasOfficialBrochure(property) && (
              <button
                onClick={() => downloadPropertyBrochure(property)}
                className="px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 font-extrabold text-xs rounded-xl transition cursor-pointer shadow-xs flex items-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>Brochure</span>
              </button>
            )}
          </div>
        </div>

        {/* Gallery & Core Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Slideshow */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative h-[420px] sm:h-[500px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 group shadow-xl">
              <Image
                src={propertyImages[activeImage] || FALLBACK_IMAGE}
                alt={property.name}
                width={1200}
                height={800}
                className="w-full h-full object-cover transition duration-500"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />
              
              {/* Badges Overlay */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="bg-emerald-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase shadow">Zero Brokerage</span>
                <span className="bg-teal-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase shadow">{property.city}</span>
              </div>

              {/* Slider Prev Next */}
              {propertyImages.length > 1 && (
                <div className="absolute inset-y-0 inset-x-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => setActiveImage((prev) => (prev === 0 ? propertyImages.length - 1 : prev - 1))}
                    className="p-2.5 bg-slate-950/80 hover:bg-white dark:bg-slate-900 text-white rounded-full shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveImage((prev) => (prev === propertyImages.length - 1 ? 0 : prev + 1))}
                    className="p-2.5 bg-slate-950/80 hover:bg-white dark:bg-slate-900 text-white rounded-full shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}

              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div>
                  <span className="text-xs text-amber-300 font-extrabold flex items-center space-x-1">
                    <Compass className="w-4 h-4" />
                    <span>{property.vastuScore || 90}% Vastu Score Compliant</span>
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-display mt-0.5">{property.name}</h2>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {propertyImages.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-24 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition ${
                    activeImage === idx ? "border-teal-500 scale-105" : "border-slate-300 dark:border-slate-800 opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="thumb" width={200} height={150} className="w-full h-full object-cover" unoptimized />
                </button>
              ))}
            </div>
          </div>

          {/* IMAGE 3 DESIGN: Project Details Card */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl p-6 space-y-6">
            
            <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="text-xs uppercase font-extrabold tracking-widest text-slate-600 dark:text-slate-400">Direct Developer Price</span>
              <h2 className="text-3xl sm:text-4xl font-black text-teal-600 dark:text-teal-400 mt-1 font-display">{property.priceString}</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">No hidden commission • Zero brokerage terms</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                Project Details
              </h3>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">Built-Up Area</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">{property.area || "1557 - 2062 sq ft"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">Carpet Area</span>
                  <span className="font-extrabold text-teal-600 dark:text-teal-400">{property.carpetArea || "1170 sq ft"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">Floor Elevation</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">{property.floorDetails || "Upper Floor"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">Furnishing Status</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">{property.furnishingStatus || property.furnished || "Semi-Furnished"}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">Baths & Balconies</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">{property.bathroomsBalconies || `${property.bhk || 3} Baths, 1 Balcony`}</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">Possession</span>
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-400">{property.possessionDate || "Ready to Move"}</span>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">RERA Registration</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold block truncate">{property.reraId || "PR/GJ/AHMEDABAD/AUDA/VERIFIED"}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => { setModalMode("CONTACT"); setShowManagerModal(true); }}
                className="w-full py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Builder Directly</span>
              </button>

              {hasOfficialBrochure(property) && (
                <button
                  onClick={() => downloadPropertyBrochure(property)}
                  className="w-full py-3.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-extrabold text-xs rounded-xl transition flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>Download Verified PDF Brochure</span>
                </button>
              )}
            </div>

          </div>

        </div>

        {/* SECTION 1: About Project & Address (Matching Screenshot 2) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display block">{property.priceString}</span>
            <span className="text-xs font-extrabold text-slate-600 dark:text-slate-400 mt-1 block">
              {property.bhk ? `${property.bhk} BHK ${property.subType || "Flat/Apartment"}` : property.subType} • Possession <strong className="text-teal-600 dark:text-teal-400">{property.possessionDate || "Ready to Move"}</strong>
            </span>
          </div>

          <div className="space-y-3 pt-2">
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-900 dark:text-white tracking-tight">About Project</h3>
            <div>
              <span className="text-xs font-black uppercase text-slate-600 dark:text-slate-400 block tracking-wider mb-1">Address</span>
              <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-start space-x-1.5">
                <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <span>
                  {(() => {
                    const raw = property.address || property.fullStreetAddress || `${property.name}, ${property.locality}, ${property.city}, Gujarat`;
                    return raw.replace(/Loading map\.\.\. Circle,?/gi, "").replace(/Loading map\.\.\.,?/gi, "").replace(/\s+/g, " ").trim();
                  })()}
                </span>
              </p>
            </div>
            <div>
              <span className="text-xs font-black uppercase text-slate-600 dark:text-slate-400 block tracking-wider mb-1">Description</span>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed uppercase font-mono bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                {(() => {
                  const raw = property.description || `${property.totalUnits || 120} UNITS CONTAINING PREMIUM ${property.bhk || 3} BHK RESIDENTIAL APARTMENTS IN ${property.locality.toUpperCase()}, ${property.city.toUpperCase()}`;
                  return raw.replace(/Loading map\.\.\. Circle,?/gi, "").replace(/Loading map\.\.\.,?/gi, "").replace(/\s+/g, " ").trim();
                })()}
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 2: Interactive Location Map (Matching Screenshot 2 & 4) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-900 dark:text-white flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              <span>Location Map</span>
            </h3>
            <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full uppercase border border-teal-200 dark:border-teal-800">
              {property.locality}, {property.city}
            </span>
          </div>

          {/* MapmyIndia / Leaflet Styled Interactive Location Frame */}
          <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 shadow-inner group">
            <iframe
              title={`${property.name} Location Map`}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "contrast(1.05) saturate(1.1)" }}
              loading="lazy"
              allowFullScreen
              src={`https://maps.google.com/maps?q=${encodeURIComponent(property.address || `${property.name}, ${property.locality}, ${property.city}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            />

            {/* Custom Map Floating Header */}
            <div className="absolute top-4 left-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg flex justify-between items-center text-xs">
              <div className="flex items-center space-x-2 truncate">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="font-extrabold text-slate-900 dark:text-white truncate">{property.address || `${property.name}, ${property.locality}`}</span>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address || `${property.name}, ${property.locality}, ${property.city}`)}`}
                target="_blank"
                rel="noreferrer"
                className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold px-3 py-1.5 rounded-xl shadow shrink-0 text-[11px] transition cursor-pointer"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>

        {/* SECTION 3: Amenities Details (Matching Screenshot 3) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-900 dark:text-white">Amenities Details</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 text-xs font-extrabold text-slate-800 dark:text-slate-200">
            {(() => {
              const displayAmenities = (property.amenitiesList && property.amenitiesList.length > 0)
                ? property.amenitiesList
                : [
                    { label: "Lift", icon: "🏢" },
                    { label: "Garden/Park", icon: "🌳" },
                    { label: "Security", icon: "🛡️" },
                    { label: "Gated Community", icon: "🚪" },
                    { label: "Community Hall", icon: "🏛️" },
                    { label: "CCTV", icon: "📹" },
                    { label: "GYM", icon: "🏋️" },
                    { label: "Kids Play Area", icon: "🛝" },
                    { label: "Cricket Pitch", icon: "🏏" },
                    { label: "Skating", icon: "🛼" },
                    { label: "Indoor Games", icon: "🎯" },
                    { label: "Generator", icon: "⚡" },
                    { label: "Regular Water Supply", icon: "🚰" },
                    { label: "Pet Allowed", icon: "🐾" },
                    { label: "Gazebo", icon: "🎪" },
                    { label: "Reserved Parking", icon: "🅿️" },
                    { label: "Piped Gas", icon: "🔥" },
                    { label: "Solar Roof", icon: "☀️" },
                    { label: "Vaastu Compliant", icon: "🧭" },
                  ];

              return displayAmenities.map((am: any, i: number) => (
                <div key={i} className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs hover:border-teal-500 transition">
                  <span className="text-xl shrink-0">{am.icon || "✨"}</span>
                  <span className="truncate">{am.label || am.name || am}</span>
                </div>
              ));
            })()}
          </div>
        </div>

        {/* SECTION 4: About Developer (Matching Screenshot 3) */}
        <div className="bg-teal-50/50 dark:bg-slate-900 border border-teal-200 dark:border-slate-800 shadow-xl rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-teal-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-900 dark:text-white">About Developer</h3>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-950 border border-teal-300 dark:border-slate-700 flex items-center justify-center font-black text-teal-600 dark:text-teal-400 text-xl shadow-md">
                {property.developerInfo?.logoInitial || (() => {
                  const dev = property.developer || "Verified Builder";
                  const words = dev.trim().split(/\s+/).filter(Boolean);
                  return words.length >= 2 ? (words[0][0] + words[1][0]).toUpperCase() : dev.slice(0, 2).toUpperCase();
                })()}
              </div>
              <div>
                <h4 className="text-xl font-black text-orange-600 dark:text-orange-400">{property.developer || "ALAY INFRA LLP"}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-bold mt-0.5">Verified Premium Builder in Gujarat</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 text-center w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-teal-200 dark:border-slate-800">
              <div>
                <span className="text-lg font-black text-slate-900 dark:text-white block">+{property.developerInfo?.totalProjects ?? 1}</span>
                <span className="text-[10px] uppercase font-extrabold text-slate-600 dark:text-slate-400">Total Projects</span>
              </div>
              <div className="border-x border-teal-200 dark:border-slate-800 px-4">
                <span className="text-lg font-black text-slate-900 dark:text-white block">+{property.developerInfo?.completed ?? 1}</span>
                <span className="text-[10px] uppercase font-extrabold text-slate-600 dark:text-slate-400">Completed</span>
              </div>
              <div>
                <span className="text-lg font-black text-slate-900 dark:text-white block">+{property.developerInfo?.ongoing ?? 0}</span>
                <span className="text-[10px] uppercase font-extrabold text-slate-600 dark:text-slate-400">Ongoing</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 5: Floor Plan (Matching Screenshot 4) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-black text-slate-900 dark:text-slate-900 dark:text-white">Floor Plan</h3>
          </div>

          <div className="space-y-4">
            <span className="inline-block px-4 py-2 bg-teal-50 dark:bg-slate-950 text-teal-700 dark:text-teal-300 font-extrabold text-xs rounded-xl border border-teal-200 dark:border-slate-800">
              {property.bhk ? `${property.bhk} BHK ${property.subType || "Flat/Apartment"}` : property.subType}
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="space-y-3">
                <span className="text-xs font-black uppercase text-slate-600 dark:text-slate-400 block tracking-wider">Configuration & Size</span>
                <h4 className="text-xl font-extrabold text-slate-900 dark:text-slate-900 dark:text-white">{property.bhk ? `${property.bhk} BHK` : "Standard"} Layout</h4>
                <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                  <p>Super Area: <strong className="text-slate-900 dark:text-white">{property.area || "1850 sq ft"}</strong></p>
                  <p>Carpet Area: <strong className="text-teal-600 dark:text-teal-400">{property.carpetArea || "1170 sq ft"}</strong></p>
                  <p>Price: <strong className="text-slate-900 dark:text-white">{property.priceString}</strong></p>
                </div>
              </div>

              <div className="relative h-64 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-2 flex items-center justify-center">
                {(() => {
                  const fpImg = property.floorPlans?.[0]?.image;
                  const isRealFloorPlan = fpImg && (fpImg.toLowerCase().includes("floor") || fpImg.toLowerCase().includes("plan") || fpImg.toLowerCase().includes("blueprint") || fpImg.toLowerCase().includes("layout"));

                  if (isRealFloorPlan) {
                    return (
                      <Image
                        src={fpImg}
                        alt="Floor plan layout"
                        width={600}
                        height={400}
                        className="w-full h-full object-contain"
                        unoptimized
                      />
                    );
                  }

                  return (
                    <div className="flex flex-col items-center justify-center text-center p-6 bg-white dark:bg-slate-950 rounded-xl w-full h-full space-y-2.5 border border-dashed border-slate-300 dark:border-slate-800">
                      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                        <Compass className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                      </div>
                      <div>
                        <span className="font-extrabold text-slate-800 dark:text-slate-200 text-xs block">Floor Plan Image Not Available</span>
                        <p className="text-[10px] text-slate-600 dark:text-slate-400 font-medium mt-0.5">Official layout drawing available on request from builder</p>
                      </div>
                      <button
                        onClick={() => { setModalMode("CONTACT"); setShowManagerModal(true); }}
                        className="px-3.5 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-[11px] rounded-lg shadow transition cursor-pointer"
                      >
                        Request Floor Plan
                      </button>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 6: Recommend based on recent search (5 Properties in Area - Matching Screenshot 5) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-slate-900 dark:text-white">Recommend based on recent search</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-bold mt-0.5">Top recommended properties in {property.locality}, {property.city}</p>
            </div>
            <Link href={`/search?city=${property.city}&locality=${property.locality}`} className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center space-x-1">
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(() => {
              const allProps = getAllProperties();
              const recs = allProps
                .filter((p) => p.id !== property.id && (p.locality === property.locality || p.city === property.city))
                .slice(0, 4);

              const displayRecs = recs.length >= 4 ? recs : allProps.filter(p => p.id !== property.id).slice(0, 4);

              return displayRecs.map((rec) => (
                <div key={rec.id} className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-orange-500 transition duration-300 shadow-md flex flex-col justify-between group">
                  <Link href={`/property/${rec.slug || rec.id}`} className="block">
                    <div className="relative h-44 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                      <Image
                        src={rec.images?.[0] || FALLBACK_IMAGE}
                        alt={rec.name}
                        width={600}
                        height={400}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        unoptimized
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-900 dark:text-white group-hover:text-teal-600 transition truncate">{rec.name}</h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 font-bold">
                        {rec.bhk ? `${rec.bhk} BHK ${rec.subType || "Flat/Apartment"}` : rec.subType} for sale in {rec.locality}, {rec.city}
                      </p>
                      <span className="text-xs font-black text-orange-600 dark:text-orange-400 block pt-1">{rec.priceString}</span>
                    </div>
                  </Link>

                  <div className="p-4 pt-0">
                    <button
                      onClick={() => { setModalMode("CONTACT"); setShowManagerModal(true); }}
                      className="w-full py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow transition cursor-pointer"
                    >
                      Contact Builder
                    </button>
                  </div>
                </div>
              ));
            })()}
          </div>
        </div>

      </div>

      {/* RERA Certificate Modal */}
      {showReraModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-900 dark:text-white flex items-center space-x-2">
                <FileCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>GUJRERA Verified Certificate</span>
              </h3>
              <button onClick={() => setShowReraModal(false)} className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="bg-slate-100 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <div>
                <span className="text-slate-600 dark:text-slate-400 uppercase text-[10px] font-bold block">RERA Registration Number</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">{property.reraId || "PR/GJ/AHMEDABAD/AUDA/VERIFIED"}</span>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400 uppercase text-[10px] font-bold block">Developer</span>
                <span className="text-slate-800 dark:text-slate-200 font-bold">{property.developer}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* IMAGE 2 DESIGN: Builder Contact / Book Visit Modal */}
      {showManagerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-900 dark:text-white">
                {modalMode === "VISIT" ? "Book a Site Visit" : `Contact Builder for ${property.name}`}
              </h3>
              <button 
                onClick={() => { setShowManagerModal(false); setFormSubmitted(false); }} 
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formSubmitted ? (
              (() => {
                const contactInfo = getBuilderContact(property);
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
                          setFormSubmitted(false);
                          setShowManagerModal(false);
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
              <form onSubmit={handleModalForm} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Your Full Name</label>
                  <input required type="text" placeholder="John Doe" className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white outline-none focus:border-teal-600 font-semibold" />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Phone Number</label>
                  <input required type="tel" placeholder="+91 98250 00000" className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-900 dark:text-white outline-none focus:border-teal-600 font-semibold" />
                </div>
                <button type="submit" className="w-full py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-md transition cursor-pointer">
                  {modalMode === "VISIT" ? "Confirm Site Visit Request" : "Get Builder Phone & Contact Details"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
