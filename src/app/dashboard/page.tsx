"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Building2, PhoneCall, Calendar, User, Eye, PlusCircle, 
  Trash2, ClipboardList, Loader2, Bookmark, ShieldCheck, MessageCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Dashboard states
  const [myProperties, setMyProperties] = useState<any[]>([]);
  const [callbacks, setCallbacks] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [unlockedContacts, setUnlockedContacts] = useState<any[]>([]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    queueMicrotask(() => {
      // 1. Posted properties
      const storedProps = localStorage.getItem("posted_properties");
      setMyProperties(storedProps ? JSON.parse(storedProps) : []);

      // 2. Unlocked builder contacts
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

      // 3. Callback requests for sellers
      setCallbacks([
        { id: 1, name: "Amit Patel", phone: "+91 98250 12345", property: "Shivalik Parkview 3 BHK", date: "2026-07-23" },
        { id: 2, name: "Pooja Shah", phone: "+91 90990 54321", property: "GIFT City Tech Tower", date: "2026-07-22" }
      ]);

      // 4. Appointments
      setAppointments([
        { id: 1, builder: "Adani Realty", property: "Adani Shantigram Flat", time: "2026-07-25 at 11:00 AM", status: "Confirmed" },
        { id: 2, builder: "Shilp Group", property: "Shilp Ananta Shop", time: "2026-07-28 at 03:30 PM", status: "Pending approval" }
      ]);
    });
  }, [status, router]);

  const handleDeleteProperty = (id: number) => {
    if (confirm("Are you sure you want to delete this listing?")) {
      const updated = myProperties.filter(p => p.id !== id);
      setMyProperties(updated);
      localStorage.setItem("posted_properties", JSON.stringify(updated));
    }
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
              <h1 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-slate-900 dark:text-white font-display tracking-tight">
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
              <button className="py-2.5 px-4 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow transition flex items-center space-x-2">
                <PlusCircle className="w-4 h-4" />
                <span>Post Free Property</span>
              </button>
            </Link>
          </div>
        </div>

        {/* BUYER DASHBOARD VIEW */}
        {role === "BUYER" ? (
          
          <div className="space-y-8">
            
            {/* Unlocked Builder Contacts Panel */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400 uppercase tracking-widest flex items-center space-x-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Direct Zero-Brokerage Access</span>
                  </span>
                  <h3 className="font-black text-xl text-slate-900 dark:text-slate-900 dark:text-white font-display mt-0.5">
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
                          <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-slate-900 dark:text-white">{contact.propertyName}</h4>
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

            {/* Bookmarks & Appointments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Bookmarks Section */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                <h3 className="font-black text-lg text-slate-900 dark:text-slate-900 dark:text-white font-display flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <Bookmark className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  <span>My Saved Properties</span>
                </h3>
                
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl text-center text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold space-y-3">
                  <p>No saved bookmarks yet.</p>
                  <Link href="/search">
                    <button className="py-2 px-4 bg-teal-600 text-white font-extrabold text-xs rounded-xl shadow">Explore Properties to Bookmark</button>
                  </Link>
                </div>
              </div>

              {/* Scheduled Appointments Section */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                <h3 className="font-black text-lg text-slate-900 dark:text-slate-900 dark:text-white font-display flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <Calendar className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  <span>Site Visit & Call Appointments</span>
                </h3>

                <div className="space-y-4">
                  {appointments.map((appt) => (
                    <div key={appt.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex justify-between items-center shadow-sm">
                      <div>
                        <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-slate-900 dark:text-white">{appt.property}</h4>
                        <p className="text-[10px] text-slate-600 dark:text-slate-400 font-bold mt-1">Developer: {appt.builder}</p>
                        <p className="text-[10px] text-slate-600 dark:text-slate-400 font-bold mt-0.5">Scheduled: {appt.time}</p>
                      </div>
                      <div>
                        <span className={`text-[9px] px-2.5 py-1 rounded-full font-black uppercase tracking-wider ${
                          appt.status === "Confirmed" 
                            ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800" 
                            : "bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                        }`}>
                          {appt.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        ) : (
          
          /* SELLER / BUILDER / AGENT DASHBOARD VIEW */
          <div className="space-y-8">
            
            {/* Stat Counters Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl text-center space-y-1 shadow-lg">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-widest font-black">Active Published Listings</span>
                <span className="text-3xl font-black text-teal-600 dark:text-teal-400 block">{myProperties.length}</span>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl text-center space-y-1 shadow-lg">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-widest font-black">Total Buyer Lead Impressions</span>
                <span className="text-3xl font-black text-teal-600 dark:text-teal-400 block">{myProperties.length * 28 + 140}</span>
              </div>
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl text-center space-y-1 shadow-lg">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-widest font-black">Direct Lead Callbacks</span>
                <span className="text-3xl font-black text-teal-600 dark:text-teal-400 block">{callbacks.length}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Listings Manager panel */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
                <h3 className="font-black text-lg text-slate-900 dark:text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3">My Published Listings</h3>
                
                {myProperties.length === 0 ? (
                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-12 rounded-2xl text-center space-y-3">
                    <Building2 className="w-8 h-8 text-slate-600 dark:text-slate-400 dark:text-slate-600 mx-auto" />
                    <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold">You have not published any properties yet.</p>
                    <Link href="/post-property" className="inline-block pt-2">
                      <button className="py-2 px-4 bg-teal-600 text-white font-extrabold text-xs rounded-xl shadow">Create First Free Listing</button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {myProperties.map((p) => (
                      <div key={p.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
                        <div className="flex items-center space-x-3.5">
                          <div className="w-14 h-10 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-900 shrink-0">
                            <Image src={p.images?.[0] || "https://www.addressbox.com/uploads/large/e548ccad-0dcf-49a4-ac71-af8f315892f3_large.jpg"} alt="Prop" width={100} height={100} className="w-full h-full object-cover" unoptimized />
                          </div>
                          <div>
                            <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-slate-900 dark:text-white">{p.name}</h4>
                            <p className="text-[10px] text-slate-600 dark:text-slate-400 font-semibold">{p.locality}, {p.city} • ₹ {p.price?.toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <button 
                            onClick={() => router.push(`/property/${p.id}`)}
                            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg transition"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteProperty(p.id)}
                            className="p-2 text-rose-600 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-lg transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Callback Requests Leads panel */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl h-fit">
                <h3 className="font-black text-lg text-slate-900 dark:text-slate-900 dark:text-white font-display border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center space-x-2">
                  <PhoneCall className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  <span>Buyer Lead Requests</span>
                </h3>

                <div className="space-y-4">
                  {callbacks.map((lead) => (
                    <div key={lead.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-xl space-y-2 shadow-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-slate-900 dark:text-white">{lead.name}</h4>
                          <p className="text-[10px] text-teal-600 dark:text-teal-400 font-mono font-bold">{lead.phone}</p>
                        </div>
                        <span className="text-[9px] bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 px-2 py-0.5 rounded font-black">NEW LEAD</span>
                      </div>
                      <div className="border-t border-slate-200 dark:border-slate-800 pt-2 text-[10px] text-slate-600 dark:text-slate-400 font-bold">
                        Property Requested: <span className="text-slate-900 dark:text-white font-extrabold">{lead.property}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        )}

      </div>
    </div>
  );
}
