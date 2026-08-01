import React from "react";
import { AHMEDABAD_GANDHINAGAR_IMAGES } from "@/data/ahmedabad_gandhinagar_images";

export default function PartnerMarquee() {
  const partners = AHMEDABAD_GANDHINAGAR_IMAGES.builders;
  // Duplicate array to create seamless loop
  const loopPartners = [...partners, ...partners];
  return (
    <section className="py-12 bg-slate-50 border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center">
          <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-600 dark:text-slate-400">
            Our Developer Partners
          </h3>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-display mt-0.5">
            Top Gujarat Real Estate Builders
          </h2>
        </div>
        <div className="relative w-full overflow-hidden py-2">
          <div className="flex items-center space-x-12 sm:space-x-16 animate-marquee whitespace-nowrap">
            {[...partners, ...partners, ...partners].map((partner, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center shrink-0 h-14 w-40 sm:w-48 px-2"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-12 max-w-full object-contain filter drop-shadow-sm hover:scale-105 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
