"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TopDeveloper {
  id: string | number;
  name: string;
  since: number;
  projectsCount: number;
  logo: string;
}

const topDevelopers: TopDeveloper[] = [
  { id: 1, name: "Sun Buildcon", since: 1980, projectsCount: 20, logo: "/assets/images/partners/sun_communities.png" },
  { id: 2, name: "Shilp Group", since: 1995, projectsCount: 28, logo: "/assets/images/partners/shilp_group.png" },
  { id: 3, name: "Dobariya & Co.", since: 1993, projectsCount: 22, logo: "/assets/images/partners/dobariya.png" },
  { id: 4, name: "Samatva Group", since: 1992, projectsCount: 10, logo: "/assets/images/partners/samatva_group.png" },
  { id: 5, name: "Kavisha Group", since: 1999, projectsCount: 14, logo: "/assets/images/partners/kavisha_group.png" },
  { id: 6, name: "Adani Realty", since: 2010, projectsCount: 35, logo: "/assets/images/partners/adani_reality.png" },
  { id: 7, name: "Godrej Properties", since: 1990, projectsCount: 68, logo: "/assets/images/partners/godrej.png" },
  { id: 8, name: "Arvind SmartSpaces", since: 2008, projectsCount: 18, logo: "/assets/images/partners/arvind_smartspace.png" },
];

export default function TopDevelopersSection() {
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? topDevelopers.length - 5 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= topDevelopers.length - 5 ? 0 : prev + 1));
  };

  const visibleDevelopers = topDevelopers.slice(startIndex, startIndex + 5);

  return (
    <section className="py-8 section-alt border-y border-slate-100 dark:border-slate-800">
      <div className="addressbox-container">
        <div className="flex items-center justify-between mb-5">
          <h2 className="section-heading">Projects by Top Developers</h2>
          <div className="flex items-center space-x-1.5">
            <button onClick={handlePrev} className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition shadow-sm">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={handleNext} className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition shadow-sm">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {visibleDevelopers.map((dev) => (
            <Link key={dev.id} href="/builders" className="ab-card group flex flex-col">
              {/* Logo Area */}
              <div className="h-24 w-full bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 p-3 flex items-center justify-center">
                <img
                  src={dev.logo}
                  alt={dev.name}
                  className="max-h-14 max-w-[80%] object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              {/* Info */}
              <div className="p-3 text-center space-y-2">
                <h3 className="font-bold text-xs text-slate-800 dark:text-white truncate group-hover:text-blue-600 transition-colors">
                  {dev.name}
                </h3>
                <div className="grid grid-cols-2 gap-1 pt-1.5 border-t border-slate-100 dark:border-slate-800 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Since</span>
                    <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{dev.since}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Projects</span>
                    <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{dev.projectsCount}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
