"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PopularLinksSection() {
  const popularLinksData = [
    {
      title: "Flats for Sale",
      links: [
        "Flats for Sale in South Bopal",
        "Flats for Sale in Science City",
        "Flats for Sale in Gota",
        "Flats for Sale in Prahladnagar",
        "Flats for Sale in GIFT City"
      ]
    },
    {
      title: "Property for Sale",
      links: [
        "Property for Sale in Ahmedabad",
        "Property for Sale in Gandhinagar",
        "Commercial Property for Sale",
        "Plot / Land for Sale in Sanand",
        "Villa for Sale in Rancharda"
      ]
    },
    {
      title: "Ready to Move Flats",
      links: [
        "Ready to Move Flats in Bopal",
        "Ready to Move Flats in Vastrapur",
        "Ready to Move Flats in Shela",
        "Ready to Move Flats in Sargasan",
        "Ready to Move Flats in Kudasan"
      ]
    },
    {
      title: "New Projects",
      links: [
        "New Projects in Ahmedabad",
        "New Projects in Gandhinagar",
        "Luxury Apartments in SBR",
        "Upcoming Projects near SG Highway",
        "Township Projects in Jagatpur"
      ]
    }
  ];

  const popularProjectLinks = [
    "Shivalik Skydeck Bopal", "Adani Water Lily Shantigram", "Godrej Garden City Jagatpur",
    "GIFT City Cyber Towers", "Pacific Estate Science City", "Savvy Swara Gota",
    "Bakeri City Vejalpur", "Shikhar Complex Navrangpura", "Applewoods Satellite",
    "Gala Haven Bopal", "Zydus Corporate Park SBR", "Sun Real Estate Prahladnagar"
  ];

  return (
    <section className="py-12 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
      <div className="addressbox-container space-y-10">
        
        {/* Popular Links 4 Columns */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
            Popular Links
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularLinksData.map((col, idx) => (
              <div key={idx} className="space-y-3">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
                  {col.title}
                </h3>
                <ul className="space-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {col.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link
                        href={`/search?query=${encodeURIComponent(link)}`}
                        className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                      >
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/search"
                  className="inline-flex items-center space-x-1 text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline pt-1"
                >
                  <span>View More</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Project Links */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-900">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
            Popular Project Links
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs font-medium text-slate-600 dark:text-slate-400">
            {popularProjectLinks.map((proj, pIdx) => (
              <Link
                key={pIdx}
                href={`/search?query=${encodeURIComponent(proj)}`}
                className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors truncate block bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 text-center"
              >
                {proj}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
