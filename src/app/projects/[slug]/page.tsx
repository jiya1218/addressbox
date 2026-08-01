"use client";

import React, { useState } from "react";
import Link from "next/link";
import { initialProperties } from "@/data/properties";
import { MapPin, Download, CheckCircle2, ChevronRight, Layers, FileCheck, PhoneCall, Sparkles, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProgrammaticProjectPage({ params }: ProjectPageProps) {
  const resolvedParams = React.use(params);
  const slugRaw = resolvedParams.slug || "shivalik-edge";
  const slugFormatted = slugRaw
    .replace(/-/g, " ")
    .replace(/\b\w/g, l => l.toUpperCase());

  const matchedProperty = initialProperties.find(p => 
    p.name.toLowerCase().replace(/\s+/g, "-").includes(slugRaw.toLowerCase()) ||
    slugRaw.toLowerCase().includes(p.name.toLowerCase().replace(/\s+/g, "-"))
  ) || initialProperties[0];

  return (
    <div className="bg-white min-h-screen py-10 text-slate-900 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        
        {/* Breadcrumbs */}
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
          <Link href="/projects" className="hover:text-blue-600">Projects</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
          <span className="text-blue-600 font-bold">{slugFormatted}</span>
        </div>

        {/* Hero Banner */}
        <div className="relative h-[380px] sm:h-[480px] rounded-3xl overflow-hidden border border-slate-200 bg-white dark:bg-slate-900 shadow-xl">
          <img src={matchedProperty.images[0]} alt={slugFormatted} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="bg-emerald-600 text-white text-xs font-black px-3 py-1 rounded-full uppercase shadow">
              100% RERA Verified Project
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">{matchedProperty.developer}</span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display mt-1">{matchedProperty.name}</h1>
              <p className="text-xs sm:text-sm text-slate-200 flex items-center space-x-1 mt-1">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span>{matchedProperty.address}</span>
              </p>
            </div>

            <div className="bg-white/90 border border-slate-200 backdrop-blur-md p-4 rounded-2xl shadow-md">
              <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase font-bold block">Starting Price</span>
              <span className="text-2xl font-black text-blue-600">{matchedProperty.priceString}</span>
            </div>
          </div>
        </div>

        {/* Project Matrix Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-8 space-y-6">
            
            {/* Overview */}
            <div className="bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-4 shadow-sm">
              <h2 className="text-xl font-black text-slate-900 font-display">Project Overview & Specification</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                {matchedProperty.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 text-xs font-semibold">
                <div className="bg-white p-3 rounded-2xl border border-slate-200">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">RERA ID</span>
                  <span className="font-mono text-emerald-700 font-bold truncate block">{matchedProperty.reraId}</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-200">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">Total Units</span>
                  <span className="text-slate-900 font-bold">{matchedProperty.totalUnits} Residences</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-200">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">Possession</span>
                  <span className="text-amber-600 font-bold">{matchedProperty.possessionDate}</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-200">
                  <span className="text-slate-600 dark:text-slate-400 text-[10px] block font-bold uppercase">Vastu Score</span>
                  <span className="text-amber-600 font-bold">{matchedProperty.vastuScore}% Compliant</span>
                </div>
              </div>
            </div>

            {/* Floor Plans */}
            {matchedProperty.floorPlans && matchedProperty.floorPlans.length > 0 && (
              <div className="bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm">
                <h3 className="text-xl font-black text-slate-900 font-display">Available Floor Plans & Configurations</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchedProperty.floorPlans.map((fp: any, idx: number) => (
                    <div key={idx} className="bg-white border border-slate-200 p-4 rounded-2xl space-y-3 shadow-sm">
                      <div className="h-44 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                        <img src={fp.image} alt={fp.config} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-900">{fp.config}</span>
                        <span className="font-black text-blue-600">{fp.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Inquiry Console */}
          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-6 shadow-md">
            <h3 className="text-lg font-black text-slate-900 font-display">Schedule Private Site Visit</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Direct builder access with Zero Brokerage guarantee</p>

            <form onSubmit={(e) => { e.preventDefault(); alert("Site visit requested!"); }} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Your Full Name</label>
                <input required type="text" placeholder="John Doe" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Mobile Number</label>
                <input required type="tel" placeholder="+91 98250 79334" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-500" />
              </div>
              <button type="submit" className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow transition">
                Book Zero Brokerage Site Visit
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
