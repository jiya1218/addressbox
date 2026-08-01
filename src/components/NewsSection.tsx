import React from "react";
import Link from "next/link";
import { NEWS_ARTICLES } from "@/data/cities_and_news";
import { ArrowUpRight, Clock, User } from "lucide-react";

export default function NewsSection() {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest">
              Real Estate Intelligence & Updates
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-display mt-1">
              Market Trends & Policy News
            </h2>
          </div>

          <Link href="/blog" className="text-xs font-black text-blue-600 hover:text-blue-700 flex items-center space-x-1 uppercase tracking-wider">
            <span>Read All Articles</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* News Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {NEWS_ARTICLES.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500 transition duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-4 text-slate-600 dark:text-slate-400 text-xs font-semibold">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </span>
                    <span>•</span>
                    <span>{item.readTime}</span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 font-display leading-snug group-hover:text-blue-600 transition">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-xs font-medium leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 flex justify-between items-center text-xs font-extrabold text-blue-600">
                <span className="text-slate-600 dark:text-slate-400 font-semibold text-[11px]">{item.author}</span>
                <Link href={`/blog/${item.id}`} className="hover:underline flex items-center space-x-1">
                  <span>Read Story</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
