import React from "react";
import Link from "next/link";
import { CITIES_DATA } from "@/data/cities_and_news";
import { MapPin, ArrowRight } from "lucide-react";

export default function FeaturedCities() {
  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest">
              Explore Key Growth Corridors
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display mt-1">
              Featured Cities in Gujarat
            </h2>
          </div>
        </div>

        {/* City Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {CITIES_DATA.map((city) => (
            <Link
              key={city.id}
              href={`/search?city=${encodeURIComponent(city.name)}`}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500 transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-3 left-3 right-3 text-slate-900 dark:text-white">
                  <h3 className="text-xl font-black tracking-tight font-display">{city.name}</h3>
                  <p className="text-[11px] text-slate-700 dark:text-slate-300 font-medium line-clamp-1">{city.tagline}</p>
                </div>
              </div>

              <div className="p-4 space-y-2 flex justify-between items-center bg-slate-50 border-t border-slate-100">
                <div>
                  <span className="text-xs font-black text-blue-600 block">{city.propertyCount.toLocaleString()}+ Properties</span>
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 font-bold">{city.avgPriceSqft}</span>
                </div>

                <div className="p-2 bg-white rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition shadow">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
