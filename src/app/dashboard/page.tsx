"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Building2, PhoneCall, Calendar, User, Eye, PlusCircle, 
  Trash2, Edit3, ClipboardList, Loader2, Bookmark, ShieldCheck, MessageCircle,
  X, CheckCircle2, FileText, Phone, Mail, Clock, BarChart3, Users, Send, ArrowUpRight, TrendingUp, DollarSign, UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface PropertyLead {
  id: number;
  buyerName: string;
  phone: string;
  email: string;
  date: string;
  message: string;
  status: "NEW" | "CONTACTED";
}

interface VisitRequest {
  id: number;
  visitorName: string;
  phone: string;
  visitDate: string;
  visitTime: string;
  peopleCount: number;
  status: "Confirmed" | "Pending Approval";
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const userRole = (session?.user as any)?.role || "BUYER";

  // Dashboard states
  const [myProperties, setMyProperties] = useState<any[]>([]);
  const [unlockedContacts, setUnlockedContacts] = useState<any[]>([]);
  
  // Property Lead & Visit Management Modal State
  const [selectedProperty, setSelectedProperty] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<"LEADS" | "VISITS" | "ANALYTICS">("LEADS");

  // General Callbacks & Leads Modal
  const [showAllLeadsModal, setShowAllLeadsModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);

