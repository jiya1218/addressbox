"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { 
  Building2, PhoneCall, Calendar, User, Eye, PlusCircle, 
  Trash2, Edit3, ClipboardList, Loader2, Bookmark, ShieldCheck, MessageCircle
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
      if (storedProps) {
        try {
          const parsed = JSON.parse(storedProps);
          setMyProperties(parsed);
        } catch (e) {
          setMyProperties([]);
        }
      }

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
    if (confirm("Are you sure you want to remove this property listing?")) {
      const updated = myProperties.filter(p => p.id !== id);
      setMyProperties(updated);
      localStorage.setItem("posted_properties", JSON.stringify(updated));
    }
  };

  const handleEditProperty = (id: number) => {
    router.push(`/post-property?editId=${id}`);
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

        {/* MY PUBLISHED PROPERTIES MANAGER SECTION */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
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
              {myProperties.length} Properties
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
              {myProperties.map((p) => (
                <div key={p.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-12 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-900 shrink-0 border border-slate-200 dark:border-slate-800">
                      <Image 
                        src={p.images?.[0] || "https://www.addressbox.com/uploads/large/e548ccad-0dcf-49a4-ac71-af8f315892f3_large.jpg"} 
                        alt={p.name || "Property"} 
                        width={120} 
                        height={120} 
                        className="w-full h-full object-cover" 
                        unoptimized 
                      />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">{p.name}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-bold mt-0.5">
                        {p.locality}, {p.city} • <span className="text-teal-600 dark:text-teal-400 font-extrabold">₹ {p.price?.toLocaleString()}</span>
                      </p>
                      {p.contactPerson && (
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-semibold">
                          Contact: {p.contactPerson} ({p.contactPhone})
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 self-end sm:self-auto">
                    <Link href={`/property/${p.slug || p.id}`}>
                      <button 
                        className="p-2.5 text-slate-700 dark:text-slate-300 hover:text-teal-600 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl transition flex items-center space-x-1 text-xs font-bold cursor-pointer"
                        title="View Property Page"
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
              ))}
            </div>
          )}
        </div>

        {/* BUYER / DIRECT CONTACTS PANEL */}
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

          </div>

        ) : (
          
          /* SELLER / BUILDER / AGENT DASHBOARD VIEW */
          <div className="space-y-8">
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
          </div>

        )}

      </div>
    </div>
  );
}
