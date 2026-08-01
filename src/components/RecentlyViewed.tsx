"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { initialProperties } from "@/data/properties";
import { Clock, MapPin } from "lucide-react";

export default function RecentlyViewed() {
  const [recentList, setRecentList] = useState<typeof initialProperties>([]);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const ids: number[] = JSON.parse(localStorage.getItem("recently_viewed") || "[]");
        if (ids.length > 0) {
          const matches = ids.map(id => initialProperties.find(p => p.id === id)).filter(Boolean) as typeof initialProperties;
          setRecentList(matches.slice(0, 4));
        }
      } catch {
        // fallback
      }
    });
  }, []);

  if (recentList.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl p-6 sm:p-8 space-y-6 text-slate-900 dark:text-white transition-colors duration-250 font-sans">
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <Clock className="w-5 h-5 text-teal-600 dark:text-teal-400" />
        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-900 dark:text-white font-display uppercase tracking-wider">Recently Viewed Properties</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recentList.map(p => (
          <Link key={p.id} href={`/property/${(p as any).slug || p.id}`} className="block">
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-teal-500 rounded-2xl p-4 space-y-3 transition hover:scale-[1.02] shadow">
              <div 
                className="h-32 rounded-xl bg-cover bg-center" 
                style={{ backgroundImage: `url(${p.images?.[0] || "https://www.addressbox.com/uploads/large/fa4c8997-5e2c-4e43-862a-d58937ed7b63_large.jpg"})` }}
              />
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-900 dark:text-white truncate">{p.name}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] font-semibold flex items-center mt-0.5">
                  <MapPin className="w-3 h-3 text-teal-600 dark:text-teal-400 mr-1 shrink-0" />
                  <span>{p.locality}, {p.city}</span>
                </p>
                <span className="text-teal-600 dark:text-teal-400 text-xs font-black block mt-1">
                  {p.priceString || (p.price ? `₹ ${(p.price / 100000).toFixed(0)} Lac` : "Contact Builder")}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
