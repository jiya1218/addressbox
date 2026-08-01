"use client";

import React, { useState } from "react";
import { Sparkles, X, TrendingUp, Compass, ArrowRight, CheckCircle2, ShieldAlert, Building2 } from "lucide-react";
import { recommendPropertiesAI, AiQueryResult } from "@/lib/ai-advisor";
import { initialProperties } from "@/data/properties";
import Link from "next/link";

interface AiPropertyAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AiPropertyAdvisorModal({ isOpen, onClose }: AiPropertyAdvisorModalProps) {
  const [budgetLakhs, setBudgetLakhs] = useState<number>(150);
  const [locality, setLocality] = useState<string>("GIFT City");
  const [bhk, setBhk] = useState<number>(3);
  const [purpose, setPurpose] = useState<"INVESTMENT" | "END_USE">("INVESTMENT");
  const [results, setResults] = useState<AiQueryResult[] | null>(null);

  const handleRunAdvisor = () => {
    const aiResults = recommendPropertiesAI({
      maxBudgetLakhs: budgetLakhs,
      preferredLocality: locality,
      bhk,
      purpose
    });
    setResults(aiResults);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[92vh]">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-600/20 border border-blue-500/30 rounded-xl text-blue-400">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white font-display">Rama AI Property & Investment Advisor</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Smart Algorithmic Matching for Ahmedabad & Gandhinagar</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-white hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Parameters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          
          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Maximum Budget</label>
            <div className="flex items-center bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5">
              <span className="text-sm font-black text-blue-400 mr-2">₹ {budgetLakhs} Lakhs</span>
              <input
                type="range"
                min="40"
                max="800"
                step="10"
                value={budgetLakhs}
                onChange={(e) => setBudgetLakhs(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 appearance-none rounded cursor-pointer accent-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Preferred Micro-Market</label>
            <select
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-white font-bold"
            >
              <option value="GIFT City">GIFT City (Gandhinagar)</option>
              <option value="Science City">Science City (Ahmedabad)</option>
              <option value="Sindhu Bhavan Road">Sindhu Bhavan Road (SBR)</option>
              <option value="Bopal">South Bopal (Ahmedabad)</option>
              <option value="Gota">Gota (SG Highway)</option>
              <option value="Sargasan">Sargasan (Gandhinagar)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">BHK Configuration</label>
            <div className="flex space-x-2 bg-slate-100 dark:bg-slate-950 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
              {[2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setBhk(n)}
                  className={`flex-1 py-1.5 text-xs font-extrabold rounded-lg transition ${
                    bhk === n ? "bg-blue-600 text-white shadow" : "text-slate-600 dark:text-slate-400 hover:text-white"
                  }`}
                >
                  {n} BHK
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Primary Goal</label>
            <div className="flex space-x-2 bg-slate-100 dark:bg-slate-950 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800">
              {(["INVESTMENT", "END_USE"] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => setPurpose(g)}
                  className={`flex-1 py-1.5 text-xs font-extrabold rounded-lg transition ${
                    purpose === g ? "bg-blue-600 text-white shadow" : "text-slate-600 dark:text-slate-400 hover:text-white"
                  }`}
                >
                  {g === "INVESTMENT" ? "High ROI" : "Family Home"}
                </button>
              ))}
            </div>
          </div>

        </div>

        <button
          onClick={handleRunAdvisor}
          className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-black text-xs rounded-xl shadow-lg transition flex items-center justify-center space-x-2 uppercase tracking-wider"
        >
          <Sparkles className="w-4 h-4" />
          <span>Run AI Algorithmic Matcher</span>
        </button>

        {/* AI Recommendations Output */}
        {results && (
          <div className="mt-8 space-y-4">
            <h4 className="text-xs font-extrabold uppercase text-slate-600 dark:text-slate-400 tracking-wider">AI Top Recommended Matches:</h4>
            
            <div className="space-y-3">
              {results.slice(0, 3).map((res) => {
                const prop = initialProperties.find(p => p.id === res.propertyId);
                if (!prop) return null;

                return (
                  <div key={res.propertyId} className="bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40 p-4 rounded-2xl transition space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                      <div>
                        <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                          {res.matchScore}% Match Score
                        </span>
                        <h5 className="text-lg font-black text-slate-900 dark:text-white font-display mt-1">{prop.name}</h5>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{prop.locality}, {prop.city} • {prop.priceString}</p>
                      </div>

                      <div className="flex space-x-3 text-right">
                        <div className="bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                          <span className="text-[9px] text-slate-600 dark:text-slate-400 uppercase font-bold block">5-Yr ROI</span>
                          <span className="text-xs font-extrabold text-blue-400">+{res.capitalAppreciation5Yr}%</span>
                        </div>
                        <div className="bg-white dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                          <span className="text-[9px] text-slate-600 dark:text-slate-400 uppercase font-bold block">Rental Yield</span>
                          <span className="text-xs font-extrabold text-emerald-400">{res.rentalYieldPercent}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      {res.matchReasons.map((r, i) => (
                        <div key={i} className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex justify-end">
                      <Link href={`/property/${prop.id}`} onClick={onClose}>
                        <button className="flex items-center space-x-1 text-xs font-bold text-blue-400 hover:text-blue-300">
                          <span>View Property Breakdown</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
