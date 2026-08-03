"use client";

import React from "react";

const partnerLogos = [
  { name: "Adani Realty", img: "/assets/images/partners/adani_reality.png" },
  { name: "Godrej Properties", img: "/assets/images/partners/godrej.png" },
  { name: "Shilp Group", img: "/assets/images/partners/shilp_group.png" },
  { name: "Kavisha Group", img: "/assets/images/partners/kavisha_group.png" },
  { name: "Sun Communities", img: "/assets/images/partners/sun_communities.png" },
  { name: "Arvind SmartSpaces", img: "/assets/images/partners/arvind_smartspace.png" },
  { name: "Dobariya & Co.", img: "/assets/images/partners/dobariya.png" },
  { name: "Samatva Group", img: "/assets/images/partners/samatva_group.png" },
  { name: "Trogon Group", img: "/assets/images/partners/trogon_group.png" },
];

export default function PartnerMarquee() {
  const doubled = [...partnerLogos, ...partnerLogos, ...partnerLogos];

  return (
    <section className="py-8 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-[#0b0f19]">
      <div className="addressbox-container mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white font-display text-center">
          Our Partners
        </h2>
      </div>
      <div className="overflow-hidden w-full">
        <div className="animate-marquee flex items-center">
          {doubled.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="flex-shrink-0 mx-6 flex items-center justify-center h-20 sm:h-24 w-52 sm:w-64 bg-transparent border-0 shadow-none px-2"
            >
              <img
                src={partner.img}
                alt={partner.name}
                className="max-h-16 sm:max-h-20 max-w-full object-contain filter drop-shadow-xs dark:brightness-110 hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
