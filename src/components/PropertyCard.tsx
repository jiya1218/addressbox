"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, ShieldCheck, Heart, Sparkles, MapPin, ArrowUpRight, Compass, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";

export interface PropertyCardProps {
  property: {
    id: number;
    name: string;
    developer: string;
    subType: string;
    bhk?: number;
    priceString: string;
    locality: string;
    city: string;
    area: string;
    images: string[];
    facing?: string;
    aiMatchScore?: number;
    rating?: number;
    totalReviews?: number;
    possessionDate?: string;
    developerInfo?: {
      logo?: string;
    };
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  const propSlug = (property as any).slug || property.id;

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500 hover:scale-[1.02] transition-all duration-300 group flex flex-col justify-between relative">
      
      {/* Media & Badges Overlay */}
      <Link href={`/property/${propSlug}`} className="relative h-52 w-full overflow-hidden bg-slate-100 block cursor-pointer">
        <img
          src={property.images?.[0] || "https://www.addressbox.com/uploads/large/b94d406d-2d14-4ae5-9bc0-1aa92f7b068f_large.jpg"}
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

        {/* Top Bar Overlay */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10 pointer-events-none">
          
          {/* Builder Logo or Verified Badge */}
          <div className="flex items-center space-x-1.5 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/40 shadow">
            {property.developerInfo?.logo ? (
              <img src={property.developerInfo.logo} alt={property.developer} className="h-3.5 w-auto object-contain" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            )}
            <span className="text-[10px] font-extrabold text-slate-800 uppercase tracking-tight">RERA Approved</span>
          </div>

          {/* Favorite Heart Button */}
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsLiked(!isLiked); }}
            className={`p-2 rounded-full backdrop-blur-md transition-all duration-300 shadow cursor-pointer pointer-events-auto ${
              isLiked ? "bg-red-500 text-white scale-110" : "bg-slate-900/40 text-white hover:bg-white hover:text-red-500"
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-current" : ""}`} />
          </button>

        </div>

        {/* AI Match % Badge */}
        {property.aiMatchScore && (
          <div className="absolute top-12 right-3 z-10">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-slate-900 dark:text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-lg flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>AI Match {property.aiMatchScore}%</span>
            </span>
          </div>
        )}

        {/* Property Title & Developer Overlay */}
        <div className="absolute bottom-3 left-3 right-3 z-10 text-slate-900 dark:text-white">
          <span className="text-[10px] text-amber-300 font-extrabold uppercase tracking-wider block">
            {property.developer}
          </span>
          <h3 className="text-base font-black tracking-tight leading-snug group-hover:text-blue-300 transition">
            {property.name}
          </h3>
        </div>

      </Link>

      {/* Property Specs & Highlights */}
      <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
        
        <Link href={`/property/${propSlug}`} className="space-y-2 block cursor-pointer">
          
          {/* Rating & Facing Bar */}
          <div className="flex items-center justify-between text-xs text-slate-600">
            <div className="flex items-center space-x-1 font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{property.rating || 4.8}</span>
              <span className="text-slate-600 dark:text-slate-400 font-normal">({property.totalReviews || 24})</span>
            </div>
            <span className="text-[10px] font-extrabold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md uppercase">
              {property.subType}
            </span>
          </div>

          {/* Location & Specs */}
          <div className="flex items-center space-x-1 text-xs text-slate-600 dark:text-slate-400 font-medium">
            <MapPin className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
            <span className="truncate">{property.locality}, {property.city}</span>
          </div>

          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
            <span className="font-extrabold text-slate-800">{property.area}</span>
            <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-md">
              {property.possessionDate || "Ready to Move"}
            </span>
          </div>

        </Link>

        {/* Price & Action Button */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 block">Starting From</span>
            <span className="text-base font-black text-blue-600 tracking-tight">{property.priceString}</span>
          </div>

          <Link href={`/property/${propSlug}`}>
            <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-xl flex items-center space-x-1">
              <span>View Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>

      </div>

    </div>
  );
}
