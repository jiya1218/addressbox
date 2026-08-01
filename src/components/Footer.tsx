"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, Target, Calculator } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Logo } from "./Logo";

export default function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for subscribing to EstateNest property video alerts!");
  };

  // ONLY FULLY FUNCTIONING, INTERACTIVE CALCULATORS & TOOLS
  const workingTools = [
    { title: "Gujarat Stamp Duty Calculator", href: "/tools/stamp-duty-calculator" },
    { title: "Home Loan Eligibility & EMI", href: "/tools/home-loan-eligibility" },
    { title: "NRI Currency & Forex Converter", href: "/tools/nri-currency-converter" },
    { title: "Rental Yield & ROI Estimator", href: "/tools/rental-yield-estimator" },
    { title: "Property Comparison Matrix", href: "/tools/property-comparison-matrix" },
    { title: "RERA Gujarat Approval Checker", href: "/tools/rera-gujarat-checker" },
    { title: "Commute & Transit Calculator", href: "/tools/commute-calculator" },
    { title: "Legal Title Clearance Checklist", href: "/tools/legal-title-checklist" }
  ];

  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 pt-16 pb-12 font-sans relative z-10">
      
      {/* Background Subtle glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800">
          
          {/* Logo & Corporate Description */}
          <div className="lg:col-span-1 space-y-5">
            <Logo size="lg" />
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
              Gujarat&apos;s #1 Zero Brokerage Real Estate Portal. Verified video walkthroughs and direct developer listings in Ahmedabad & Gandhinagar.
            </p>

            <div className="space-y-2.5 text-xs font-bold">
              <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="flex items-center space-x-2 text-slate-800 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition">
                <Phone className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center space-x-2 text-slate-800 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition">
                <Mail className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-start space-x-2 text-slate-600 dark:text-slate-400 font-medium">
                <MapPin className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                <span>708, Elite Magnum, Sola Road, Ahmedabad</span>
              </div>
            </div>
          </div>

          {/* Column 2: Active Micro-Markets */}
          <div className="space-y-4">
            <h4 className="text-slate-900 dark:text-white font-black text-xs tracking-wider uppercase">
              Micro-Markets
            </h4>
            <ul className="space-y-2.5 text-xs font-bold">
              {[
                { name: "GIFT City", slug: "gift-city" },
                { name: "Science City", slug: "science-city" },
                { name: "Sindhu Bhavan Road", slug: "sindhu-bhavan-road" },
                { name: "Bopal", slug: "bopal" },
                { name: "Gota", slug: "gota" },
                { name: "Sargasan", slug: "sargasan" }
              ].map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/properties-in-${loc.slug}`} className="text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition">
                    Flats in {loc.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link href="/property-in-ahmedabad" className="text-teal-600 dark:text-teal-400 hover:underline font-black">
                  View Ahmedabad Localities →
                </Link>
              </li>
              <li>
                <Link href="/property-in-gandhinagar" className="text-teal-600 dark:text-teal-400 hover:underline font-black">
                  View Gandhinagar Localities →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Active Working Tools & Calculators ONLY */}
          <div className="space-y-4">
            <h4 className="text-slate-900 dark:text-white font-black text-xs tracking-wider uppercase flex items-center space-x-1.5">
              <Calculator className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Tools & Calculators</span>
            </h4>
            <ul className="space-y-2.5 text-xs font-bold">
              {workingTools.map((tool, idx) => (
                <li key={idx}>
                  <Link href={tool.href} className="text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition">
                    {tool.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources & Services */}
          <div className="space-y-4">
            <h4 className="text-slate-900 dark:text-white font-black text-xs tracking-wider uppercase">
              Resources & Services
            </h4>
            <ul className="space-y-2.5 text-xs font-bold">
              <li>
                <Link href="/requirements" className="text-orange-600 dark:text-orange-400 hover:underline font-black flex items-center space-x-1">
                  <Target className="w-3.5 h-3.5" />
                  <span>Tell Us Your Requirement</span>
                </Link>
              </li>
              <li>
                <Link href="/valuation" className="text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition">
                  AI Property Valuation Engine
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition">
                  GUJRERA Property Buyer Guide
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/sitemap" className="text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition">
                  Site Directory & Sitemap
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter Input */}
          <div className="space-y-4">
            <h4 className="text-slate-900 dark:text-white font-black text-xs tracking-wider uppercase">
              Video Property Alerts
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
              Subscribe for new property video walkthroughs and RERA project analysis in Gujarat.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="relative flex items-center mt-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl pl-3 pr-10 py-2.5 text-xs font-semibold placeholder:text-slate-400 focus:outline-none focus:border-teal-600 transition"
              />
              <button
                type="submit"
                className="absolute right-1 bg-teal-600 hover:bg-teal-700 text-white p-1.5 rounded-lg transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Footer Bottom copyright strip */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600 dark:text-slate-400 font-bold">
          <p className="text-center md:text-left">
            Copyright © 2026 EstateNest. All rights reserved. RERA Registered Real Estate Portal.
          </p>
          <div className="flex space-x-5 mt-4 md:mt-0">
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-rose-500 transition" aria-label="YouTube">
              <svg className="w-4 h-4 text-rose-600 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
