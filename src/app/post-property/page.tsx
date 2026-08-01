"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { 
  Building2, MapPin, DollarSign, Calendar, Layers, ShieldCheck, 
  ChevronRight, ChevronLeft, CheckCircle2, Info, PlusCircle, Trash2,
  Lock, Phone, Mail, FileText, Loader2, Sparkles, ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateAiDescription, generateAiTitle, estimatePrice } from "@/lib/ai";
import { uploadPropertyImage } from "@/lib/supabase";

function PostPropertyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams ? searchParams.get("editId") : null;

  const { data: session, status } = useSession();
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    // Step 1: Intent & Type
    purpose: "BUY", // BUY | RENT
    type: "RESIDENTIAL", // RESIDENTIAL | COMMERCIAL | PLOT
    subType: "Flat/Apartment",
    postedBy: "Agent", // Builder | Owner | Agent | Admin
    developer: "Developer Listed",

    // Step 2: Basic Specs
    name: "",
    bhk: "3",
    area: "",
    carpetArea: "",
    facing: "East",

    // Step 3: Location
    city: "Ahmedabad",
    locality: "",
    address: "",

    // Step 4: Cost & Fees
    price: "",
    maintenance: "2500",
    securityDeposit: "0",

    // Step 5: Construction & RERA & Brochure
    possessionDate: "Ready to Move",
    ageOfConstruction: "0-1 Years",
    floorDetails: "Upper Floor (12 Floors Building)",
    reraId: "PR/GJ/AHMEDABAD/AUDA/RAA07880/070121",
    brochurePdfUrl: "",

    // Step 6: Interiors
    furnished: "Semi-Furnished",
    bathrooms: "2",
    balconies: "1",

    // Step 7: Amenities
    amenities: [] as string[],

    // Step 8: Contact Details
    contactPerson: "",
    contactPhone: "",
    contactWhatsapp: "",
    contactEmail: "",

    // Step 9: Media & Description
    image: "https://www.addressbox.com/uploads/large/56cd1760-b1b8-47d2-8bc1-448da07dfa41_large.jpg",
    floorPlanImage: "",
    description: "",
  });

  // Pre-fill form if editing existing property
  useEffect(() => {
    if (session?.user) {
      const role = (session.user as any)?.role || "AGENT";
      setFormData(prev => ({
        ...prev,
        postedBy: role === "BUILDER" ? "Builder" : role === "AGENT" ? "Agent" : "Owner",
        contactPerson: prev.contactPerson || session.user?.name || "",
        contactEmail: prev.contactEmail || session.user?.email || "",
        contactPhone: prev.contactPhone || "+91 98250 79334",
        contactWhatsapp: prev.contactWhatsapp || "+91 98250 79334"
      }));
    }

    if (editId) {
      const stored = localStorage.getItem("posted_properties");
      if (stored) {
        try {
          const props = JSON.parse(stored);
          const found = props.find((p: any) => String(p.id) === String(editId));
          if (found) {
            setFormData({
              purpose: found.purpose || "BUY",
              type: found.type || "RESIDENTIAL",
              subType: found.subType || found.category || "Flat/Apartment",
              postedBy: found.postedBy || "Agent",
              developer: found.developer || "Developer Listed",
              name: found.name || "",
              bhk: found.bhk ? String(found.bhk) : "3",
              area: (found.area || "1500").replace(/\D/g, ""),
              carpetArea: (found.carpetArea || "1200").replace(/\D/g, ""),
              facing: found.facing || "East",
              city: found.city || "Ahmedabad",
              locality: found.locality || "",
              address: found.address || "",
              price: found.price ? String(found.price) : "",
              maintenance: found.maintenance ? String(found.maintenance) : "2500",
              securityDeposit: found.securityDeposit ? String(found.securityDeposit) : "0",
              possessionDate: found.possessionDate || "Ready to Move",
              ageOfConstruction: found.ageOfConstruction || "0-1 Years",
              floorDetails: found.floorDetails || "Upper Floor (12 Floors Building)",
              reraId: found.reraId || "",
              brochurePdfUrl: found.brochurePdfUrl || "",
              furnished: found.furnished || "Semi-Furnished",
              bathrooms: found.bathrooms ? String(found.bathrooms) : "2",
              balconies: found.balconies ? String(found.balconies) : "1",
              amenities: found.amenities || [],
              contactPerson: found.contactPerson || session?.user?.name || "",
              contactPhone: found.contactPhone || "",
              contactWhatsapp: found.contactWhatsapp || "",
              contactEmail: found.contactEmail || session?.user?.email || "",
              image: found.images?.[0] || "https://www.addressbox.com/uploads/large/56cd1760-b1b8-47d2-8bc1-448da07dfa41_large.jpg",
              floorPlanImage: found.floorPlanImage || "",
              description: found.description || "",
            });
          }
        } catch (e) {
          console.error("Error loading property for edit:", e);
        }
      }
    }
  }, [editId, session]);

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const publicUrl = await uploadPropertyImage(file);
      setFormData(prev => ({ ...prev, image: publicUrl }));
    } catch (err) {
      console.error("Image upload failed:", err);
    } finally {
      setUploadingImage(false);
    }
  };

  const stepsList = [
    "Listing Intent",
    "Basic Specs",
    "Location",
    "Price & Cost",
    "Possession & RERA",
    "Interiors",
    "Amenities",
    "Contact Details",
    "Media & Description",
    "Verify & Submit"
  ];

  const handleAmenityChange = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const nextStep = () => {
    if (step === 2 && !formData.name) {
      alert("Please enter a property listing title.");
      return;
    }
    if (step === 3 && (!formData.locality || !formData.address)) {
      alert("Please fill in locality and full address details.");
      return;
    }
    if (step === 4 && !formData.price) {
      alert("Please specify property price/valuation.");
      return;
    }
    if (step === 8 && (!formData.contactPerson || !formData.contactPhone)) {
      alert("Please specify contact person name and phone number.");
      return;
    }
    setStep(prev => Math.min(prev + 1, 10));
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const priceNum = Number(formData.price);
    let priceString = "";
    if (formData.purpose === "RENT") {
      priceString = `₹ ${priceNum.toLocaleString()} / Month`;
    } else {
      if (priceNum >= 10000000) {
        priceString = `₹ ${(priceNum / 10000000).toFixed(2)} Cr`;
      } else if (priceNum >= 100000) {
        priceString = `₹ ${(priceNum / 100000).toFixed(0)} Lac`;
      } else {
        priceString = `₹ ${priceNum.toLocaleString()}`;
      }
    }

    const propertyId = editId ? Number(editId) : Date.now();

    const newProperty = {
      id: propertyId,
      name: formData.name,
      developer: formData.developer || "Developer Listed",
      type: formData.type,
      subType: formData.subType,
      category: formData.subType,
      bhk: formData.type === "RESIDENTIAL" ? Number(formData.bhk) : null,
      price: priceNum,
      priceUnit: formData.purpose === "RENT" ? "Month" : (priceNum >= 10000000 ? "Cr" : "Lac"),
      priceString,
      locality: formData.locality,
      city: formData.city,
      area: `${formData.area || 1500} sq ft`,
      carpetArea: `${formData.carpetArea || Math.round((Number(formData.area) || 1500) * 0.78)} sq ft`,
      launchDate: "Immediate",
      possessionDate: formData.possessionDate,
      totalUnits: 1,
      totalBlocks: 1,
      reraId: formData.reraId,
      ageOfConstruction: formData.ageOfConstruction,
      floorDetails: formData.floorDetails,
      description: formData.description || `Premium property situated at ${formData.locality}, offering modern architecture setups.`,
      address: formData.address,
      mapCoords: { lat: 23.0303, lng: 72.5659 },
      vastuScore: 94,
      amenities: formData.amenities,
      brochurePdfUrl: formData.brochurePdfUrl,
      floorPlanImage: formData.floorPlanImage,
      contactPerson: formData.contactPerson,
      contactPhone: formData.contactPhone,
      contactWhatsapp: formData.contactWhatsapp || formData.contactPhone,
      contactEmail: formData.contactEmail,
      builderContactNumber: formData.contactPhone,
      builderContactPerson: formData.contactPerson,
      postedByEmail: session?.user?.email,
      developerInfo: {
        name: formData.developer || "Developer Listed",
        totalProjects: 1,
        completed: 1,
        ongoing: 0,
        tagline: "Direct Verified Listing",
        logo: ""
      },
      floorPlans: formData.floorPlanImage ? [{ title: "Master Floor Plan", image: formData.floorPlanImage }] : [],
      images: [formData.image],
      isTrending: true,
      isHighlighted: true,
      isNewLaunch: true,
      postedBy: formData.postedBy,
      targetGroup: "Family",
      furnished: formData.furnished,
      purpose: formData.purpose
    };

    const currentStored = typeof window !== "undefined" ? localStorage.getItem("posted_properties") : null;
    let currentProps = currentStored ? JSON.parse(currentStored) : [];

    if (editId) {
      currentProps = currentProps.map((p: any) => String(p.id) === String(editId) ? newProperty : p);
    } else {
      currentProps.unshift(newProperty);
    }

    if (typeof window !== "undefined") {
      localStorage.setItem("posted_properties", JSON.stringify(currentProps));
    }

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      const userRole = (session?.user as any)?.role || "AGENT";
      const dest = userRole === "AGENT" ? "/crm" : "/dashboard";
      router.push(dest);
    }, 1800);
  };

  // GATEKEEPING: Check authentication
  if (status === "loading") {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 flex items-center justify-center text-slate-900 dark:text-white font-sans">
        <div className="text-center space-y-4">
          <Loader2 className="w-10 h-10 text-teal-600 dark:text-teal-400 animate-spin mx-auto" />
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold">Verifying account authentication...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center text-slate-900 dark:text-white font-sans">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-12 max-w-md w-full shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-teal-100 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-600 dark:text-teal-400 rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display">Login Required to Post Property</h2>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
              Property listings on EstateNest can be created by verified Builders, Owners, Agents, and Admins. Please sign in to your account to continue.
            </p>
          </div>
          <Link href="/login?callbackUrl=/post-property" className="block pt-2">
            <Button variant="accent" className="w-full justify-center py-3 text-xs uppercase font-extrabold tracking-wider shadow-lg">
              Sign In to Post Property
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // STRICT ACCESS CONTROL: ONLY BUYERS ARE RESTRICTED
  const userRole = (session.user as any)?.role || "BUYER";
  if (userRole === "BUYER") {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center text-slate-900 dark:text-white font-sans">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-12 max-w-md w-full shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-rose-100 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 rounded-2xl flex items-center justify-center mx-auto shadow-md">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white font-display">Property Posting Restricted</h2>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
              Buyer accounts cannot post properties. On EstateNest, property listings are created and published by <span className="font-extrabold text-slate-900 dark:text-white">Builders, Owners, Agents, and Admins</span>.
            </p>
          </div>
          <div className="space-y-3 pt-2">
            <Link href="/login?role=BUILDER&callbackUrl=/post-property" className="block">
              <Button variant="accent" className="w-full justify-center py-3 text-xs uppercase font-extrabold tracking-wider shadow-lg">
                Login as Builder / Agent / Owner
              </Button>
            </Link>
            <Link href="/dashboard" className="block">
              <Button variant="outline" className="w-full justify-center py-2.5 text-xs font-bold border-slate-300 dark:border-slate-800">
                Return to Buyer Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const amenitiesList = [
    "Swimming Pool", "Lift", "Gymnasium", "Garden/Park", 
    "Security Guard", "CCTV Cameras", "Water Supply", "Vaastu Compliant", "Reserved Parking", "EV Charging Point"
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 text-slate-900 dark:text-white relative font-sans transition-colors duration-250">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header Title */}
        <div className="text-center">
          <span className="text-teal-600 dark:text-teal-400 font-bold text-xs uppercase tracking-widest">
            {editId ? "Edit Property Listing" : "Property Listing Portal"}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-2 font-display">
            {editId ? "Update Property Details" : "List Your Property / Mandate"}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-2 max-w-md mx-auto leading-relaxed">
            Publish verified residential apartments, commercial spaces, or land in Ahmedabad & Gandhinagar with zero agency brokerage.
          </p>
        </div>

        {/* 10-Step progress dashboard */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl">
          <div className="flex justify-between items-center text-xs font-bold text-slate-600 dark:text-slate-400 mb-4">
            <span>Step {step} of 10</span>
            <span className="text-teal-600 dark:text-teal-400 font-black">{stepsList[step - 1]}</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 flex">
            {stepsList.map((_, idx) => (
              <div 
                key={idx}
                className={`flex-1 h-full border-r border-slate-200 dark:border-slate-900 last:border-r-0 transition-colors duration-300 ${
                  idx + 1 <= step ? "bg-teal-600" : "bg-transparent"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Wizard Form Base Panel */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          
          {success && (
            <div className="absolute inset-0 bg-slate-950/95 z-20 flex flex-col items-center justify-center p-6 text-center text-white">
              <div className="w-16 h-16 bg-teal-500/20 text-teal-400 rounded-full flex items-center justify-center mb-4 shadow">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>
              <h3 className="font-extrabold text-2xl text-white font-display mb-2">
                {editId ? "Property Updated Successfully!" : "Property Listed Successfully!"}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm max-w-sm leading-relaxed">
                Your listing details and brochure links have been updated and are live on EstateNest. Redirecting...
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* STEP 1: Listing Intent & Category */}
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">1. Listing Intent</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Purpose</label>
                    <select
                      value={formData.purpose}
                      onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="BUY">For Sale (Buy)</option>
                      <option value="RENT">For Rent</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Listing Created By</label>
                    <select
                      value={formData.postedBy}
                      onChange={(e) => setFormData({ ...formData, postedBy: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="Agent">Agent / Broker Mandate</option>
                      <option value="Builder">Builder / Developer</option>
                      <option value="Owner">Individual Property Owner</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Property Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value, subType: e.target.value === "RESIDENTIAL" ? "Flat/Apartment" : "Office Space" })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="RESIDENTIAL">Residential</option>
                      <option value="COMMERCIAL">Commercial</option>
                      <option value="PLOT">Plot / Land</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Subcategory</label>
                    <select
                      value={formData.subType}
                      onChange={(e) => setFormData({ ...formData, subType: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      {formData.type === "RESIDENTIAL" && (
                        <>
                          <option value="Flat/Apartment">Flat / Apartment</option>
                          <option value="Bungalow/Villa">Bungalow / Villa</option>
                          <option value="PG/Co-living">PG / Co-living</option>
                        </>
                      )}
                      {formData.type === "COMMERCIAL" && (
                        <>
                          <option value="Office Space">Office Space</option>
                          <option value="Shop">Shop / Showroom</option>
                          <option value="Warehouse">Warehouse Space</option>
                        </>
                      )}
                      {formData.type === "PLOT" && (
                        <>
                          <option value="Plot">Residential Plot</option>
                          <option value="Land">Industrial Land</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Basic Property Information */}
            {step === 2 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">2. Basic Specifications</h3>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Listing Title</label>
                    <button
                      type="button"
                      onClick={() => {
                        const title = generateAiTitle(formData.bhk, formData.subType, formData.developer || "Adani Realty", formData.locality || "Bopal");
                        setFormData(prev => ({ ...prev, name: title }));
                      }}
                      className="text-[10px] text-teal-600 dark:text-teal-400 hover:underline font-bold cursor-pointer"
                    >
                      ⚡ Auto-Generate Title
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                    placeholder="e.g. Shaligram 3 BHK Premium Apartment"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Builtup Area (Sq.Ft)</label>
                    <input
                      type="number"
                      required
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="e.g. 1650"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Carpet Area (Sq.Ft)</label>
                    <input
                      type="number"
                      value={formData.carpetArea}
                      onChange={(e) => setFormData({ ...formData, carpetArea: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="e.g. 1280"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Configuration (BHK)</label>
                    <select
                      value={formData.bhk}
                      onChange={(e) => setFormData({ ...formData, bhk: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="1">1 BHK</option>
                      <option value="2">2 BHK</option>
                      <option value="3">3 BHK</option>
                      <option value="4">4 BHK</option>
                      <option value="5">5+ BHK</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Facing / Direction</label>
                    <select
                      value={formData.facing}
                      onChange={(e) => setFormData({ ...formData, facing: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="East">East</option>
                      <option value="West">West</option>
                      <option value="North">North</option>
                      <option value="South">South</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Location Details */}
            {step === 3 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">3. Location details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">City</label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="Ahmedabad">Ahmedabad</option>
                      <option value="Gandhinagar">Gandhinagar</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Locality / Area</label>
                    <input
                      type="text"
                      required
                      value={formData.locality}
                      onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="e.g. Bopal, Sargasan, GIFT City"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Full Street Address</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                    placeholder="Enter building number, society, landmark name"
                  />
                </div>
              </div>
            )}

            {/* STEP 4: Pricing & Fees */}
            {step === 4 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">4. Cost & Valuation</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                        {formData.purpose === "RENT" ? "Monthly Rent (INR)" : "Property Price (INR)"}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const est = estimatePrice(formData.locality || "Bopal", Number(formData.area) || 1200, Number(formData.bhk) || 3, formData.amenities.length || 3);
                          const finalEst = formData.purpose === "RENT" ? Math.round(est.average / 250) : est.average;
                          setFormData(prev => ({ ...prev, price: String(finalEst) }));
                          alert(`AI Pricing Estimate for ${formData.locality || "Bopal"}:\nRecommended Valuation: ₹ ${finalEst.toLocaleString()}`);
                        }}
                        className="text-[10px] text-teal-600 dark:text-teal-400 font-bold cursor-pointer hover:underline"
                      >
                        ⚡ AI Valuation
                      </button>
                    </div>
                    <input
                      type="number"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder={formData.purpose === "RENT" ? "e.g. 25000" : "e.g. 8500000"}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Maintenance / mo</label>
                    <input
                      type="number"
                      value={formData.maintenance}
                      onChange={(e) => setFormData({ ...formData, maintenance: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="e.g. 2000"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Security Deposit (INR)</label>
                    <input
                      type="number"
                      value={formData.securityDeposit}
                      onChange={(e) => setFormData({ ...formData, securityDeposit: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="e.g. 50000"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: Possession, RERA & Brochure */}
            {step === 5 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">5. Construction, RERA & PDF Brochure</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Possession Status</label>
                    <select
                      value={formData.possessionDate}
                      onChange={(e) => setFormData({ ...formData, possessionDate: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="Ready to Move">Ready to Move</option>
                      <option value="Dec 2026">Dec 2026</option>
                      <option value="Mid 2027">Mid 2027</option>
                      <option value="Late 2028">Late 2028</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Age of Construction</label>
                    <select
                      value={formData.ageOfConstruction}
                      onChange={(e) => setFormData({ ...formData, ageOfConstruction: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="0-1 Years">0-1 Years</option>
                      <option value="2-5 Years">2-5 Years</option>
                      <option value="5-10 Years">5-10 Years</option>
                      <option value="Under Construction">Under Construction</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">RERA Registration ID</label>
                    <input
                      type="text"
                      value={formData.reraId}
                      onChange={(e) => setFormData({ ...formData, reraId: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="e.g. PR/GJ/AHMEDABAD/..."
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider flex items-center space-x-1.5">
                    <FileText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Official PDF Brochure Link (Optional)</span>
                  </label>
                  <input
                    type="url"
                    value={formData.brochurePdfUrl}
                    onChange={(e) => setFormData({ ...formData, brochurePdfUrl: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                    placeholder="https://www.addressbox.com/uploads/brochure.pdf"
                  />
                </div>
              </div>
            )}

            {/* STEP 6: Interior Specifications */}
            {step === 6 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">6. Interiors & Floor Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Furnishing</label>
                    <select
                      value={formData.furnished}
                      onChange={(e) => setFormData({ ...formData, furnished: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="Unfurnished">Unfurnished</option>
                      <option value="Semi-Furnished">Semi-Furnished</option>
                      <option value="Furnished">Fully Furnished</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Bathrooms Count</label>
                    <select
                      value={formData.bathrooms}
                      onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="1">1 Bathroom</option>
                      <option value="2">2 Bathrooms</option>
                      <option value="3">3 Bathrooms</option>
                      <option value="4+">4+ Bathrooms</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Balconies Count</label>
                    <select
                      value={formData.balconies}
                      onChange={(e) => setFormData({ ...formData, balconies: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold"
                    >
                      <option value="0">No Balcony</option>
                      <option value="1">1 Balcony</option>
                      <option value="2">2 Balconies</option>
                      <option value="3+">3+ Balconies</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Floor Details</label>
                  <input
                    type="text"
                    value={formData.floorDetails}
                    onChange={(e) => setFormData({ ...formData, floorDetails: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                    placeholder="e.g. 7th Floor of 14 Floors Tower"
                  />
                </div>
              </div>
            )}

            {/* STEP 7: Amenities Checklist */}
            {step === 7 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">7. Amenities & Facilities</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm font-semibold">
                  {amenitiesList.map((amenity) => (
                    <label key={amenity} className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-xl cursor-pointer hover:border-teal-500 transition">
                      <input
                        type="checkbox"
                        checked={formData.amenities.includes(amenity)}
                        onChange={() => handleAmenityChange(amenity)}
                        className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-teal-600 bg-slate-50 dark:bg-slate-950 accent-teal-600"
                      />
                      <span>{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 8: Contact Details */}
            {step === 8 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">8. Contact Details (Shown to Buyers)</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Contact Person Name</label>
                    <input
                      type="text"
                      required
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="e.g. Kishan Vekariya"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Direct Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.contactPhone}
                      onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="+91 98250 79334"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">WhatsApp Number</label>
                    <input
                      type="tel"
                      value={formData.contactWhatsapp}
                      onChange={(e) => setFormData({ ...formData, contactWhatsapp: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="+91 98250 79334"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="contact@estatenest.in"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 9: Media & Description */}
            {step === 9 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">9. Media & Description</h3>
                
                <div className="space-y-3">
                  <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    Upload Main Building Image
                  </label>
                  <div className="flex items-center space-x-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      className="text-xs text-slate-600 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-teal-600 file:text-white hover:file:bg-teal-700 cursor-pointer"
                    />
                    {uploadingImage && <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 animate-pulse">Uploading...</span>}
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                      Or Image URL Link
                    </label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                      placeholder="Enter main image URL"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                    Floor Plan Image URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.floorPlanImage}
                    onChange={(e) => setFormData({ ...formData, floorPlanImage: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400"
                    placeholder="https://www.addressbox.com/uploads/floorplan.jpg"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="block text-slate-600 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                      Property Overview & Description
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const desc = generateAiDescription(formData.bhk, formData.area || "1200", formData.subType, formData.locality || "Bopal");
                        setFormData(prev => ({ ...prev, description: desc }));
                      }}
                      className="text-[10px] text-teal-600 dark:text-teal-400 font-bold hover:underline cursor-pointer"
                    >
                      ⚡ Auto-Generate Description
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400 resize-none font-sans"
                    placeholder="Enter detailed description of property features, cross ventilation, light, and neighborhood..."
                  />
                </div>

              </div>
            )}

            {/* STEP 10: Review & Submit */}
            {step === 10 && (
              <div className="space-y-6">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">10. Verify & Submit Listing</h3>
                
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl space-y-4 text-xs sm:text-sm font-semibold">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-bold tracking-wider">Listing Title</span>
                      <span className="text-slate-900 dark:text-white font-extrabold">{formData.name}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-bold tracking-wider">Price / Rent</span>
                      <span className="text-teal-600 dark:text-teal-400 font-black">₹ {Number(formData.price).toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-bold tracking-wider">Locality</span>
                      <span className="text-slate-900 dark:text-white font-bold">{formData.locality}, {formData.city}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-bold tracking-wider">Contact Person</span>
                      <span className="text-slate-900 dark:text-white font-bold">{formData.contactPerson} ({formData.contactPhone})</span>
                    </div>
                  </div>
                </div>

                <div className="bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 p-4 rounded-xl flex items-start space-x-2.5 text-xs font-semibold text-teal-800 dark:text-teal-300 leading-relaxed">
                  <Info className="w-4.5 h-4.5 flex-shrink-0 mt-0.5" />
                  <span>By submitting this listing, you confirm that all details are accurate and that interested buyers can contact you directly under zero agency brokerage terms.</span>
                </div>
              </div>
            )}

            {/* Step actions controllers footer */}
            <div className="flex justify-between items-center pt-6 border-t border-slate-200 dark:border-slate-800 mt-8 gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={step === 1}
                className="flex items-center space-x-2 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>

              {step === 10 ? (
                <Button
                  type="submit"
                  variant="accent"
                  className="flex items-center space-x-2 hover:scale-[1.03]"
                >
                  <span>{editId ? "Update Listing" : "Submit Listing"}</span>
                  <CheckCircle2 className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="primary"
                  onClick={nextStep}
                  className="flex items-center space-x-2 hover:scale-[1.03]"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>

          </form>

        </div>
      </div>
    </div>
  );
}

export default function PostPropertyPage() {
  return (
    <Suspense fallback={
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 flex items-center justify-center text-slate-900 dark:text-white">
        <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
      </div>
    }>
      <PostPropertyForm />
    </Suspense>
  );
}
