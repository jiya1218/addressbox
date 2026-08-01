import React from "react";
import Link from "next/link";
import { Building2, Calculator, MapPin, ShieldCheck, FileText, ArrowRight } from "lucide-react";

export const metadata = {
  title: "HTML Sitemap & Navigation Directory | EstateNest Gujarat",
  description: "Complete sitemap index of EstateNest real estate listings, calculators, micro-market localities, and investor tools across Ahmedabad & Gandhinagar.",
};

export default function HtmlSitemapPage() {
  const sections = [
    {
      title: "Core Property Search & Categories",
      icon: Building2,
      links: [
        { label: "Residential Flats for Sale", href: "/buy" },
        { label: "Houses & Apartments for Rent", href: "/rent" },
        { label: "Commercial Offices & Shops", href: "/commercial" },
        { label: "Hostels & PGs in Gujarat", href: "/pg" },
        { label: "Residential Plots & Land", href: "/plots" },
        { label: "Industrial & Open Land", href: "/land" },
        { label: "Verified Builders & Developers", href: "/builders" },
        { label: "Tell Us Your Requirement", href: "/requirements" },
        { label: "Post Property Listing", href: "/post-property" }
      ]
    },
    {
      title: "Real Estate Calculators & Tools Suite",
      icon: Calculator,
      links: [
        { label: "Calculators & Tools Master Hub", href: "/tools" },
        { label: "Gujarat Stamp Duty Calculator 2026", href: "/tools/stamp-duty-calculator" },
        { label: "Home Loan Eligibility & EMI Calculator", href: "/tools/home-loan-eligibility" },
        { label: "NRI Currency & Forex Converter", href: "/tools/nri-currency-converter" },
        { label: "Rental Yield & ROI Estimator", href: "/tools/rental-yield-estimator" },
        { label: "Property Comparison Matrix", href: "/tools/property-comparison-matrix" },
        { label: "RERA Gujarat Approval Checker", href: "/tools/rera-gujarat-checker" },
        { label: "Commute & Transit Time Calculator", href: "/tools/commute-calculator" },
        { label: "Legal Title Clearance Checklist", href: "/tools/legal-title-checklist" }
      ]
    },
    {
      title: "Top Micro-Markets in Ahmedabad & Gandhinagar",
      icon: MapPin,
      links: [
        { label: "All Properties in Ahmedabad", href: "/property-in-ahmedabad" },
        { label: "All Properties in Gandhinagar", href: "/property-in-gandhinagar" },
        { label: "Flats in Bopal", href: "/properties-in-bopal" },
        { label: "Flats in GIFT City", href: "/properties-in-gift-city" },
        { label: "Flats in Science City", href: "/properties-in-science-city" },
        { label: "Flats in Gota", href: "/properties-in-gota" },
        { label: "Flats in Sargasan", href: "/properties-in-sargasan" },
        { label: "Flats in Sindhu Bhavan Road", href: "/properties-in-sindhu-bhavan-road" }
      ]
    },
    {
      title: "Services, Legal & Company",
      icon: ShieldCheck,
      links: [
        { label: "AI Property Valuation Engine", href: "/valuation" },
        { label: "GUJRERA Verification Guide", href: "/blog/rera-gujarat-guide" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "XML Sitemap Index File", href: "/sitemap.xml" }
      ]
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 text-slate-900 dark:text-white font-sans transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Hero */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-teal-600 dark:text-teal-400 font-extrabold text-xs uppercase tracking-widest px-3 py-1 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-full inline-block">
            EstateNest Site Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight">
            HTML Sitemap Index
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
            Full directory index of verified property listings, financial calculators, micro-markets, and developer portals across Ahmedabad & Gandhinagar.
          </p>
        </div>

        {/* 4 Category Section Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((sec, idx) => {
            const IconComp = sec.icon;

            return (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5"
              >
                <div className="flex items-center space-x-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-600 dark:text-teal-400">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h2 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white font-display">
                    {sec.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sec.links.map((link, lIdx) => (
                    <Link key={lIdx} href={link.href} className="group">
                      <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition py-1">
                        <ArrowRight className="w-3.5 h-3.5 text-teal-500 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                        <span className="truncate">{link.label}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
