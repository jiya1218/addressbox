"use client";

import React from "react";
import Link from "next/link";
import { initialProperties } from "@/data/properties";
import { Sparkles, Crown, MapPin, Compass, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LuxuryDeskPage() {
  const luxuryProperties = initialProperties.filter(p => p.price >= 30000000);

  return (
    <div className="bg-white min-h-screen py-12 text-slate-900 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-amber-50 text-amber-700 font-extrabold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full border border-amber-200 shadow-sm">
            <Crown className="w-4 h-4 text-amber-600" />
            <span>The Luxury Collection</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 font-display">
            Bespoke Residences & <span className="text-amber-600">Penthouses</span>
          </h1>

          <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-medium">
            Handpicked ultra-luxury residences, golf bungalows, and double-height sky mansions across Sindhu Bhavan Road, Science City, and Bodakdev.
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {luxuryProperties.map((prop) => (
            <div key={prop.id} className="bg-white border border-amber-200 rounded-3xl overflow-hidden shadow-md hover:shadow-xl hover:border-amber-400 transition duration-300 group flex flex-col justify-between">
              
              <div className="relative h-60 w-full">
                <img src={prop.images[0]} alt={prop.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-80" />
                
                <div className="absolute top-3 left-3">
                  <span className="gold-badge text-[10px] font-black px-3 py-1 rounded-full uppercase">
                    Ultra Luxury
                  </span>
                </div>

                <div className="absolute bottom-3 left-3">
                  <span className="text-xs text-amber-300 font-extrabold flex items-center space-x-1">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{prop.vastuScore}% Vastu Score</span>
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{prop.name}</h3>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center space-x-1 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-amber-600" />
                    <span>{prop.locality}, {prop.city}</span>
                  </p>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2">{prop.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block">Price</span>
                    <span className="text-xl font-black text-amber-600">{prop.priceString}</span>
                  </div>
                  <Link href={`/property/${prop.id}`}>
                    <Button variant="accent" size="sm" className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold">Explore Mansion</Button>
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
