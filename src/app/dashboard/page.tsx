"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Building2, PhoneCall, Calendar, User, Eye, PlusCircle, 
  Trash2, Edit3, ClipboardList, Loader2, Bookmark, ShieldCheck, MessageCircle,
  X, CheckCircle2, FileText, Phone, Mail, Clock, BarChart3, Users, Send, ArrowUpRight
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
            buyerName: "Priya Patel",
            phone: "+91 90990 88776",
            email: "priya.p@yahoo.com",
            date: "Yesterday",
            message: "Looking for family residence. Is bank loan pre-approved for this property?",
            status: "CONTACTED"
          },
          {
            id: 103 + idx * 10,
            buyerName: "Amitabh Mehta",
            phone: "+91 98980 44321",
            email: "mehta.investments@outlook.com",
            date: "2 days ago",
            message: "Interested in outright purchase. Please share brochure and payment schedule.",
            status: "CONTACTED"
          }
        ];

        mockVisits[p.id] = [
          {
            id: 201 + idx * 10,
            visitorName: "Kunal Verma & Family",
            phone: "+91 98240 66554",
            visitDate: "Saturday, 05 Aug 2026",
            visitTime: "11:00 AM",
            peopleCount: 3,
            status: "Confirmed"
          },
          {
            id: 202 + idx * 10,
            visitorName: "Sonal Shah",
            phone: "+91 97120 33221",
            visitDate: "Sunday, 06 Aug 2026",
            visitTime: "04:30 PM",
            peopleCount: 2,
            status: "Pending Approval"
          }
        ];
      });

      setPropertyLeads(mockLeads);
      setPropertyVisits(mockVisits);

      // 2. Unlocked builder contacts for buyers
      const storedContacts = localStorage.getItem("unlocked_builder_contacts");
      const defaultContacts = [
        {
          id: 101,
          propertyName: "Shivalik Edge 4 BHK",
          builder: "Shivalik Group",
          repName: "Rajesh Patel (Sales Manager)",
          phone: "+91 98250 19283",
          locality: "Bopal, Ahmedabad",
          unlockedAt: "Today"
        },
        {
          id: 102,
          propertyName: "Adani Shantigram Luxury Flat",
          builder: "Adani Realty",
          repName: "Amit Shah (Senior Associate)",
          phone: "+91 98980 44321",
          locality: "Shantigram, Ahmedabad",
          unlockedAt: "Yesterday"
        }
      ];
      setUnlockedContacts(storedContacts ? JSON.parse(storedContacts) : defaultContacts);
    });
  }, [status, router]);

  const handleDeleteProperty = (id: number) => {
    if (confirm("Are you sure you want to remove this property listing?")) {
      const updated = myProperties.filter(p => p.id !== id);
      setMyProperties(updated);
      localStorage.setItem("posted_properties", JSON.stringify(updated));
      if (selectedProperty?.id === id) {
        setSelectedProperty(null);
      }
    }
  };

  const handleEditProperty = (id: number) => {
    router.push(`/post-property?editId=${id}`);
  };

  const toggleLeadStatus = (propId: number, leadId: number) => {
    setPropertyLeads(prev => ({
      ...prev,
      [propId]: (prev[propId] || []).map(l => 
        l.id === leadId ? { ...l, status: l.status === "NEW" ? "CONTACTED" : "NEW" } : l
      )
    }));
  };

  const toggleVisitStatus = (propId: number, visitId: number) => {
    setPropertyVisits(prev => ({
      ...prev,
      [propId]: (prev[propId] || []).map(v => 
        v.id === visitId ? { ...v, status: v.status === "Pending Approval" ? "Confirmed" : "Pending Approval" } : v
      )
    }));
  };

  if (status === "loading") {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 flex items-center justify-center text-slate-900 dark:text-white font-sans">
        <div className="text-center space-y-4">
          <Loader2 className="w-10 h-10 text-teal-600 dark:text-teal-400 animate-spin mx-auto" />
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold">Loading dashboard profile...</p>
        </div>
      </div>
    );
  }

  if (!session) return null;

  const role = (session.user as any)?.role || "BUYER";
  const displayName = session.user?.name || (role === "BUYER" ? "Rahul Sharma" : role === "BUILDER" ? "Adani Smart Realty" : role === "AGENT" ? "Kishore Patel" : "System Admin");

  // Calculate total leads across all properties
  const allLeadsList = Object.values(propertyLeads).flat();
  const totalBuyerImpressions = myProperties.length * 28 + 140;

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 text-slate-900 dark:text-white relative font-sans transition-colors duration-250">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        
        {/* Header Profile Dashboard */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 text-teal-600 dark:text-teal-400 rounded-2xl flex items-center justify-center font-extrabold text-xl shadow">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white font-display tracking-tight">
                Welcome back, {displayName}
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-bold flex items-center space-x-2 mt-1">
                <span className="bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase">
                  {role} ACCOUNT
                </span>
                <span>•</span>
                <span className="font-mono">{session.user?.email}</span>
              </p>
            </div>
          </div>
          
          <div className="flex space-x-3 self-end md:self-auto">
            <Link href="/post-property">
              <button className="py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center space-x-2 cursor-pointer">
                <PlusCircle className="w-4 h-4" />
                <span>Post Free Property</span>
              </button>
            </Link>
          </div>
        </div>

        {/* 3 CLICKABLE STAT COUNTER CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          {/* Card 1: ACTIVE PUBLISHED LISTINGS */}
          <div 
            onClick={() => {
              const elem = document.getElementById("my-listings-section");
              if (elem) elem.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl text-center space-y-2 shadow-xl hover:border-teal-500/60 dark:hover:border-teal-500/60 transition-all cursor-pointer group hover:scale-[1.02]"
          >
            <div className="flex items-center justify-center space-x-1.5">
              <Building2 className="w-4 h-4 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-widest font-black">
                Active Published Listings
              </span>
            </div>
            <span className="text-4xl font-black text-teal-600 dark:text-teal-400 block font-display">{myProperties.length}</span>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center space-x-1 group-hover:text-teal-600">
              <span>View & Manage Listings</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 2: TOTAL BUYER LEAD IMPRESSIONS */}
          <div 
            onClick={() => setShowAnalyticsModal(true)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl text-center space-y-2 shadow-xl hover:border-teal-500/60 dark:hover:border-teal-500/60 transition-all cursor-pointer group hover:scale-[1.02]"
          >
            <div className="flex items-center justify-center space-x-1.5">
              <BarChart3 className="w-4 h-4 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-widest font-black">
                Total Buyer Lead Impressions
              </span>
            </div>
            <span className="text-4xl font-black text-teal-600 dark:text-teal-400 block font-display">{totalBuyerImpressions}</span>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 flex items-center justify-center space-x-1 group-hover:text-teal-600">
              <span>View Analytics Report</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 3: DIRECT LEAD CALLBACKS */}
          <div 
            onClick={() => {
              if (myProperties.length > 0) {
                setSelectedProperty(myProperties[0]);
                setActiveTab("LEADS");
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

        {/* MY PUBLISHED PROPERTIES MANAGER SECTION */}
        <div id="my-listings-section" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest flex items-center space-x-1">
                <Building2 className="w-4 h-4" />
                <span>My Property Listings</span>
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
                <button className="py-2 px-4 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow cursor-pointer">
                  + Create First Property Listing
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
                      
                      {/* PRIMARY MANAGE PROPERTY BUTTON */}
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

        {/* UNLOCKED BUILDER CONTACTS FOR BUYERS */}
        {role === "BUYER" && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Direct Zero-Brokerage Access</span>
                </span>
                <h3 className="font-black text-xl text-slate-900 dark:text-white font-display mt-0.5">
                  Unlocked Builder & Developer Direct Contacts
                </h3>
              </div>
              <span className="text-xs font-extrabold bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800 px-3 py-1 rounded-full">
                {unlockedContacts.length} Builders Unlocked
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {unlockedContacts.map((contact) => (
                <div key={contact.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] uppercase font-black text-teal-600 dark:text-teal-400">{contact.builder}</span>
                        <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">{contact.propertyName}</h4>
                      </div>
                      <span className="text-[10px] text-slate-600 dark:text-slate-400 font-bold">Unlocked {contact.unlockedAt}</span>
                    </div>

                    <div className="mt-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400 text-[10px] font-bold uppercase">Sales Representative</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{contact.repName}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 dark:text-slate-400 text-[10px] font-bold uppercase">Direct Phone</span>
                        <span className="font-black text-teal-600 dark:text-teal-400 font-mono">{contact.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                      className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow flex items-center justify-center space-x-1.5"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Call Builder</span>
                    </a>
                    <a
                      href={`https://wa.me/${contact.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2.5 px-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow flex items-center justify-center space-x-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* MANAGE PROPERTY & BUYER LEADS DETAILED MODAL */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 font-sans">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-start sticky top-0 bg-white dark:bg-slate-900 z-10">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-12 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0">
                  <Image 
                    src={selectedProperty.images?.[0] || "https://www.addressbox.com/uploads/large/e548ccad-0dcf-49a4-ac71-af8f315892f3_large.jpg"} 
                    alt="Prop" 
                    width={100} 
                    height={100} 
                    className="w-full h-full object-cover" 
                    unoptimized 
                  />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black uppercase text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800 px-2 py-0.5 rounded">
                      Property Manager
                    </span>
                    <span className="text-[10px] font-extrabold text-slate-500">ID: #{selectedProperty.id}</span>
                  </div>
                  <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white font-display mt-0.5">
                    {selectedProperty.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">
                    {selectedProperty.locality}, {selectedProperty.city} • <span className="text-teal-600 dark:text-teal-400 font-black">₹ {selectedProperty.price?.toLocaleString()}</span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedProperty(null)}
                className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Navigation Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-6 pt-3 gap-2">
              <button
                onClick={() => setActiveTab("LEADS")}
                className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-t-xl transition border-b-2 cursor-pointer flex items-center space-x-2 ${
                  activeTab === "LEADS"
                    ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 border-teal-600 dark:border-teal-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-900 dark:hover:text-white border-transparent"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Buyers Contacted ({(propertyLeads[selectedProperty.id] || []).length})</span>
              </button>

              <button
                onClick={() => setActiveTab("VISITS")}
                className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-t-xl transition border-b-2 cursor-pointer flex items-center space-x-2 ${
                  activeTab === "VISITS"
                    ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 border-teal-600 dark:border-teal-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-900 dark:hover:text-white border-transparent"
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Site Visit Requests ({(propertyVisits[selectedProperty.id] || []).length})</span>
              </button>

              <button
                onClick={() => setActiveTab("ANALYTICS")}
                className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-t-xl transition border-b-2 cursor-pointer flex items-center space-x-2 ${
                  activeTab === "ANALYTICS"
                    ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 border-teal-600 dark:border-teal-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-900 dark:hover:text-white border-transparent"
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Listing Performance</span>
              </button>
            </div>

            {/* Modal Body Content */}
            <div className="p-6 space-y-6 flex-1">
              
              {/* TAB 1: BUYERS CONTACTED */}
              {activeTab === "LEADS" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">
                      Direct Buyer Leads & Inquiries
                    </h4>
                    <span className="text-xs text-slate-500 font-bold">
                      {(propertyLeads[selectedProperty.id] || []).length} Total Inquiries
                    </span>
                  </div>

                  {(propertyLeads[selectedProperty.id] || []).length === 0 ? (
                    <p className="text-xs text-slate-500 text-center py-8">No buyers have contacted for this listing yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {(propertyLeads[selectedProperty.id] || []).map((lead) => (
                        <div key={lead.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl space-y-3 shadow-sm">
                          <div className="flex justify-between items-start">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-teal-100 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-600 dark:text-teal-400 rounded-xl flex items-center justify-center font-black text-sm">
                                {lead.buyerName.charAt(0)}
                              </div>
                              <div>
                                <h5 className="font-extrabold text-sm text-slate-900 dark:text-white">{lead.buyerName}</h5>
                                <p className="text-[11px] text-slate-500 font-semibold">{lead.date}</p>
                              </div>
                            </div>

                            <button
                              onClick={() => toggleLeadStatus(selectedProperty.id, lead.id)}
                              className={`text-[9px] px-2.5 py-1 rounded-full font-black uppercase tracking-wider transition ${
                                lead.status === "NEW"
                                  ? "bg-rose-500 text-white animate-pulse"
                                  : "bg-emerald-500/10 text-emerald-600 border border-emerald-500/30"
                              }`}
                            >
                              {lead.status === "NEW" ? "NEW INQUIRY" : "CONTACTED"}
                            </button>
                          </div>

                          <p className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 font-medium">
                            "{lead.message}"
                          </p>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-200 dark:border-slate-800 text-xs">
                            <div className="flex items-center space-x-4">
                              <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{lead.phone}</span>
                              <span className="text-slate-500 font-medium">{lead.email}</span>
                            </div>

                            <div className="flex space-x-2">
                              <a
                                href={`tel:${lead.phone.replace(/\s+/g, '')}`}
                                className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] rounded-lg shadow flex items-center space-x-1"
                              >
                                <PhoneCall className="w-3 h-3" />
                                <span>Call Buyer</span>
                              </a>
                              <a
                                href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="py-1.5 px-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-[11px] rounded-lg shadow flex items-center space-x-1"
                              >
                                <MessageCircle className="w-3 h-3" />
                                <span>WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: SITE VISIT REQUESTS */}
              {activeTab === "VISITS" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">
                      Scheduled Site Visits
                    </h4>
                    <span className="text-xs text-slate-500 font-bold">
                      {(propertyVisits[selectedProperty.id] || []).length} Visit Bookings
                    </span>
                  </div>

                  {(propertyVisits[selectedProperty.id] || []).length === 0 ? (
                    <p className="text-xs text-slate-500 text-center py-8">No site visits requested yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {(propertyVisits[selectedProperty.id] || []).map((visit) => (
                        <div key={visit.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl space-y-3 shadow-sm">
                          <div className="flex justify-between items-start">
                            <div>
                              <h5 className="font-extrabold text-sm text-slate-900 dark:text-white">{visit.visitorName}</h5>
                              <p className="text-[11px] text-teal-600 dark:text-teal-400 font-extrabold mt-0.5">
                                Scheduled: {visit.visitDate} at {visit.visitTime} ({visit.peopleCount} Visitors)
                              </p>
                            </div>

                            <button
                              onClick={() => toggleVisitStatus(selectedProperty.id, visit.id)}
                              className={`text-[9px] px-2.5 py-1 rounded-full font-black uppercase tracking-wider transition ${
                                visit.status === "Confirmed"
                                  ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/30"
                                  : "bg-amber-500/10 text-amber-600 border border-amber-500/30"
                              }`}
                            >
                              {visit.status}
                            </button>
                          </div>

                          <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                            <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{visit.phone}</span>
                            <div className="flex space-x-2">
                              <a
                                href={`tel:${visit.phone.replace(/\s+/g, '')}`}
                                className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] rounded-lg shadow flex items-center space-x-1"
                              >
                                <PhoneCall className="w-3 h-3" />
                                <span>Call Visitor</span>
                              </a>
                              <a
                                href={`https://wa.me/${visit.phone.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noreferrer"
                                className="py-1.5 px-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-[11px] rounded-lg shadow flex items-center space-x-1"
                              >
                                <MessageCircle className="w-3 h-3" />
                                <span>WhatsApp Confirm</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: LISTING PERFORMANCE ANALYTICS */}
              {activeTab === "ANALYTICS" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl text-center">
                      <span className="text-[10px] text-slate-500 uppercase font-black tracking-wider block">Listing Views</span>
                      <span className="text-2xl font-black text-teal-600 dark:text-teal-400">342</span>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl text-center">
                      <span className="text-[10px] text-slate-500 uppercase font-black tracking-wider block">Buyers Contacted</span>
                      <span className="text-2xl font-black text-teal-600 dark:text-teal-400">
                        {(propertyLeads[selectedProperty.id] || []).length}
                      </span>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl text-center">
                      <span className="text-[10px] text-slate-500 uppercase font-black tracking-wider block">Site Visit Requests</span>
                      <span className="text-2xl font-black text-teal-600 dark:text-teal-400">
                        {(propertyVisits[selectedProperty.id] || []).length}
                      </span>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl text-center">
                      <span className="text-[10px] text-slate-500 uppercase font-black tracking-wider block">Brochure Downloads</span>
                      <span className="text-2xl font-black text-teal-600 dark:text-teal-400">14</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl space-y-3 text-xs">
                    <h5 className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
                      Listing Details & Official PDF Brochure
                    </h5>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-slate-500 text-[10px] uppercase font-bold block">RERA Registration ID</span>
                        <span className="font-bold text-slate-900 dark:text-white">{selectedProperty.reraId || "PR/GJ/AHMEDABAD/..."}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-[10px] uppercase font-bold block">PDF Brochure Status</span>
                        <span className="font-bold text-emerald-600">
                          {selectedProperty.brochurePdfUrl ? "Official PDF Attached" : "Standard EstateNest Layout"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-between items-center text-xs">
              <span className="text-slate-500 font-semibold">Zero-Brokerage Direct Owner Communication</span>
              <Button
                variant="outline"
                onClick={() => setSelectedProperty(null)}
                className="py-1.5 px-4 text-xs font-extrabold border-slate-300 dark:border-slate-800 cursor-pointer"
              >
                Close Manager
              </Button>
            </div>

          </div>
        </div>
      )}

      {/* GENERAL ANALYTICS REPORT MODAL */}
      {showAnalyticsModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 font-sans">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-2">
                <BarChart3 className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display">Buyer Lead Impressions Report</h3>
              </div>
              <button onClick={() => setShowAnalyticsModal(false)} className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 font-black uppercase">Total Buyer Impressions</span>
                <span className="text-3xl font-black text-teal-600 dark:text-teal-400 block mt-1">{totalBuyerImpressions}</span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 font-black uppercase">Total Direct Callbacks</span>
                <span className="text-3xl font-black text-teal-600 dark:text-teal-400 block mt-1">{allLeadsList.length}</span>
              </div>
            </div>

            <div className="bg-teal-50 dark:bg-teal-950/40 p-4 rounded-2xl border border-teal-200 dark:border-teal-800 text-xs font-semibold text-teal-900 dark:text-teal-300 leading-relaxed">
              ⚡ Your property listings are active in the EstateNest Ahmedabad & Gandhinagar search catalog. Buyers searching for your locality receive direct SMS and WhatsApp callback options.
            </div>

            <div className="flex justify-end">
              <Button onClick={() => setShowAnalyticsModal(false)} variant="outline" className="text-xs font-bold">
                Close Report
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ALL LEADS OVERVIEW MODAL */}
      {showAllLeadsModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 font-sans">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full p-6 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-2">
                <PhoneCall className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display">Direct Lead Callbacks ({allLeadsList.length})</h3>
              </div>
              <button onClick={() => setShowAllLeadsModal(false)} className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-full bg-slate-100 dark:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>

            {allLeadsList.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">No buyer callback leads received yet.</p>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {allLeadsList.map((lead) => (
                  <div key={lead.id} className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-extrabold text-slate-900 dark:text-white text-sm">{lead.buyerName}</h5>
                        <p className="text-[10px] text-teal-600 font-mono font-bold">{lead.phone} • {lead.email}</p>
                      </div>
                      <span className="text-[9px] bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 px-2 py-0.5 rounded font-black uppercase">
                        {lead.status}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 font-medium">
                      "{lead.message}"
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end">
              <Button onClick={() => setShowAllLeadsModal(false)} variant="outline" className="text-xs font-bold">
                Close Inquiries
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
