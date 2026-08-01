"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft, Calendar, User, Share2, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const resolvedParams = React.use(params);
  const slug = resolvedParams.slug || "rera-gujarat-verification-guide";
  const titleFormatted = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="bg-white min-h-screen py-10 text-slate-900 font-sans relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Back Link */}
        <Link href="/blog" className="flex items-center space-x-1 text-xs font-bold text-slate-600 hover:text-blue-600 transition">
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Market Guides</span>
        </Link>

        {/* Title */}
        <div className="space-y-3 border-b border-slate-200 pb-6">
          <span className="text-xs font-black uppercase text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Real Estate Market Article
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 font-display leading-tight">{titleFormatted}</h1>
          <div className="flex items-center space-x-4 text-xs text-slate-600 dark:text-slate-400 font-semibold pt-2">
            <span>By EstateNest Research Team</span>
            <span>•</span>
            <span>July 20, 2026</span>
          </div>
        </div>

        {/* Article Body */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed shadow-sm">
          <p>
            When investing in property across Ahmedabad, Gandhinagar, or GIFT City, verifying real estate regulatory registration is the most crucial step to ensure legal title and timely delivery.
          </p>

          <h3 className="text-lg font-black text-slate-900 font-display">Key RERA Inspection Checkpoints in Gujarat</h3>
          <ul className="list-disc pl-5 space-y-2 font-medium">
            <li>Verify valid GUJRERA PR/GJ registration code on official portal.</li>
            <li>Confirm bank escrow account details assigned for buyer payment deposits.</li>
            <li>Check sanctioned architectural layouts and AUDA land approval status.</li>
          </ul>

          <p>
            For expert zero-brokerage advisory, connect with an EstateNest Personal Property Manager today.
          </p>
        </div>

      </div>
    </div>
  );
}