  // Mock leads & visits state keyed by property ID
  const [propertyLeads, setPropertyLeads] = useState<Record<number, PropertyLead[]>>({});
  const [propertyVisits, setPropertyVisits] = useState<Record<number, VisitRequest[]>>({});

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    queueMicrotask(() => {
      // 1. Posted properties
      const storedProps = localStorage.getItem("posted_properties");
      let propsList: any[] = [];
      if (storedProps) {
        try {
          propsList = JSON.parse(storedProps);
          setMyProperties(propsList);
        } catch (e) {
          setMyProperties([]);
        }
      }

      // Generate realistic mock leads & site visit requests for user properties
      const mockLeads: Record<number, PropertyLead[]> = {};
      const mockVisits: Record<number, VisitRequest[]> = {};

      propsList.forEach((p, idx) => {
        mockLeads[p.id] = [
          {
            id: 101 + idx * 10,
            buyerName: "Rahul Sharma",
            phone: "+91 98250 12345",
            email: "rahul.sharma@gmail.com",
            date: "Today at 02:30 PM",
            message: `Interested in buying ${p.name}. Would like to discuss final pricing and possession timeline.`,
            status: "NEW"
          },
          {
            id: 102 + idx * 10,
            buyerName: "Pooja Patel",
            phone: "+91 97240 56789",
            email: "pooja.patel@yahoo.com",
            date: "Yesterday at 06:15 PM",
            message: `Inquired about floor plan and loan eligibility options for this property.`,
            status: "CONTACTED"
          }
        ];

        mockVisits[p.id] = [
          {
            id: 201 + idx * 10,
            visitorName: "Kishan Vekariya",
            phone: "+91 98980 99887",
            visitDate: "Sunday, 5th Aug 2026",
            visitTime: "11:00 AM",
            peopleCount: 3,
            status: "Confirmed"
          }
        ];
      });

      setPropertyLeads(mockLeads);
      setPropertyVisits(mockVisits);

      // 2. Unlocked builder contacts
      const savedContacts = localStorage.getItem("unlocked_contacts");
      if (savedContacts) {
        try {
          setUnlockedContacts(JSON.parse(savedContacts));
        } catch (e) {
          setUnlockedContacts([]);
        }
      }
    });
  }, [status, router]);

  const handleDeleteProperty = (id: number) => {
    if (!confirm("Are you sure you want to remove this property listing from EstateNest?")) return;
    const updated = myProperties.filter(p => p.id !== id);
    setMyProperties(updated);
    localStorage.setItem("posted_properties", JSON.stringify(updated));
  };

  const handleEditProperty = (id: number) => {
    router.push(`/post-property?editId=${id}`);
  };

  // Calculate totals across all properties
  const allLeadsList = Object.values(propertyLeads).flat();
  const allVisitsList = Object.values(propertyVisits).flat();

  if (status === "loading") {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 flex items-center justify-center text-slate-900 dark:text-white">
        <div className="text-center space-y-4">
          <Loader2 className="w-10 h-10 text-teal-600 dark:text-teal-400 animate-spin mx-auto" />
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold">Loading your workspace dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 text-slate-900 dark:text-white font-sans transition-colors duration-250">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* User Account Welcome Bar */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-xl font-black font-display shadow-lg shadow-teal-500/20">
              {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : "A"}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-display">
                  Welcome, {session?.user?.name || "Agent Partner"}
                </h1>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300">
                  {userRole === "AGENT" ? "Verified RERA Agent" : userRole}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold mt-0.5">
                {session?.user?.email} • Exclusive Broker Portal
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            {userRole === "BUYER" ? (
              <Link href="/requirements" className="w-full md:w-auto">
                <button className="w-full md:w-auto bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs py-3 px-5 rounded-xl shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer">
                  <FileText className="w-4 h-4" />
                  <span>Post Buyer Requirement</span>
                </button>
              </Link>
            ) : userRole === "AGENT" ? (
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <Link href="/requirements/board" className="w-full md:w-auto">
                  <button className="w-full md:w-auto bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg transition flex items-center justify-center space-x-1.5 cursor-pointer">
                    <ClipboardList className="w-4 h-4" />
                    <span>Requirements Board</span>
                  </button>
                </Link>
                <Link href="/crm" className="w-full md:w-auto">
                  <button className="w-full md:w-auto bg-slate-900 dark:bg-slate-800 hover:bg-teal-600 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg transition flex items-center justify-center space-x-1.5 cursor-pointer">
                    <TrendingUp className="w-4 h-4" />
                    <span>Agent Lead CRM</span>
                  </button>
                </Link>
                <Link href="/post-property" className="w-full md:w-auto">
                  <button className="w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg transition flex items-center justify-center space-x-1.5 cursor-pointer">
                    <PlusCircle className="w-4 h-4" />
                    <span>Post Mandate</span>
                  </button>
                </Link>
              </div>
            ) : (
              <Link href="/post-property" className="w-full md:w-auto">
                <button className="w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs py-3 px-5 rounded-xl shadow-lg transition flex items-center justify-center space-x-2 cursor-pointer">
                  <PlusCircle className="w-4 h-4" />
                  <span>Post Free Property Listing</span>
                </button>
              </Link>
            )}
          </div>
        </div>

        {/* AGENT DEDICATED QUICK ACTION HUB GRID */}
        {userRole === "AGENT" && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Agent Control Center</span>
                </span>
                <h3 className="font-black text-xl text-slate-900 dark:text-white font-display mt-0.5">
                  Agent Quick Actions & Broker Suite
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Option 1: Buyer Requirements Board */}
              <Link href="/requirements/board" className="group">
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl space-y-3 shadow-md hover:border-teal-500/80 transition-all group-hover:scale-[1.02] cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-slate-900 dark:text-white font-display flex items-center justify-between">
                      <span>1. Requirements Board</span>
                      <ArrowUpRight className="w-4 h-4 text-teal-600 group-hover:translate-x-0.5 transition-transform" />
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1 leading-relaxed">
                      Browse live buyer inquiries, claim leads, and connect buyers to builders.
                    </p>
                  </div>
                </div>
              </Link>

              {/* Option 2: Agent Lead CRM */}
              <Link href="/crm" className="group">
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl space-y-3 shadow-md hover:border-teal-500/80 transition-all group-hover:scale-[1.02] cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-slate-900 dark:text-white font-display flex items-center justify-between">
                      <span>2. Agent Lead CRM</span>
                      <ArrowUpRight className="w-4 h-4 text-blue-500 group-hover:translate-x-0.5 transition-transform" />
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1 leading-relaxed">
                      Manage buyer pipeline: New Inquiry → Contacted → Site Visit → Closed Deal.
                    </p>
                  </div>
                </div>
              </Link>

              {/* Option 3: Post Builder Mandate */}
              <Link href="/post-property" className="group">
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl space-y-3 shadow-md hover:border-orange-500/80 transition-all group-hover:scale-[1.02] cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                    <PlusCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-slate-900 dark:text-white font-display flex items-center justify-between">
                      <span>3. Post Builder Mandate</span>
                      <ArrowUpRight className="w-4 h-4 text-orange-500 group-hover:translate-x-0.5 transition-transform" />
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1 leading-relaxed">
                      Publish verified property listings on behalf of developers & sellers.
                    </p>
                  </div>
                </div>
              </Link>

              {/* Option 4: Commission Payout Tracker */}
              <Link href="/crm?tab=commissions" className="group">
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl space-y-3 shadow-md hover:border-emerald-500/80 transition-all group-hover:scale-[1.02] cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-slate-900 dark:text-white font-display flex items-center justify-between">
                      <span>4. Commissions Tracker</span>
                      <ArrowUpRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-0.5 transition-transform" />
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1 leading-relaxed">
                      Track deal earnings (1%-3%) and approved commission payouts.
                    </p>
                  </div>
                </div>
              </Link>

            </div>
          </div>
        )}

        {/* 3 TOP INTERACTIVE STAT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          {/* Card 1: Active Listings / Mandates */}
          <div 
            onClick={() => {
              const el = document.getElementById("my-listings-section");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl text-center space-y-2 shadow-xl hover:border-teal-500/60 dark:hover:border-teal-500/60 transition-all cursor-pointer group hover:scale-[1.02]"
          >
            <div className="flex items-center justify-center space-x-1.5">
              <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-widest font-black">
                {userRole === "BUYER" ? "Shortlisted Properties" : userRole === "AGENT" ? "Active Property Mandates" : "Active Published Listings"}
              </span>
            </div>
            <span className="text-4xl font-black text-slate-900 dark:text-white block font-display">{myProperties.length}</span>
            <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 flex items-center justify-center space-x-1 group-hover:underline">
              <span>View Mandates ({myProperties.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 2: Buyer Impressions */}
          <div 
            onClick={() => setShowAnalyticsModal(true)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl text-center space-y-2 shadow-xl hover:border-teal-500/60 dark:hover:border-teal-500/60 transition-all cursor-pointer group hover:scale-[1.02]"
          >
            <div className="flex items-center justify-center space-x-1.5">
              <Eye className="w-4 h-4 text-blue-500 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-widest font-black">
                Buyer Lead Impressions
              </span>
            </div>
            <span className="text-4xl font-black text-blue-600 dark:text-blue-400 block font-display">{myProperties.length * 148 + 32}</span>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center space-x-1 group-hover:text-blue-500">
              <span>View Traffic Analytics</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 3: Direct Lead Callbacks */}
          <div 
            onClick={() => {
              if (userRole === "AGENT") {
                router.push("/crm");
              } else {
                setShowAllLeadsModal(true);
              }
            }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl text-center space-y-2 shadow-xl hover:border-teal-500/60 dark:hover:border-teal-500/60 transition-all cursor-pointer group hover:scale-[1.02]"
          >
            <div className="flex items-center justify-center space-x-1.5">
              <PhoneCall className="w-4 h-4 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-widest font-black">
                Direct Lead Callbacks
              </span>
            </div>
            <span className="text-4xl font-black text-teal-600 dark:text-teal-400 block font-display">{allLeadsList.length}</span>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center space-x-1 group-hover:text-teal-600">
              <span>View All Buyer Contacts ({allLeadsList.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

        </div>

        {/* ROLE-SPECIFIC LISTINGS MANAGER SECTION */}
        {userRole === "BUYER" ? (
          /* BUYERS: Post Buyer Requirement & Saved Properties View */
          <div id="my-listings-section" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest flex items-center space-x-1">
                  <FileText className="w-4 h-4" />
                  <span>Buyer Property Requirement</span>
                </span>
                <h3 className="font-black text-xl text-slate-900 dark:text-white font-display mt-0.5">
                  My Posted House Requirements & Shortlists
                </h3>
              </div>
              <Link href="/requirements">
                <button className="py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow cursor-pointer flex items-center space-x-1.5">
                  <PlusCircle className="w-4 h-4" />
                  <span>+ Post New Requirement</span>
                </button>
              </Link>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl text-center space-y-3">
              <FileText className="w-10 h-10 text-teal-600 dark:text-teal-400 mx-auto" />
              <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-display">Tell Us What You Are Looking For</h4>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold max-w-md mx-auto leading-relaxed">
                As a buyer, submit your exact budget, preferred BHK, and locality in Ahmedabad or Gandhinagar. Verified sellers and builders will reach out directly.
              </p>
              <div className="pt-2">
                <Link href="/requirements">
                  <button className="py-3 px-6 bg-teal-600 hover:bg-teal-700 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg cursor-pointer">
                    Post Buyer Requirement
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* BUILDERS / AGENTS / ADMINS: Published Listings Manager */
          <div id="my-listings-section" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest flex items-center space-x-1">
                  <Building2 className="w-4 h-4" />
                  <span>{userRole === "AGENT" ? "My Agent Mandate Listings" : "My Builder Property Listings"}</span>
                </span>
                <h3 className="font-black text-xl text-slate-900 dark:text-white font-display mt-0.5">
                  Manage My Posted Properties
                </h3>
              </div>
              <span className="text-xs font-extrabold bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 px-3 py-1 rounded-full">
                {myProperties.length} Active Listings
              </span>
            </div>

            {myProperties.length === 0 ? (
              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-10 rounded-2xl text-center space-y-3">
                <Building2 className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold">You have not published any properties yet.</p>
                <Link href="/post-property" className="inline-block pt-2">
                  <button className="py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow cursor-pointer">
                    {userRole === "AGENT" ? "+ Create First Mandate Listing" : "+ Create First Property Listing"}
                  </button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {myProperties.map((p) => {
                  const leads = propertyLeads[p.id] || [];
                  const visits = propertyVisits[p.id] || [];
                  const newLeadsCount = leads.filter(l => l.status === "NEW").length;

                  return (
                    <div key={p.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 shadow-sm">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-14 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-900 shrink-0 border border-slate-200 dark:border-slate-800">
                          <Image 
                            src={p.images?.[0] || "https://www.addressbox.com/uploads/large/e548ccad-0dcf-49a4-ac71-af8f315892f3_large.jpg"} 
                            alt={p.name || "Property"} 
                            width={120} 
                            height={120} 
                            className="w-full h-full object-cover" 
                            unoptimized 
                          />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">{p.name}</h4>
                            {newLeadsCount > 0 && (
                              <span className="bg-rose-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full animate-pulse">
                                {newLeadsCount} NEW LEADS
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">
                            {p.locality}, {p.city} • <span className="text-teal-600 dark:text-teal-400 font-extrabold">₹ {p.price?.toLocaleString()}</span>
                          </p>
                          <div className="flex items-center space-x-3 text-[10px] font-bold text-slate-500 dark:text-slate-400 pt-0.5">
                            <span className="flex items-center space-x-1">
                              <Users className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                              <span>{leads.length} Buyers Contacted</span>
                            </span>
                            <span>•</span>
                            <span className="flex items-center space-x-1">
                              <Calendar className="w-3 h-3 text-blue-500" />
                              <span>{visits.length} Site Visits</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 self-end lg:self-auto">
                        <button
                          onClick={() => {
                            setSelectedProperty(p);
                            setActiveTab("LEADS");
                          }}
                          className="py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center space-x-1.5 cursor-pointer"
                        >
                          <BarChart3 className="w-4 h-4" />
                          <span>Manage Property ({leads.length} Leads)</span>
                        </button>

                        <Link href={`/property/${p.slug || p.id}`}>
                          <button 
                            className="p-2.5 text-slate-700 dark:text-slate-300 hover:text-teal-600 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl transition flex items-center space-x-1 text-xs font-bold cursor-pointer"
                            title="View Live Property Page"
                          >
                            <Eye className="w-4 h-4 text-teal-600" />
                            <span>View</span>
                          </button>
                        </Link>

                        <button 
                          onClick={() => handleEditProperty(p.id)}
                          className="p-2.5 text-slate-700 dark:text-slate-300 hover:text-blue-600 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl transition flex items-center space-x-1 text-xs font-bold cursor-pointer"
                          title="Edit Property Listing"
                        >
                          <Edit3 className="w-4 h-4 text-blue-500" />
                          <span>Edit</span>
                        </button>

                        <button 
                          onClick={() => handleDeleteProperty(p.id)}
                          className="p-2.5 text-rose-600 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 rounded-xl transition flex items-center space-x-1 text-xs font-bold cursor-pointer"
                          title="Delete Property Listing"
                        >
                          <Trash2 className="w-4 h-4 text-rose-500" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
