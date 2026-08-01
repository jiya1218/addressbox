"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { 
  FileText, Phone, Mail, User, Clock, MapPin, Building2, 
  Sparkles, CheckCircle2, ShieldCheck, ArrowRight, Filter, Search, UserCheck, MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface BuyerRequirement {
  id: number;
  name: string;
  phone: string;
  email: string;
  purpose: "BUY" | "RENT";
  propertyType: string;
  category: string;
  bhk: string;
  city: string;
  locality: string;
  minBudget: string;
  maxBudget: string;
  notes: string;
  postedAt: string;
  claimedByAgent?: string;
}

export default function BuyerRequirementsBoardPage() {
  const { data: session } = useSession();
  const userRole = (session?.user as any)?.role || "BUYER";
  const agentName = session?.user?.name || "RERA Channel Partner";

  const [requirements, setRequirements] = useState<BuyerRequirement[]>([
    {
      id: 1,
      name: "Hardik Patel",
      phone: "+91 98250 11223",
      email: "hardik.patel@gmail.com",
      purpose: "BUY",
      propertyType: "RESIDENTIAL",
      category: "Apartment",
      bhk: "3 BHK",
      city: "Ahmedabad",
      locality: "Bopal",
      minBudget: "7500000",
      maxBudget: "9500000",
      notes: "Looking for ready-to-move apartment near SP Ring Road with 2 covered car parkings.",
      postedAt: "2 hours ago"
    },
    {
      id: 2,
      name: "Neha Sharma",
      phone: "+91 97120 44556",
      email: "neha.sharma@yahoo.com",
      purpose: "BUY",
      propertyType: "RESIDENTIAL",
      category: "Villa",
      bhk: "4+ BHK",
      city: "Ahmedabad",
      locality: "Science City",
      minBudget: "18000000",
      maxBudget: "25000000",
      notes: "Interested in Gated Society Independent Villa with garden space.",
      postedAt: "5 hours ago"
    },
    {
      id: 3,
      name: "Chirag Shah",
      phone: "+91 96011 88990",
      email: "chirag.shah@hotmail.com",
      purpose: "BUY",
      propertyType: "COMMERCIAL",
      category: "Office",
      bhk: "Commercial",
      city: "Gandhinagar",
      locality: "GIFT City",
      minBudget: "12000000",
      maxBudget: "20000000",
      notes: "Seeking 1200 sq ft furnished IT/Fintech Office Space in SEZ / Non-SEZ zone.",
      postedAt: "Yesterday"
    },
    {
      id: 4,
      name: "Pooja Trivedi",
      phone: "+91 94250 77889",
      email: "pooja.trivedi@outlook.com",
      purpose: "RENT",
      propertyType: "RESIDENTIAL",
      category: "Apartment",
      bhk: "2 BHK",
      city: "Ahmedabad",
      locality: "Gota",
      minBudget: "20000",
      maxBudget: "28000",
      notes: "Family seeking fully furnished 2 BHK apartment near SG Highway.",
      postedAt: "2 days ago"
    }
  ]);

  const [filterLocality, setFilterLocality] = useState("ALL");
  const [claimedIds, setClaimedIds] = useState<number[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("posted_requirements");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && parsed.length > 0) {
            setRequirements(prev => [...parsed, ...prev]);
          }
        } catch (e) {}
      }
    }
  }, []);

  const handleClaimLead = (reqId: number, reqName: string) => {
    setClaimedIds(prev => [...prev, reqId]);
    setRequirements(prev => prev.map(r => r.id === reqId ? { ...r, claimedByAgent: agentName } : r));
    alert(`Success! Lead for ${reqName} has been assigned to ${agentName}. You can now connect them with verified builders!`);
  };

  const filteredRequirements = requirements.filter(r => {
    if (filterLocality === "ALL") return true;
    return r.locality.toLowerCase().includes(filterLocality.toLowerCase());
  });

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 text-slate-900 dark:text-white font-sans transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Title Banner */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl">
          <div className="space-y-2">
            <span className="text-teal-600 dark:text-teal-400 font-extrabold text-xs uppercase tracking-widest px-3 py-1 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-full inline-block">
              Marketplace Requirements Board
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-display">
              Live Buyer & Tenant Requirements Board
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed max-w-xl">
              Browse house hunter inquiries posted across Ahmedabad & Gandhinagar. Agents and builders can claim buyer leads and connect them directly with verified developer listings.
            </p>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <Link href="/requirements" className="w-full md:w-auto">
              <Button variant="accent" className="w-full md:w-auto text-xs uppercase font-black py-3 px-5 shadow-lg">
                + Post Buyer Requirement
              </Button>
            </Link>
          </div>
        </div>

        {/* Locality Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl shadow-md">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300">
            <Filter className="w-4 h-4 text-teal-600" />
            <span>Filter Locality:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["ALL", "Bopal", "Science City", "GIFT City", "Gota"].map((loc) => (
              <button
                key={loc}
                onClick={() => setFilterLocality(loc)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                  filterLocality === loc 
                    ? "bg-teal-600 text-white shadow" 
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
        </div>

        {/* Requirements Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRequirements.map((req) => {
            const isClaimed = claimedIds.includes(req.id) || !!req.claimedByAgent;
            const minB = parseInt(req.minBudget) || 5000000;
            const maxB = parseInt(req.maxBudget) || 15000000;

            const formatMoney = (val: number) => {
              if (val >= 10000000) return `₹ ${(val / 10000000).toFixed(2)} Cr`;
              if (val >= 100000) return `₹ ${(val / 100000).toFixed(0)} Lac`;
              return `₹ ${val.toLocaleString()}`;
            };

            return (
              <div 
                key={req.id} 
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl relative hover:border-teal-500 transition"
              >
                {/* Header badges */}
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400">
                    {req.purpose === "BUY" ? "For Buy" : "For Rent"} • {req.bhk}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{req.postedAt}</span>
                  </span>
                </div>

                {/* Requirement main specs */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display">
                      {req.name} (Buyer)
                    </h3>
                    <span className="text-teal-600 dark:text-teal-400 font-black text-sm">
                      Budget: {formatMoney(minB)} - {formatMoney(maxB)}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-teal-600" />
                    <span>{req.locality}, {req.city} • {req.category}</span>
                  </p>
                </div>

                {/* Notes box */}
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 block">Specific Requirement Details</span>
                  <p className="text-xs text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                    {req.notes || "Looking for verified property with modern amenities."}
                  </p>
                </div>

                {/* Agent Assignment Status */}
                {isClaimed ? (
                  <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 p-3 rounded-xl flex items-center justify-between text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                    <div className="flex items-center space-x-1.5">
                      <UserCheck className="w-4 h-4 text-emerald-600" />
                      <span>Assigned Agent: {req.claimedByAgent || agentName}</span>
                    </div>
                    <a
                      href={`https://wa.me/${req.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${req.name}, I am ${agentName}, your assigned RERA Channel Partner on EstateNest. I have matching builder properties for your ${req.locality} requirement!`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] uppercase font-black px-2.5 py-1 rounded-lg"
                    >
                      Connect via WhatsApp
                    </a>
                  </div>
                ) : (
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    {userRole === "AGENT" || userRole === "BUILDER" || userRole === "ADMIN" ? (
                      <button
                        onClick={() => handleClaimLead(req.id, req.name)}
                        className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow transition cursor-pointer flex items-center justify-center space-x-2"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>Claim Lead & Connect Buyer to Builder</span>
                      </button>
                    ) : (
                      <a
                        href={`tel:${req.phone}`}
                        className="w-full text-center py-3 bg-slate-900 dark:bg-slate-800 hover:bg-teal-600 text-white font-extrabold text-xs rounded-xl transition"
                      >
                        Contact Buyer ({req.phone})
                      </a>
                    )}
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
