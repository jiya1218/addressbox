"use client";

import React from "react";
import Link from "next/link";
import { Globe, ShieldCheck, Video, FileText, CheckCircle2, PhoneCall, ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NriDeskPage() {
  const nriServices = [
    {
      title: "RBI & FEMA Legal Compliance",
      desc: "End-to-end guidance on RBI directives, FEMA property acquisition rules, NRE/NRO banking channels, and tax compliance.",
      icon: ShieldCheck
    },
    {
      title: "Virtual HD Video Tours",
      desc: "Live 360° virtual walkthroughs and drone surveillance views of properties in GIFT City, SBR, and Science City.",
      icon: Video
    },
    {
      title: "Power of Attorney (POA) Setup",
      desc: "Assistance in executing registered Power of Attorney in Indian High Commissions abroad for hassle-free registration.",
      icon: FileText
    },
    {
      title: "Tenancy & Rental Management",
      desc: "Full tenant sourcing, rent collection into NRO accounts, and property maintenance while you stay overseas.",
      icon: Building2
    }
  ];

  return (
    <div className="bg-white min-h-screen py-12 text-slate-900 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 font-extrabold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full border border-blue-200 shadow-sm">
            <Globe className="w-4 h-4 text-blue-600" />
            <span>Dedicated NRI Real Estate Investment Desk</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 font-display">
            NRI Property Investment in <span className="text-blue-600">Gujarat</span>
          </h1>

          <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-medium">
            Seamless real estate acquisitions in GIFT City, Ahmedabad, and Gandhinagar for Non-Resident Indians across US, UK, UAE, Canada & Australia.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {nriServices.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-4 hover:border-blue-500 shadow-sm transition">
                <div className="p-3 bg-blue-100 text-blue-600 border border-blue-200 rounded-2xl w-fit">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-900 font-display">{srv.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{srv.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Advisory Form */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 max-w-2xl mx-auto space-y-6 shadow-md">
          <div className="text-center">
            <h3 className="text-2xl font-black text-slate-900 font-display">Request NRI Advisory Call</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Schedule a consultation with our NRI Real Estate Specialist</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert("NRI Advisory Request Submitted!"); }} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Full Name</label>
                <input required type="text" placeholder="John Shah" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Country of Residence</label>
                <input required type="text" placeholder="USA / UAE / UK" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-500" />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">WhatsApp Phone Number</label>
              <input required type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-500" />
            </div>
            <button type="submit" className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow transition">
              Schedule NRI Callback
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
