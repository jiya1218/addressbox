"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star, MapPin, Building } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopRatedProject {
  id: string | number;
  name: string;
  developer: string;
  config: string;
  location: string;
  price: string;
  rating: number;
  image: string;
}

const topRatedProjects: TopRatedProject[] = [
  {
    id: 1,
    name: "Shivalik Skydeck 2",
    developer: "Shivalik Group",
    config: "4 BHK Flat / Apartment",
    location: "Bopal, Ahmedabad",
    price: "₹ 1.85 Cr - 2.65 Cr",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
  },
  {
    id: 2,
    name: "Godrej Garden City Enclave",
    developer: "Godrej Properties",
    config: "3 BHK & 4 BHK Luxury Flats",
    location: "Jagatpur, Ahmedabad",
    price: "₹ 88.5 Lac - 1.62 Cr",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
  },
  {
    id: 3,
    name: "Adani Water Lily",
    developer: "Adani Realty",
    config: "4 BHK Penthouse & Duplex",
    location: "Shantigram, Ahmedabad",
    price: "₹ 2.40 Cr - 3.80 Cr",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
  },
  {
    id: 4,
    name: "GIFT City Tech Tower",
    developer: "GIFT Infra Ltd",
    config: "3 BHK High-rise Smart Homes",
    location: "GIFT City, Gandhinagar",
    price: "₹ 1.15 Cr - 1.95 Cr",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"
  }
];

export default function TopRatedProjectsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? topRatedProjects.length - 2 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= topRatedProjects.length - 2 ? 0 : prev + 1));
  };

  const visibleProjects = topRatedProjects.slice(startIndex, startIndex + 2);

  return (
    <section className="py-12 bg-slate-100/70 dark:bg-[#0b0f19] border-y border-slate-200 dark:border-slate-800/80">
      <div className="addressbox-container">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest mb-1 font-display">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>Highest Customer Ratings</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight font-display">
              Top Rated Projects
            </h2>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrev}
              className="rounded-full w-10 h-10 border-slate-200 dark:border-slate-800 hover:bg-amber-500 hover:text-slate-950 dark:hover:bg-amber-500 dark:hover:text-slate-950 transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNext}
              className="rounded-full w-10 h-10 border-slate-200 dark:border-slate-800 hover:bg-amber-500 hover:text-slate-950 dark:hover:bg-amber-500 dark:hover:text-slate-950 transition"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* 50/50 Split Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-md hover:shadow-2xl hover:border-amber-500/40 transition-all duration-300 overflow-hidden flex flex-col sm:flex-row min-h-[220px] group"
            >
              {/* Left 50%: Info */}
              <div className="sm:w-1/2 p-6 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 font-display shadow">
                      <Star className="w-3 h-3 fill-slate-950 text-slate-950" />
                      {project.rating} Rating
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1">
                      <Building className="w-3 h-3 text-slate-400" />
                      By {project.developer}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 dark:text-white line-clamp-1 font-display group-hover:text-amber-500 transition-colors">
                    {project.name}
                  </h3>

                  <p className="text-xs font-bold text-amber-600 dark:text-amber-400">
                    {project.config}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-medium">
                    <MapPin className="w-3 h-3 text-amber-500" />
                    {project.location}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block font-display">Starting From</span>
                    <span className="text-base font-black text-amber-600 dark:text-amber-400 font-display">
                      {project.price}
                    </span>
                  </div>
                  <Link
                    href={`/search?query=${encodeURIComponent(project.name)}`}
                    className="bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 hover:bg-amber-600 dark:hover:bg-amber-400 text-xs font-black px-3.5 py-2 rounded-xl transition font-display"
                  >
                    View Details
                  </Link>
                </div>
              </div>

              {/* Right 50%: Image */}
              <div className="sm:w-1/2 relative min-h-[180px] sm:min-h-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
