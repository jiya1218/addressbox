"use client";

import React, { useState } from "react";
import { TrendingUp, DollarSign, BarChart3, Building2, MapPin, Calculator, ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InvestmentDashboardPage() {
  const [purchasePrice, setPurchasePrice] = useState<number>(12000000); // 1.2 Cr
  const [monthlyRent, setMonthlyRent] = useState<number>(55000); // 55k / month
  const [appreciationRate, setAppreciationRate] = useState<number>(10); // 10% annual

  const annualRentalIncome = monthlyRent * 12;
  const rentalYieldPercent = ((annualRentalIncome / purchasePrice) * 100).toFixed(2);
  const estimatedValue5Yr = Math.round(purchasePrice * Math.pow(1 + appreciationRate / 100, 5));
  const estimatedProfit5Yr = estimatedValue5Yr - purchasePrice;

  const microMarkets = [
    { name: "GIFT City", city: "Gandhinagar", rentalYield: "6.2%", appreciation5Yr: "+68%", riskScore: "Low", category: "Commercial & IT" },
    { name: "Sindhu Bhavan Road (SBR)", city: "Ahmedabad", rentalYield: "5.2%", appreciation5Yr: "+58%", riskScore: "Low", category: "High Street Retail" },
    { name: "Science City Road", city: "Ahmedabad", rentalYield: "5.0%", appreciation5Yr: "+52%", riskScore: "Low", category: "Luxury Residential" },
    { name: "South Bopal", city: "Ahmedabad", rentalYield: "4.8%", appreciation5Yr: "+45%", riskScore: "Medium", category: "Residential Gated" },
    { name: "Sargasan Corridor", city: "Gandhinagar", rentalYield: "5.4%", appreciation5Yr: "+48%", riskScore: "Low", category: "IT Residential" }
  ];

  return (
    <div className="bg-white min-h-screen py-10 text-slate-900 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        
        {/* Title Header */}
        <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-blue-50 text-blue-700 font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-blue-200">
                Institutional Financial Suite
              </span>
              <span className="text-slate-600 dark:text-slate-400 text-xs font-bold">• Rental Yield & ROI Analytics</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 mt-2 font-display">
              Real Estate Investment Dashboard
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
              Analyze capital appreciation, rental yield heatmaps, and 5-year ROI forecasts across Gujarat micro-markets.
            </p>
          </div>
        </div>

        {/* ROI Calculator Console */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-md">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl border border-blue-200">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 font-display">Property ROI & Rental Yield Calculator</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">Simulate expected returns on your property investment</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Inputs */}
            <div className="lg:col-span-7 space-y-4">
              
              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-600 dark:text-slate-400 uppercase">Purchase Price</span>
                  <span className="text-blue-600 font-black">₹ {(purchasePrice / 100000).toFixed(1)} Lakhs</span>
                </div>
                <input
                  type="range"
                  min="2000000"
                  max="100000000"
                  step="500000"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-slate-600 dark:text-slate-400 uppercase">Expected Monthly Rent</span>
                  <span className="text-emerald-600 font-black">₹ {monthlyRent.toLocaleString()} / mo</span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="500000"
                  step="5000"
                  value={monthlyRent}
                  onChange={(e) => setMonthlyRent(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded appearance-none cursor-pointer accent-emerald-600"
                />
              </div>

            </div>

            {/* Calculations Panel */}
            <div className="lg:col-span-5 bg-white border border-blue-200 p-6 rounded-3xl space-y-4 shadow-md">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 block">Gross Rental Yield</span>
                <h4 className="text-3xl font-black text-emerald-600 font-display">{rentalYieldPercent}% <span className="text-xs font-normal text-slate-600 dark:text-slate-400">p.a.</span></h4>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-600">Projected 5-Yr Asset Value:</span>
                  <span className="text-slate-900 font-bold">₹ {(estimatedValue5Yr / 10000000).toFixed(2)} Cr</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-slate-600">Total 5-Yr Net Gain:</span>
                  <span className="text-blue-600 font-bold">+₹ {(estimatedProfit5Yr / 100000).toFixed(1)} Lakhs</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Micro-market Heatmap Table */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 font-display">Ahmedabad & Gandhinagar Micro-Market Returns</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-semibold">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 dark:text-slate-400 uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Locality</th>
                  <th className="py-3 px-4">City</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Avg Rental Yield</th>
                  <th className="py-3 px-4">5-Yr Appreciation</th>
                  <th className="py-3 px-4">Risk Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {microMarkets.map((m, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition">
                    <td className="py-3.5 px-4 font-extrabold text-slate-900">{m.name}</td>
                    <td className="py-3.5 px-4 text-slate-600">{m.city}</td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{m.category}</td>
                    <td className="py-3.5 px-4 text-emerald-600 font-bold">{m.rentalYield}</td>
                    <td className="py-3.5 px-4 text-blue-600 font-bold">{m.appreciation5Yr}</td>
                    <td className="py-3.5 px-4">
                      <span className="bg-blue-50 text-blue-700 text-[10px] font-black px-2.5 py-1 rounded-full uppercase border border-blue-200">
                        {m.riskScore} Risk
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
