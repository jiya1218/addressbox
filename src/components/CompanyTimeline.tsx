import React from "react";
import { TIMELINE_MILESTONES } from "@/data/cities_and_news";

export default function CompanyTimeline() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full">
            Our Journey & Innovation
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display">
            Company Growth Timeline
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
            From zero brokerage pioneer in Ahmedabad to Gujarat's leading AI-powered real estate ecosystem.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          {TIMELINE_MILESTONES.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-blue-500 transition duration-300 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-2xl font-black text-blue-600 font-display block">
                  {item.year}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 font-display">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <span className="bg-blue-50 text-blue-700 text-[10px] font-black px-2.5 py-1 rounded-md uppercase block text-center">
                  {item.stat}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
