"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { getAllProperties } from "@/data/properties";

export default function TrendingProjectsSection() {
  const [trendingProjects, setTrendingProjects] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const all = getAllProperties();
    // Filter properties that have real scraped images
    const realProps = all.filter((p: any) => 
      p.images && 
      p.images.length > 0 && 
      p.images[0].includes("addressbox.com")
    );
    const displayList = realProps.length >= 4 ? realProps.slice(0, 6) : all.slice(0, 6);
    setTrendingProjects(displayList);
  }, []);

  if (trendingProjects.length === 0) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? trendingProjects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === trendingProjects.length - 1 ? 0 : prev + 1));
  };

  const currentProject = trendingProjects[currentIndex] || trendingProjects[0];
  const projectImg = currentProject.images?.[0] || "https://www.addressbox.com/uploads/large/b7e8e1d2-e5ea-4369-9244-a4e175532101_large.jpg";

  return (
    <section className="py-8 addressbox-container">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-heading">Trending Projects</h2>
        <div className="flex items-center space-x-1.5">
          <button
            onClick={handlePrev}
            className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition shadow-sm cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition shadow-sm cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Banner Card */}
      <div className="relative rounded-xl overflow-hidden group min-h-[340px] sm:min-h-[380px] flex items-end border border-slate-200 dark:border-slate-800 shadow-sm bg-slate-900">
        <Image
          src={projectImg}
          alt={currentProject.name || currentProject.title}
          fill
          priority
          className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

        <div className="relative z-10 p-6 sm:p-8 w-full max-w-3xl space-y-2.5">
          <div className="flex items-center space-x-2">
            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              {currentProject.developer || currentProject.builderName || "Verified Developer"}
            </span>
            <span className="bg-white/15 backdrop-blur text-white text-[11px] font-medium px-2 py-0.5 rounded flex items-center space-x-1">
              <MapPin className="w-3 h-3" />
              <span>{currentProject.locality}, {currentProject.city}</span>
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
            {currentProject.name || currentProject.title}
          </h3>

          <p className="text-amber-300 text-sm font-medium">
            {currentProject.subType || "Luxury Residential Project"} • {currentProject.possessionDate || "Ready to Move"}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <span className="bg-white text-slate-800 font-bold px-3 py-1.5 rounded text-xs shadow">
              {currentProject.bhk ? `${currentProject.bhk} BHK` : "Apartment"}
            </span>
            <span className="text-white text-base font-bold">
              {currentProject.priceString || `₹ ${currentProject.price || "1.00 Cr"}`}
            </span>
            <Link
              href={`/property/${currentProject.slug || currentProject.id}`}
              className="ml-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded text-xs transition shadow"
            >
              Explore Project →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
