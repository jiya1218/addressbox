import React from "react";
import Link from "next/link";
import { 
  Calculator, DollarSign, Percent, TrendingUp, Compass, 
  Building2, ShieldCheck, ArrowRight, Sparkles, Scale, FileText, CheckCircle2
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export const metadata = {
  title: "Real Estate Calculators & Investor Tools | EstateNest Gujarat",
  description: "Free real estate financial calculators for Ahmedabad & Gandhinagar property buyers. Calculate Gujarat stamp duty, home loan eligibility, NRI currency exchange rates, and rental yield ROI.",
};

export default function ToolsHubPage() {
  const primaryCalculators = [
    {
      title: "Gujarat Stamp Duty & Registration Fee Calculator",
      slug: "stamp-duty-calculator",
      href: "/tools/stamp-duty-calculator",
      tagline: "Updated 2026 Gujarat Revenue Dept Rates",
      description: "Compute exact government stamp duty (4.9% male / 3.9% female concession) and 1% sub-registrar registration charges for property deals in Ahmedabad and Gandhinagar.",
      badge: "Legal & Govt Fees",
      badgeColor: "bg-emerald-500/10 text-emerald-600 border-emerald-500/30",
      features: [
        "1% Female Buyer Concession Calculation",
        "AMC / GMC Municipal Area Duty Breakdown",
        "Includes All-In Property Acquisition Cost"
      ],
      ctaText: "Calculate Stamp Duty",
      icon: Scale,
      color: "from-emerald-500/20 to-teal-500/10"
    },
    {
      title: "Home Loan Eligibility & EMI Calculator",
      slug: "home-loan-eligibility",
      href: "/tools/home-loan-eligibility",
      tagline: "SBI, HDFC & ICICI Bank Ratios",
      description: "Calculate your maximum borrowing capacity, monthly EMI installments, and FOIR income eligibility across top Indian housing finance institutions.",
      badge: "Finance & EMI",
      badgeColor: "bg-blue-500/10 text-blue-600 border-blue-500/30",
      features: [
        "50% FOIR Net Take-Home Salary Multipliers",
        "20-Year & 30-Year EMI Amortization Schedule",
        "Co-Applicant Joint Loan Booster Option"
      ],
      ctaText: "Calculate Loan Eligibility",
      icon: DollarSign,
      color: "from-blue-500/20 to-indigo-500/10"
    },
    {
      title: "NRI Multi-Currency & Forex Converter",
      slug: "nri-currency-converter",
      href: "/tools/nri-currency-converter",
      tagline: "USD, AED, GBP & EUR to INR Live Rates",
      description: "Real-time currency exchange calculator tailored for NRIs investing in Gujarat real estate. Includes NRE / NRO bank account transfer tax guidelines.",
      badge: "NRI & Forex",
      badgeColor: "bg-purple-500/10 text-purple-600 border-purple-500/30",
      features: [
        "Live USD, AED, GBP, EUR, CAD Exchange Rates",
        "NRE Account Repatriable Investment Calculator",
        "FEMA & RBI Regulatory Guidelines Overview"
      ],
      ctaText: "Convert NRI Currencies",
      icon: TrendingUp,
      color: "from-purple-500/20 to-pink-500/10"
    },
    {
      title: "Rental Yield & Investment ROI Estimator",
      slug: "rental-yield-estimator",
      href: "/tools/rental-yield-estimator",
      tagline: "Ahmedabad & Gandhinagar Locality Benchmarks",
      description: "Estimate gross and net rental yield percentages, annual rental income returns, and capital appreciation ROI across Bopal, GIFT City, Kudasan, and SG Highway.",
      badge: "Investor ROI",
      badgeColor: "bg-amber-500/10 text-amber-600 border-amber-500/30",
      features: [
        "Gross & Net Rental Yield Calculation",
        "Maintenance & Vacancy Expense Adjustments",
        "Locality Yield Comparison (GIFT City vs Bopal)"
      ],
      ctaText: "Calculate Rental Yield",
      icon: Percent,
      color: "from-amber-500/20 to-orange-500/10"
    }
  ];

  const additionalTools = [
    {
      title: "RERA Gujarat Approval Checker",
      href: "/tools/rera-gujarat-checker",
      desc: "Verify GUJRERA registration numbers, project completion deadlines, and developer litigation history.",
      icon: ShieldCheck
    },
    {
      title: "Property Comparison Matrix",
      href: "/tools/property-comparison-matrix",
      desc: "Side-by-side feature comparison of up to 4 shortlisted apartments, floor sizes, and builder amenities.",
      icon: Calculator
    },
    {
      title: "Commute & Transit Time Calculator",
      href: "/tools/commute-calculator",
      desc: "Estimate driving and Metro rail travel times from any residential property to S.G. Highway, GIFT City, or Airport.",
      icon: Compass
    },
    {
      title: "Legal Title Clearance Checklist",
      href: "/tools/legal-title-checklist",
      desc: "14-point essential legal verification checklist for 7/12 land extract, non-agricultural (NA) orders, and title deeds.",
      icon: FileText
    }
  ];

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 text-slate-900 dark:text-white font-sans transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header Hero Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-teal-600 dark:text-teal-400 font-extrabold text-xs uppercase tracking-widest px-3 py-1 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-full inline-block">
            EstateNest Real Estate Financial Suite
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-display tracking-tight leading-tight">
            Real Estate Calculators & Investor Tools
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base font-medium leading-relaxed">
            Select a dedicated calculator below to compute exact government fees, loan EMIs, NRI currency conversions, or rental ROI metrics for properties in Ahmedabad and Gandhinagar.
          </p>
        </div>

        {/* 4 PRIMARY CALCULATORS FEATURED GRID */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h2 className="text-xl font-black text-slate-900 dark:text-white font-display uppercase tracking-wider">
              Primary Financial Calculators
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {primaryCalculators.map((calc) => {
              const IconComponent = calc.icon;

              return (
                <div 
                  key={calc.slug}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between hover:border-teal-500/60 dark:hover:border-teal-500/60 transition-all group relative overflow-hidden"
                >
                  <div className="space-y-5">
                    
                    {/* Top Tag & Icon */}
                    <div className="flex justify-between items-start">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${calc.badgeColor}`}>
                        {calc.badge}
                      </span>
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="text-xl font-black text-slate-900 dark:text-white font-display group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                        {calc.title}
                      </h3>
                      <p className="text-xs font-bold text-teal-600 dark:text-teal-400 mt-1">
                        ⚡ {calc.tagline}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                      {calc.description}
                    </p>

                    {/* Key Feature Bullets */}
                    <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4">
                      {calc.features.map((feat, i) => (
                        <div key={i} className="flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* CTA Redirection Button */}
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <Link href={calc.href} className="block">
                      <button className="w-full py-3 px-5 bg-slate-900 dark:bg-slate-800 hover:bg-teal-600 dark:hover:bg-teal-600 text-white font-extrabold text-xs rounded-xl shadow transition-all flex items-center justify-center space-x-2 group-hover:bg-teal-600 cursor-pointer">
                        <span>{calc.ctaText}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Link>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* SECONDARY INVESTOR TOOLS GRID */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Building2 className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h2 className="text-xl font-black text-slate-900 dark:text-white font-display uppercase tracking-wider">
              Additional Real Estate & Due-Diligence Tools
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalTools.map((t, idx) => {
              const ToolIcon = t.icon;

              return (
                <Link key={idx} href={t.href} className="block group">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 h-full hover:border-teal-500/60 dark:hover:border-teal-500/60 transition-all shadow-md group-hover:-translate-y-1">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-600 dark:text-teal-400">
                      <ToolIcon className="w-5 h-5" />
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white group-hover:text-teal-600 transition-colors">
                      {t.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                      {t.desc}
                    </p>
                    <span className="text-[11px] font-extrabold text-teal-600 dark:text-teal-400 inline-flex items-center space-x-1 pt-1 group-hover:underline">
                      <span>Open Tool</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
