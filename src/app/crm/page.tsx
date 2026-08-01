"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { 
  User, Phone, Mail, Award, CheckCircle, Clock, Calendar, MessageSquare, 
  AlertCircle, TrendingUp, Plus, Building2, ShieldCheck, DollarSign, Send, ArrowRight, FileText, CheckCircle2, UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface Lead {
  id: number;
  name: string;
  phone: string;
  email: string;
  property: string;
  status: "New" | "Contacted" | "Scheduled" | "Closed";
  priority: "HOT" | "WARM" | "COLD";
  commission: number;
  notes: string;
  assignedAgent?: string;
  assignedDate?: string;
}

export default function CrmPage() {
  const { data: session } = useSession();
  const agentName = session?.user?.name || "RERA Channel Partner";

  const [leads, setLeads] = useState<Lead[]>([
    { id: 1, name: "Amit Shah (Buyer)", phone: "+91 98980 12345", email: "amit.shah@gmail.com", property: "Shaligram 3 BHK Bopal", status: "Scheduled", priority: "HOT", commission: 85000, notes: "Site visit booked for this Sunday. Highly interested.", assignedAgent: agentName, assignedDate: "Today" },
    { id: 2, name: "Pooja Patel (Buyer)", phone: "+91 97240 56789", email: "pooja.patel@yahoo.com", property: "Sun Sky Villas Gota", status: "Contacted", priority: "WARM", commission: 180000, notes: "Shared brochures. Awaiting feedback on carpet area options.", assignedAgent: agentName, assignedDate: "Yesterday" },
    { id: 3, name: "Rajesh Mehta (Investor)", phone: "+91 96011 98765", email: "rajesh.mehta@hotmail.com", property: "GIFT City Office Space", status: "New", priority: "COLD", commission: 250000, notes: "Left callback message. Inquired via web form.", assignedAgent: agentName, assignedDate: "2 days ago" },
    { id: 4, name: "Vikram Rathod (Buyer)", phone: "+91 94250 43210", email: "vikram.rathod@outlook.com", property: "Bopal Residency 2 BHK", status: "Closed", priority: "HOT", commission: 55000, notes: "Deal closed. Advance token deposit verified.", assignedAgent: agentName, assignedDate: "Last week" }
  ]);

  const [mandateListings, setMandateListings] = useState<any[]>([
    { id: 101, name: "Shaligram 3 BHK Bopal", developer: "Adani Realty", price: "₹ 85.00 Lac", locality: "Bopal, Ahmedabad", status: "Active Mandate", leadsCount: 4, commissionPct: "2.0%" },
    { id: 102, name: "Sun Sky Luxury Villas", developer: "Sun Builders", price: "₹ 1.85 Cr", locality: "Gota, Ahmedabad", status: "Active Mandate", leadsCount: 7, commissionPct: "2.5%" },
    { id: 103, name: "GIFT City Commercial Tower", developer: "GIFT Infra", price: "₹ 2.50 Cr", locality: "GIFT City, Gandhinagar", status: "Active Mandate", leadsCount: 2, commissionPct: "3.0%" }
  ]);

  const [activeTab, setActiveTab] = useState<"pipeline" | "mandates" | "commissions" | "campaigns">("pipeline");
  const [newNoteText, setNewNoteText] = useState<Record<number, string>>({});
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [justSavedLead, setJustSavedLead] = useState<string | null>(null);

  // Load agent's posted properties from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedProps = localStorage.getItem("posted_properties");
      if (storedProps) {
        try {
          const parsed = JSON.parse(storedProps);
          if (parsed && parsed.length > 0) {
            setMandateListings(prev => [...parsed, ...prev]);
          }
        } catch (e) {}
      }
    }
  }, []);

  // New Lead form inputs
  const [newLeadName, setNewLeadName] = useState("");
  const [newLeadPhone, setNewLeadPhone] = useState("");
  const [newLeadEmail, setNewLeadEmail] = useState("");
  const [newLeadProp, setNewLeadProp] = useState("");
  const [newLeadComm, setNewLeadComm] = useState("50000");

  const handleAddLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName || !newLeadPhone) return;

    const created: Lead = {
      id: Date.now(),
      name: newLeadName,
      phone: newLeadPhone,
      email: newLeadEmail || `${newLeadName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      property: newLeadProp || "3 BHK Residential Apartment",
      status: "New",
      priority: "HOT",
      commission: Number(newLeadComm) || 50000,
      notes: `Assigned to ${agentName}. Initial requirement logged.`,
      assignedAgent: agentName,
      assignedDate: "Just now"
    };

    setLeads([created, ...leads]);
    setJustSavedLead(newLeadName);
    setShowAddLeadModal(false);
    
    // Clear inputs
    setNewLeadName("");
    setNewLeadPhone("");
    setNewLeadEmail("");
    setNewLeadProp("");
    setNewLeadComm("50000");

    setTimeout(() => {
      setJustSavedLead(null);
    }, 5000);
  };

  const updateStatus = (id: number, status: Lead["status"]) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  };

  const handleAddNote = (id: number) => {
    const text = newNoteText[id] || "";
    if (!text.trim()) return;

    setLeads(prev => prev.map(l => {
      if (l.id === id) {
        return { ...l, notes: `${l.notes}\n- ${text}` };
      }
      return l;
    }));
    setNewNoteText(prev => ({ ...prev, [id]: "" }));
  };

  const columns: { title: string; key: Lead["status"]; color: string }[] = [
    { title: "New Inquiries", key: "New", color: "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900" },
    { title: "Contacted", key: "Contacted", color: "border-amber-200 dark:border-amber-800/40 bg-amber-50/40 dark:bg-amber-950/20" },
    { title: "Site Visit Scheduled", key: "Scheduled", color: "border-blue-200 dark:border-blue-800/40 bg-blue-50/40 dark:bg-blue-950/20" },
    { title: "Deal Closed (Won)", key: "Closed", color: "border-emerald-200 dark:border-emerald-800/40 bg-emerald-50/40 dark:bg-emerald-950/20" }
  ];

  const totalCommissions = leads.filter(l => l.status === "Closed").reduce((sum, l) => sum + l.commission, 0);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 text-slate-900 dark:text-white relative font-sans transition-colors duration-250">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-teal-600 dark:text-teal-400 font-extrabold text-xs uppercase tracking-widest px-3 py-1 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-full inline-block">
              Broker & Agent Workspace (Buyer & Builder Portal)
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-2 font-display">
              Broker & Agent CRM
            </h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/post-property">
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-md transition flex items-center space-x-1.5 cursor-pointer">
                <Plus className="w-4 h-4" />
                <span>Post Builder Mandate</span>
              </button>
            </Link>

            <button
              onClick={() => setShowAddLeadModal(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-md transition flex items-center space-x-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Buyer Lead</span>
            </button>

            <div className="flex items-center space-x-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-xl shadow-sm">
              {[
                { id: "pipeline", label: "Buyer Pipeline" },
                { id: "mandates", label: "Builder Mandates" },
                { id: "commissions", label: "Commissions" },
                { id: "campaigns", label: "Campaigns" }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3.5 py-2 text-xs font-black rounded-lg uppercase tracking-wider transition cursor-pointer ${
                    activeTab === tab.id ? "bg-teal-600 text-white shadow" : "text-slate-700 dark:text-slate-300 hover:text-teal-600"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* JUST SAVED LEAD CONFIRMATION ALERT */}
        {justSavedLead && (
          <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 p-4 rounded-2xl flex items-center justify-between text-emerald-800 dark:text-emerald-300 text-xs font-extrabold animate-in fade-in slide-in-from-top-4">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>
                Success! <span className="font-black text-slate-900 dark:text-white">{justSavedLead}</span> is now assigned exclusively to <span className="font-black text-slate-900 dark:text-white">{agentName}</span> as your client lead.
              </span>
            </div>
            <span className="text-[10px] uppercase font-black tracking-wider bg-emerald-600 text-white px-2.5 py-1 rounded-full">
              Agent Assigned
            </span>
          </div>
        )}

        {/* DUAL AGENT CAPABILITIES OVERVIEW BANNER */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white uppercase tracking-wider">
              Agent Dual Portal: Buyer & Builder Operations
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-semibold">
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl space-y-1.5">
              <span className="font-extrabold text-slate-900 dark:text-white block text-sm flex items-center space-x-1.5">
                <Building2 className="w-4 h-4 text-orange-500" />
                <span>1. Builder Mandates</span>
              </span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                List & manage properties on behalf of builders, developers & property sellers with zero hassle.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl space-y-1.5">
              <span className="font-extrabold text-slate-900 dark:text-white block text-sm flex items-center space-x-1.5">
                <TrendingUp className="w-4 h-4 text-teal-600" />
                <span>2. Buyer Lead Pipeline</span>
              </span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                Manage house hunter leads across stages: New Inquiry → Contacted → Site Visit → Closed Deal.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl space-y-1.5">
              <span className="font-extrabold text-slate-900 dark:text-white block text-sm flex items-center space-x-1.5">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <span>3. Deal Commissions</span>
              </span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                Track deal commissions (1%-3%), pending payout approvals, and closed earnings.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl space-y-1.5">
              <span className="font-extrabold text-slate-900 dark:text-white block text-sm flex items-center space-x-1.5">
                <Send className="w-4 h-4 text-purple-600" />
                <span>4. Broadcast Campaigns</span>
              </span>
              <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                Broadcast WhatsApp messages, PDF brochures, and deal offers directly to buyers & builders.
              </p>
            </div>
          </div>
        </div>

        {/* TAB 1: BUYER PIPELINE KANBAN COLUMNS */}
        {activeTab === "pipeline" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
            {columns.map(col => {
              const colLeads = leads.filter(l => l.status === col.key);
              return (
                <div key={col.key} className={`border rounded-3xl p-5 flex flex-col space-y-4 shadow-sm ${col.color}`}>
                  <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
                    <h3 className="font-extrabold text-xs sm:text-sm tracking-tight text-slate-900 dark:text-white uppercase">{col.title}</h3>
                    <span className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-[11px] px-2.5 py-0.5 rounded-full font-black">
                      {colLeads.length}
                    </span>
                  </div>

                  <div className="space-y-4 flex-1 overflow-y-auto max-h-[550px] pr-1">
                    {colLeads.map(lead => (
                      <div key={lead.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl space-y-3 shadow-md relative group hover:border-teal-500 transition">
                        
                        {/* Priority & Assigned Agent Badges */}
                        <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                          <span className="text-[10px] font-extrabold text-teal-600 dark:text-teal-400 flex items-center space-x-1">
                            <UserCheck className="w-3.5 h-3.5" />
                            <span>Agent: {lead.assignedAgent || agentName}</span>
                          </span>
                          <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${
                            lead.priority === "HOT" 
                              ? "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400" 
                              : lead.priority === "WARM" 
                              ? "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400" 
                              : "bg-blue-500/10 border-blue-500/30 text-blue-600 dark:text-blue-400"
                          }`}>
                            {lead.priority}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{lead.name}</h4>
                          <span className="text-xs text-teal-600 dark:text-teal-400 font-bold block">{lead.property}</span>
                        </div>

                        {/* Contacts details & WhatsApp Intro */}
                        <div className="space-y-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1.5">
                              <Phone className="w-3.5 h-3.5 text-slate-500" />
                              <span>{lead.phone}</span>
                            </div>
                            <a
                              href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${lead.name}, I am ${agentName}, your assigned RERA Channel Partner on EstateNest. I have shortlisted properties matching your requirement for ${lead.property}!`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 px-2 py-0.5 rounded-lg font-black flex items-center space-x-1"
                              title="Send Welcome Intro to Client"
                            >
                              <span>WhatsApp Intro</span>
                            </a>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <Mail className="w-3.5 h-3.5 text-slate-500" />
                            <span className="truncate">{lead.email}</span>
                          </div>
                        </div>

                        {/* Notes */}
                        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl space-y-1">
                          <span className="text-[10px] text-slate-700 dark:text-slate-300 font-black uppercase tracking-wider block">Agent Notes & Activity</span>
                          <p className="text-xs text-slate-800 dark:text-slate-200 font-medium leading-normal whitespace-pre-line">{lead.notes}</p>
                        </div>

                        {/* Add Note inputs */}
                        <div className="flex items-center space-x-2 pt-1">
                          <input
                            type="text"
                            placeholder="Add memo..."
                            value={newNoteText[lead.id] || ""}
                            onChange={(e) => setNewNoteText({ ...newNoteText, [lead.id]: e.target.value })}
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white font-semibold rounded-lg px-2.5 py-1.5 outline-none focus:border-teal-600"
                          />
                          <button
                            onClick={() => handleAddNote(lead.id)}
                            className="bg-teal-600 hover:bg-teal-700 p-2 rounded-lg text-white cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Status controllers buttons */}
                        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5">
                          {lead.status !== "New" && (
                            <button
                              onClick={() => updateStatus(lead.id, "New")}
                              className="text-[10px] font-black uppercase text-slate-700 dark:text-slate-300 hover:text-teal-600"
                            >
                              New
                            </button>
                          )}
                          {lead.status !== "Contacted" && (
                            <button
                              onClick={() => updateStatus(lead.id, "Contacted")}
                              className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400 hover:underline"
                            >
                              Contact
                            </button>
                          )}
                          {lead.status !== "Scheduled" && (
                            <button
                              onClick={() => updateStatus(lead.id, "Scheduled")}
                              className="text-[10px] font-black uppercase text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              Schedule
                            </button>
                          )}
                          {lead.status !== "Closed" && (
                            <button
                              onClick={() => updateStatus(lead.id, "Closed")}
                              className="text-[10px] font-black uppercase text-emerald-600 dark:text-emerald-400 hover:underline"
                            >
                              Close
                            </button>
                          )}
                        </div>

                      </div>
                    ))}

                    {colLeads.length === 0 && (
                      <div className="text-center py-10 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 text-xs font-semibold">
                        No leads in column
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: BUILDER & SELLER MANDATES LIST */}
        {activeTab === "mandates" && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="font-black text-xl text-slate-900 dark:text-white font-display uppercase tracking-wider">
                  BUILDER & SELLER MANDATE LISTINGS
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs font-semibold mt-1">
                  Manage properties listed on behalf of builders & property owners with commission tracking
                </p>
              </div>
              
              <Link href="/post-property">
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl shadow transition flex items-center space-x-1.5 cursor-pointer">
                  <Plus className="w-4 h-4" />
                  <span>+ Post New Mandate Property</span>
                </button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mandateListings.map(item => (
                <div key={item.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl space-y-3 shadow-md hover:border-teal-500 transition">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-black uppercase text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 px-2.5 py-0.5 rounded-full">
                      {item.status || "Active Mandate"}
                    </span>
                    <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                      Comm: {item.commissionPct || "2.5%"}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-black text-base text-slate-900 dark:text-white font-display">{item.name}</h4>
                    <span className="text-xs text-slate-600 dark:text-slate-400 font-bold block mt-0.5">{item.developer} • {item.locality}</span>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-800 text-xs font-bold">
                    <span className="text-orange-600 dark:text-orange-400 font-black text-sm">{item.price}</span>
                    <span className="text-slate-600 dark:text-slate-400">{item.leadsCount || 4} Interested Buyers</span>
                  </div>

                  <div className="pt-2 flex space-x-2">
                    <Link href={`/post-property?editId=${item.id}`} className="w-full">
                      <button className="w-full py-2 bg-slate-900 dark:bg-slate-800 hover:bg-teal-600 text-white text-xs font-extrabold rounded-xl transition">
                        Edit Mandate
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: AGENT COMMISSIONS PAYOUT TRACKER */}
        {activeTab === "commissions" && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="font-black text-xl text-slate-900 dark:text-white font-display uppercase tracking-wider">
                  COMMISSION PAYOUT DASHBOARD
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs font-semibold mt-1">
                  Summary of broker earnings matching closed property transactions
                </p>
              </div>
              
              <div className="text-left sm:text-right bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 p-3 rounded-2xl">
                <span className="text-[10px] text-slate-600 dark:text-slate-400 block uppercase tracking-wider font-extrabold">TOTAL EARNED</span>
                <span className="text-emerald-600 dark:text-emerald-400 text-2xl sm:text-3xl font-black font-display">
                  ₹ {totalCommissions.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            {/* Commissions List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm font-semibold">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white uppercase tracking-wider text-xs font-black bg-slate-100 dark:bg-slate-800/60">
                    <th className="py-3.5 px-4 rounded-l-xl">CLIENT NAME</th>
                    <th className="py-3.5 px-4">PROPERTY ADDRESS</th>
                    <th className="py-3.5 px-4">LEAD QUALIFICATION</th>
                    <th className="py-3.5 px-4 text-right rounded-r-xl">COMMISSION VALUE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-bold">
                  {leads.map(lead => (
                    <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                      <td className="py-4 px-4 font-black text-slate-900 dark:text-white text-sm">{lead.name}</td>
                      <td className="py-4 px-4 text-slate-700 dark:text-slate-300">{lead.property}</td>
                      <td className="py-4 px-4">
                        <span className={`text-xs font-black px-3 py-1 rounded-full border ${
                          lead.status === "Closed" 
                            ? "bg-emerald-100 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300" 
                            : "bg-amber-100 dark:bg-amber-950/80 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300"
                        }`}>
                          {lead.status === "Closed" ? "PAYMENT APPROVED" : "PENDING CLOSURE"}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right font-black text-emerald-600 dark:text-emerald-400 text-base">
                        ₹ {lead.commission.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* TAB 4: MARKETING CAMPAIGNS LOGGING PANEL */}
        {activeTab === "campaigns" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white font-display uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">SMS & Email Campaigns</h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs font-semibold">Broadcast property listings and PDF brochures to your buyer database.</p>
              
              <form onSubmit={(e) => { e.preventDefault(); alert("Campaign broadcasted to your buyer database!"); }} className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <label className="block text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">Campaign Target</label>
                  <select className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl py-3 px-4 outline-none focus:border-teal-600 cursor-pointer text-xs sm:text-sm font-semibold">
                    <option>All Inquired Leads (Cold + Warm)</option>
                    <option>Hot leads seeking 3 BHK Bopal</option>
                    <option>Investors seeking GIFT City commercial office</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">SMS / WhatsApp Broadcast Text</label>
                  <textarea rows={4} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-teal-600 text-xs sm:text-sm font-semibold placeholder:text-slate-400 resize-none font-sans" placeholder="Enter message text... e.g. Special festive discount on 3 BHK Luxury Apartments in Bopal!"></textarea>
                </div>
                <Button type="submit" variant="primary" className="w-full py-3 text-xs uppercase font-extrabold tracking-wider">
                  Launch Campaign Broadcast
                </Button>
              </form>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white font-display uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">Campaign Performance</h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block uppercase font-bold tracking-wider">Emails Sent</span>
                  <span className="text-slate-900 dark:text-white text-xl font-black block mt-1">1,245</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block uppercase font-bold tracking-wider">SMS Delivered</span>
                  <span className="text-slate-900 dark:text-white text-xl font-black block mt-1">450</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block uppercase font-bold tracking-wider">CTR Conversion</span>
                  <span className="text-teal-600 dark:text-teal-400 text-xl font-black block mt-1">4.2 %</span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl">
                  <span className="text-[10px] text-slate-600 dark:text-slate-400 block uppercase font-bold tracking-wider">Total Inquiries</span>
                  <span className="text-emerald-600 dark:text-emerald-400 text-xl font-black block mt-1">18</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Modal to Add New Client Lead */}
      {showAddLeadModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white uppercase font-display">Add & Assign New Client Lead</h3>
                <span className="text-[11px] text-teal-600 dark:text-teal-400 font-bold block">Assigned Advisor: {agentName}</span>
              </div>
              <button onClick={() => setShowAddLeadModal(false)} className="text-slate-500 hover:text-slate-900 dark:hover:text-white font-black text-lg">✕</button>
            </div>

            <form onSubmit={handleAddLeadSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Client Full Name *</label>
                <input
                  type="text"
                  required
                  value={newLeadName}
                  onChange={(e) => setNewLeadName(e.target.value)}
                  placeholder="e.g. Hardik Patel"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-semibold rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={newLeadPhone}
                  onChange={(e) => setNewLeadPhone(e.target.value)}
                  placeholder="+91 98250 12345"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-semibold rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Email Address</label>
                <input
                  type="email"
                  value={newLeadEmail}
                  onChange={(e) => setNewLeadEmail(e.target.value)}
                  placeholder="client@example.com"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-semibold rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Interested Property / Requirement</label>
                <input
                  type="text"
                  value={newLeadProp}
                  onChange={(e) => setNewLeadProp(e.target.value)}
                  placeholder="e.g. 3 BHK Bopal Apartment"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-semibold rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Expected Commission (INR)</label>
                <input
                  type="number"
                  value={newLeadComm}
                  onChange={(e) => setNewLeadComm(e.target.value)}
                  placeholder="50000"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-semibold rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs uppercase py-3.5 rounded-xl transition shadow-lg cursor-pointer"
              >
                Assign & Save Client Lead
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
