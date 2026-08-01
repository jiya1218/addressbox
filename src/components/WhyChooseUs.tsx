import React from "react";
import { ShieldCheck, UserCheck, Sparkles, Scale, Percent, Compass, Building2, Home } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: Percent,
      title: "Zero Brokerage Guarantee",
      desc: "Connect directly with verified builders & owners. Save 100% on brokerage fees and commissions.",
      color: "text-emerald-600 bg-emerald-50 border-emerald-200"
    },
    {
      icon: ShieldCheck,
      title: "100% Verified & RERA Approved",
      desc: "Every property title, land clearance, and AUDA/GUJRERA registration is physically audited.",
      color: "text-blue-600 bg-blue-50 border-blue-200"
    },
    {
      icon: UserCheck,
      title: "Personal Relationship Manager",
      desc: "Dedicated real estate expert assigned to manage site visits, negotiation, and documentation.",
      color: "text-indigo-600 bg-indigo-50 border-indigo-200"
    },
    {
      icon: Sparkles,
      title: "AI Property Matchmaker",
      desc: "Proprietary AI matches budget, quadrant preferences, and lifestyle goals with 98% accuracy.",
      color: "text-purple-600 bg-purple-50 border-purple-200"
    },
    {
      icon: Scale,
      title: "Legal & Title Verification",
      desc: "In-house legal team verifies property title deeds, NOCs, and sale agreement drafts.",
      color: "text-amber-600 bg-amber-50 border-amber-200"
    },
    {
      icon: Building2,
      title: "Instant Loan Assistance",
      desc: "Pre-approved home loans with zero processing fees via SBI, HDFC, ICICI, and Bank of Baroda.",
      color: "text-rose-600 bg-rose-50 border-rose-200"
    },
    {
      icon: Compass,
      title: "Rama AI Vastu Harmony Score",
      desc: "Automated direction, quadrant, and structural Vastu score for harmonious home living.",
      color: "text-teal-600 bg-teal-50 border-teal-200"
    },
    {
      icon: Home,
      title: "Turnkey Interior Partners",
      desc: "Exclusive discounts and interior design consultations with verified local design studios.",
      color: "text-cyan-600 bg-cyan-50 border-cyan-200"
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full">
            The EstateNest Advantage
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display">
            Why Choose EstateNest?
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
            We are transforming Gujarat's real estate ecosystem by putting buyers and property owners directly in control with zero brokerage and AI transparency.
          </p>
        </div>

        {/* 8 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-blue-500 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${item.color} shadow-sm group-hover:scale-110 transition duration-300`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 font-display tracking-tight group-hover:text-blue-600 transition">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-xs font-medium leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
