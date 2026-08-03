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
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const interestStroke = (interestPct / 100) * circumference;

  // Track progress percentages
  const loanPct = ((loanAmount - 100000) / (50000000 - 100000)) * 100;
  const ratePct = ((interestRate - 5.0) / (15.0 - 5.0)) * 100;
  const tenurePct = ((tenureYrs - 1) / (30 - 1)) * 100;

  return (
    <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm space-y-6 text-slate-800 dark:text-white transition-colors duration-250 font-sans w-full overflow-hidden">
      
      {/* Title */}
      <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white font-display">Home Loan EMI Calculator</h3>
        <p className="text-xs text-slate-500 font-medium mt-0.5">Calculate your monthly installments & interest breakdown</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Left Column: Sliders */}
        <div className="md:col-span-7 space-y-4">
          
          {/* Loan Amount */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-300">Loan Amount</label>
              <span className="bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-extrabold px-2.5 py-0.5 rounded">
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
                background: `linear-gradient(to right, #2563eb 0%, #2563eb ${loanPct}%, #cbd5e1 ${loanPct}%, #cbd5e1 100%)`
              }}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 transition-all"
            />
          </div>

          {/* Rate of Interest */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-300">Interest Rate (p.a)</label>
              <span className="bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-extrabold px-2.5 py-0.5 rounded">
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
                background: `linear-gradient(to right, #2563eb 0%, #2563eb ${ratePct}%, #cbd5e1 ${ratePct}%, #cbd5e1 100%)`
              }}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 transition-all"
            />
          </div>

          {/* Loan Tenure */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-300">Loan Tenure</label>
              <span className="bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-extrabold px-2.5 py-0.5 rounded">
                {tenureYrs} Yrs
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
                background: `linear-gradient(to right, #2563eb 0%, #2563eb ${tenurePct}%, #cbd5e1 ${tenurePct}%, #cbd5e1 100%)`
              }}
              className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 transition-all"
            />
          </div>

        </div>

        {/* Right Column: Donut Chart */}
        <div className="md:col-span-5 flex flex-col items-center justify-center space-y-3">
          
          {/* Legend */}
          <div className="flex items-center space-x-4 text-xs font-bold text-slate-700 dark:text-slate-300">
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded-sm bg-blue-600" />
              <span>Principal</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-3 rounded-sm bg-indigo-500" />
              <span>Interest</span>
            </div>
          </div>

          {/* SVG Donut Chart */}
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="w-44 h-44 transform -rotate-90" viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="transparent"
                stroke="#2563eb"
                strokeWidth="18"
              />
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="transparent"
                stroke="#6366f1"
                strokeWidth="18"
                strokeDasharray={`${interestStroke} ${circumference}`}
                strokeDashoffset="0"
                strokeLinecap="round"
                className="transition-all duration-300 ease-out"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center p-2">
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Interest Ratio</span>
              <span className="text-base font-extrabold text-indigo-600 dark:text-indigo-400 font-display">{interestPct.toFixed(1)}%</span>
              <span className="text-[9px] font-semibold text-slate-500 mt-0.5">Principal: {principalPct.toFixed(1)}%</span>
            </div>
          </div>

        </div>

      </div>

      {/* Results Summary Grid (Fluid 2x2 or 4x1 layout that fits perfectly) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
        <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
          <span className="text-slate-400 block uppercase text-[9px] font-bold">Monthly EMI</span>
          <span className="text-sm sm:text-base font-extrabold text-blue-600 dark:text-blue-400 block mt-0.5 truncate">
            ₹{monthlyEmi.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
          <span className="text-slate-400 block uppercase text-[9px] font-bold">Principal Amount</span>
          <span className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white block mt-0.5 truncate">
            ₹{loanAmount.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
          <span className="text-slate-400 block uppercase text-[9px] font-bold">Total Interest</span>
          <span className="text-sm sm:text-base font-extrabold text-indigo-600 dark:text-indigo-400 block mt-0.5 truncate">
            ₹{totalInterest.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
          <span className="text-slate-400 block uppercase text-[9px] font-bold">Total Amount</span>
          <span className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white block mt-0.5 truncate">
            ₹{totalPayment.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Amortization Details Toggle */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-center space-y-1">
        <span className="text-xs font-semibold text-slate-500 block">Amortization Schedule</span>
        <button
          type="button"
          onClick={() => setShowAmortization(!showAmortization)}
          className="mx-auto block text-blue-600 hover:text-blue-700 transition cursor-pointer p-1"
        >
          {showAmortization ? (
            <MinusCircle className="w-5 h-5 mx-auto text-blue-600" />
          ) : (
            <PlusCircle className="w-5 h-5 mx-auto text-slate-400 hover:text-blue-600" />
          )}
        </button>
      </div>

      {/* Amortization Table */}
      {showAmortization && (
        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 animate-in fade-in overflow-x-auto">
          <div className="grid grid-cols-4 text-[10px] font-bold uppercase text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-1.5 min-w-[300px]">
            <span>Year</span>
            <span>Principal</span>
            <span>Interest</span>
            <span>Balance</span>
          </div>
          {Array.from({ length: Math.min(tenureYrs, 5) }, (_, i) => i + 1).map((year) => (
            <div key={year} className="grid grid-cols-4 text-xs font-semibold text-slate-700 dark:text-slate-300 py-1.5 border-b border-slate-50 dark:border-slate-800 min-w-[300px]">
              <span>Year {year}</span>
              <span className="text-blue-600">₹ {Math.round(loanAmount * (year / tenureYrs)).toLocaleString("en-IN")}</span>
              <span className="text-indigo-600">₹ {Math.round(totalInterest / tenureYrs).toLocaleString("en-IN")}</span>
              <span>₹ {Math.max(0, Math.round(loanAmount - (loanAmount * (year / tenureYrs)))).toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
