"use client";

import React, { useState } from "react";
import { Flame, ArrowRight, X } from "lucide-react";
import Link from "next/link";

export default function PriceDropAlertBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-teal-950 border-b border-teal-800 text-teal-100 py-1.5 px-4 text-xs font-semibold relative z-50">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
        
        <div className="flex items-center space-x-2.5 overflow-hidden">
          <span className="bg-teal-500/20 border border-teal-400/40 text-teal-300 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center space-x-1 shrink-0">
            <Flame className="w-3 h-3 text-teal-400 fill-teal-400" />
            <span>Price Drop Alert</span>
          </span>
          <span className="truncate text-teal-100">
            Shivalik Edge 4 BHK price reduced by <strong className="text-white font-extrabold underline decoration-teal-400 decoration-2">₹ 4.0 Lakhs</strong> in Bopal!
          </span>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <Link
            href="/property/1"
            className="inline-flex items-center space-x-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded-lg text-[11px] font-black transition-colors shadow-sm"
          >
            <span>View Deal</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
          
          <button
            onClick={() => setIsVisible(false)}
            className="text-slate-600 dark:text-slate-400 hover:text-white p-0.5 rounded transition-colors"
            title="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
