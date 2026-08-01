"use client";

import React, { useState } from "react";
import { TESTIMONIALS_DATA } from "@/data/cities_and_news";
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, Shield } from "lucide-react";

export default function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  const nextTestimonial = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  return (
    <section className="py-20 bg-white dark:bg-slate-900 text-white border-b border-slate-200 dark:border-slate-800 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-blue-400 font-extrabold text-xs uppercase tracking-widest bg-blue-500/20 border border-blue-500/30 px-3.5 py-1 rounded-full">
            Real Stories From Real Buyers
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display">
            Trusted by 25,000+ Happy Families
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
            See how home buyers and commercial investors across Gujarat found their ideal space with EstateNest.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl relative space-y-8">
          
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
              <span className="ml-2 text-xs font-black text-slate-900 dark:text-white">5.0 Star Verified Review</span>
            </div>

            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-black px-3 py-1 rounded-full uppercase">
              {TESTIMONIALS_DATA[activeIdx].savedAmount}
            </span>
          </div>

          <p className="text-base sm:text-xl font-medium text-slate-200 leading-relaxed italic">
            "{TESTIMONIALS_DATA[activeIdx].quote}"
          </p>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            
            <div className="flex items-center space-x-4">
              <img
                src={TESTIMONIALS_DATA[activeIdx].avatar}
                alt={TESTIMONIALS_DATA[activeIdx].name}
                className="w-14 h-14 rounded-full object-cover border-2 border-blue-500 shadow"
              />
              <div>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{TESTIMONIALS_DATA[activeIdx].name}</h4>
                <p className="text-xs text-blue-400 font-bold">{TESTIMONIALS_DATA[activeIdx].role}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">{TESTIMONIALS_DATA[activeIdx].location} • {TESTIMONIALS_DATA[activeIdx].propertyName}</p>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center space-x-3">
              <button
                onClick={prevTestimonial}
                className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 rounded-2xl text-white transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 rounded-2xl text-white transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
