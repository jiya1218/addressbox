"use client";

import React, { useState } from "react";
import { PlusCircle, MinusCircle } from "lucide-react";

export default function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(1000000);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [tenureYrs, setTenureYrs] = useState<number>(5);
  const [showAmortization, setShowAmortization] = useState(false);

  // Formula: EMI = [P x R x (1+R)^N]/[(1+R)^N-1]
  const r = interestRate / 12 / 100;
  const n = tenureYrs * 12;

  const monthlyEmi = r > 0 && n > 0
    ? Math.round((loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1))
    : 0;

  const totalPayment = monthlyEmi * n;
  const totalInterest = Math.max(0, totalPayment - loanAmount);

  // Donut chart angles
  const principalPct = totalPayment > 0 ? (loanAmount / totalPayment) * 100 : 80;
  const interestPct = 100 - principalPct;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const interestStroke = (interestPct / 100) * circumference;

  // Track progress percentages
  const loanPct = ((loanAmount - 100000) / (50000000 - 100000)) * 100;
  const ratePct = ((interestRate - 5.0) / (15.0 - 5.0)) * 100;
  const tenurePct = ((tenureYrs - 1) / (30 - 1)) * 100;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl space-y-8 text-slate-900 dark:text-white transition-colors duration-250 font-sans">
      
      {/* Title */}
      <h2 className="text-2xl font-black text-slate-900 dark:text-slate-900 dark:text-white font-display">EstateNest Home Loan EMI Calculator</h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Sliders */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Loan Amount */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Loan Amount</label>
              <span className="bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-sm font-extrabold px-3 py-1 rounded-lg">
                ₹ {loanAmount.toLocaleString("en-IN")}
              </span>
            </div>
            <input
              type="range"
              min="100000"
              max="50000000"
              step="100000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, #0d9488 0%, #0d9488 ${loanPct}%, #cbd5e1 ${loanPct}%, #cbd5e1 100%)`
              }}
              className="w-full h-2.5 rounded-lg appearance-none cursor-pointer accent-teal-600 transition-all"
            />
          </div>

          {/* Rate of Interest */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Interest Rate (p.a)</label>
              <span className="bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-sm font-extrabold px-3 py-1 rounded-lg">
                {interestRate} %
              </span>
            </div>
            <input
              type="range"
              min="5.0"
              max="15.0"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, #0d9488 0%, #0d9488 ${ratePct}%, #cbd5e1 ${ratePct}%, #cbd5e1 100%)`
              }}
              className="w-full h-2.5 rounded-lg appearance-none cursor-pointer accent-teal-600 transition-all"
            />
          </div>

          {/* Loan Tenure */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Loan Tenure</label>
              <span className="bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 text-sm font-extrabold px-3 py-1 rounded-lg">
                {tenureYrs} Yr
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={tenureYrs}
              onChange={(e) => setTenureYrs(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, #0d9488 0%, #0d9488 ${tenurePct}%, #cbd5e1 ${tenurePct}%, #cbd5e1 100%)`
              }}
              className="w-full h-2.5 rounded-lg appearance-none cursor-pointer accent-teal-600 transition-all"
            />
          </div>

        </div>

        {/* Right Column: Donut Chart */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
          
          {/* Legend */}
          <div className="flex items-center space-x-6 text-xs font-bold text-slate-700 dark:text-slate-300">
            <div className="flex items-center space-x-2">
              <span className="w-3.5 h-3.5 rounded-sm bg-teal-600" />
              <span>Principal</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3.5 h-3.5 rounded-sm bg-indigo-500" />
              <span>Interest</span>
            </div>
          </div>

          {/* SVG Donut Chart */}
          <div className="relative w-56 h-56 flex items-center justify-center">
            <svg className="w-56 h-56 transform -rotate-90" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="transparent"
                stroke="#0d9488"
                strokeWidth="24"
              />
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="transparent"
                stroke="#6366f1"
                strokeWidth="24"
                strokeDasharray={`${interestStroke} ${circumference}`}
                strokeDashoffset="0"
                strokeLinecap="round"
                className="transition-all duration-300 ease-out"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">Interest Ratio</span>
              <span className="text-xl font-black text-indigo-600 dark:text-indigo-400 font-display">{interestPct.toFixed(1)}%</span>
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 mt-0.5">Principal: {principalPct.toFixed(1)}%</span>
            </div>
          </div>

        </div>

      </div>

      {/* Results Summary Block */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800 text-xs font-bold">
        <div className="bg-slate-100 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 block uppercase text-[10px]">Monthly EMI</span>
          <span className="text-base font-black text-teal-600 dark:text-teal-400 block mt-1">₹{monthlyEmi.toLocaleString("en-IN")}</span>
        </div>
        <div className="bg-slate-100 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 block uppercase text-[10px]">Principal Amount</span>
          <span className="text-base font-black text-slate-900 dark:text-white block mt-1">₹{loanAmount.toLocaleString("en-IN")}</span>
        </div>
        <div className="bg-slate-100 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 block uppercase text-[10px]">Total Interest</span>
          <span className="text-base font-black text-indigo-600 dark:text-indigo-400 block mt-1">₹{totalInterest.toLocaleString("en-IN")}</span>
        </div>
        <div className="bg-slate-100 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <span className="text-slate-600 dark:text-slate-400 block uppercase text-[10px]">Total Amount</span>
          <span className="text-base font-black text-slate-900 dark:text-white block mt-1">₹{totalPayment.toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Amortization Details Toggle */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-center space-y-2">
        <span className="text-xs font-extrabold text-slate-600 dark:text-slate-400 block">Amortization Breakdown (Yearly)</span>
        <button
          type="button"
          onClick={() => setShowAmortization(!showAmortization)}
          className="mx-auto block text-teal-600 hover:text-teal-700 transition cursor-pointer p-1"
        >
          {showAmortization ? (
            <MinusCircle className="w-7 h-7 mx-auto text-teal-600" />
          ) : (
            <PlusCircle className="w-7 h-7 mx-auto text-slate-600 dark:text-slate-400 hover:text-teal-600" />
          )}
        </button>
      </div>

      {/* Amortization Table */}
      {showAmortization && (
        <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800 animate-in fade-in">
          <div className="grid grid-cols-4 text-xs font-black uppercase text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2">
            <span>Year</span>
            <span>Principal Paid</span>
            <span>Interest Paid</span>
            <span>Balance Loan</span>
          </div>
          {Array.from({ length: Math.min(tenureYrs, 10) }, (_, i) => i + 1).map((year) => (
            <div key={year} className="grid grid-cols-4 text-xs font-bold text-slate-800 dark:text-slate-200 py-2 border-b border-slate-100 dark:border-slate-800">
              <span>Year {year}</span>
              <span className="text-teal-600 dark:text-teal-400">₹ {Math.round(loanAmount * (year / tenureYrs)).toLocaleString("en-IN")}</span>
              <span className="text-indigo-600 dark:text-indigo-400">₹ {Math.round(totalInterest / tenureYrs).toLocaleString("en-IN")}</span>
              <span>₹ {Math.max(0, Math.round(loanAmount - (loanAmount * (year / tenureYrs)))).toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
