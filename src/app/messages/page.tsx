"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { 
  MessageSquare, Send, CheckCircle2, DollarSign, Building2, User, 
  ShieldCheck, Phone, FileText, Lock, Clock, Plus, Sparkles, ChevronRight, Award
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatMessage {
  id: number;
  sender: "AGENT" | "BUILDER" | "BUYER";
  senderName: string;
  text: string;
  time: string;
  type?: "TEXT" | "COMMISSION_PROPOSAL" | "COMMISSION_LOCKED";
  proposalData?: {
    propertyName: string;
    rate: string;
    amount: string;
    status: "PENDING" | "ACCEPTED";
  };
}

interface ChatChannel {
  id: string;
  title: string;
  participantType: "BUILDER" | "BUYER";
  participantName: string;
  propertyName: string;
  lastMessage: string;
  lastTime: string;
  commissionStatus: "LOCKED" | "NEGOTIATING" | "NOT_SET";
  agreedRate?: string;
  agreedAmount?: string;
  messages: ChatMessage[];
}

export default function ChatroomPage() {
  const { data: session } = useSession();
  const userRole = (session?.user as any)?.role || "AGENT";
  const userName = session?.user?.name || "RERA Channel Partner";

  const [channels, setChannels] = useState<ChatChannel[]>([
    {
      id: "chan-builder-1",
      title: "Adani Realty (Shaligram Bopal)",
      participantType: "BUILDER",
      participantName: "Adani Realty Developer Team",
      propertyName: "Shaligram 3 BHK Bopal (₹ 85.00 Lac)",
      lastMessage: "Commission agreement set to 2.5% (₹ 2,12,500). Please verify.",
      lastTime: "10:42 AM",
      commissionStatus: "NEGOTIATING",
      agreedRate: "2.5%",
      agreedAmount: "₹ 2,12,500",
      messages: [
        {
          id: 1,
          sender: "BUILDER",
          senderName: "Adani Realty Developer Team",
          text: "Welcome to Shaligram Bopal mandate channel. We offer 2.0% standard broker payout.",
          time: "10:15 AM"
        },
        {
          id: 2,
          sender: "AGENT",
          senderName: userName,
          text: "Hi! We have 2 qualified buyers seeking 3 BHK on 5th floor. Since decision is immediate, can we lock 2.5% co-brokerage?",
          time: "10:30 AM"
        },
        {
          id: 3,
          sender: "BUILDER",
          senderName: "Adani Realty Developer Team",
          text: "Agreed for immediate token closure! I have generated the 2.5% Commission Agreement proposal below.",
          time: "10:40 AM"
        },
        {
          id: 4,
          sender: "BUILDER",
          senderName: "Adani Realty Developer Team",
          text: "Commission Agreement Proposal",
          time: "10:42 AM",
          type: "COMMISSION_PROPOSAL",
          proposalData: {
            propertyName: "Shaligram 3 BHK Bopal",
            rate: "2.5%",
            amount: "₹ 2,12,500",
            status: "PENDING"
          }
        }
      ]
    },
    {
      id: "chan-buyer-1",
      title: "Amit Shah (Buyer Lead)",
      participantType: "BUYER",
      participantName: "Amit Shah",
      propertyName: "Shaligram 3 BHK Bopal",
      lastMessage: "Can we schedule site visit for this Sunday morning at 11 AM?",
      lastTime: "Yesterday",
      commissionStatus: "LOCKED",
      agreedRate: "2.0%",
      agreedAmount: "₹ 1,70,000",
      messages: [
        {
          id: 101,
          sender: "AGENT",
          senderName: userName,
          text: "Hello Amit! I am your assigned RERA Channel Partner on EstateNest. I have shortlisted 3 BHK ready apartments in Bopal matching your ₹ 85L budget.",
          time: "Yesterday 04:00 PM"
        },
        {
          id: 102,
          sender: "BUYER",
          senderName: "Amit Shah",
          text: "Can we schedule site visit for this Sunday morning at 11 AM?",
          time: "Yesterday 06:15 PM"
        }
      ]
    },
    {
      id: "chan-builder-2",
      title: "Sun Builders (Luxury Villas)",
      participantType: "BUILDER",
      participantName: "Sun Builders Sales Desk",
      propertyName: "Sun Sky Villas Gota (₹ 1.85 Cr)",
      lastMessage: "Commission Terms Locked at 3.0% (₹ 5,55,000)",
      lastTime: "2 days ago",
      commissionStatus: "LOCKED",
      agreedRate: "3.0%",
      agreedAmount: "₹ 5,55,000",
      messages: [
        {
          id: 201,
          sender: "BUILDER",
          senderName: "Sun Builders Sales Desk",
          text: "Official Mandate Agreement: 3.0% Commission for all closed luxury villa sales in Gota.",
          time: "2 days ago",
          type: "COMMISSION_LOCKED",
          proposalData: {
            propertyName: "Sun Sky Luxury Villas Gota",
            rate: "3.0%",
            amount: "₹ 5,55,000",
            status: "ACCEPTED"
          }
        }
      ]
    }
  ]);

  const [activeChannelId, setActiveChannelId] = useState<string>("chan-builder-1");
  const [inputText, setInputText] = useState("");
  const [showProposalModal, setShowProposalModal] = useState(false);

  // Commission Negotiator Form
  const [proposalRate, setProposalRate] = useState("2.5");
  const [proposalAmount, setProposalAmount] = useState("212500");

  const activeChannel = channels.find(c => c.id === activeChannelId) || channels[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now(),
      sender: userRole === "BUILDER" ? "BUILDER" : userRole === "BUYER" ? "BUYER" : "AGENT",
      senderName: userName,
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChannels(prev => prev.map(c => {
      if (c.id === activeChannelId) {
        return {
          ...c,
          lastMessage: inputText,
          lastTime: "Just now",
          messages: [...c.messages, newMsg]
        };
      }
      return c;
    }));

    setInputText("");
  };

  const handleProposeCommission = (e: React.FormEvent) => {
    e.preventDefault();
    const rateNum = Number(proposalRate);
    const amountFormatted = `₹ ${Number(proposalAmount).toLocaleString('en-IN')}`;

    const newProposalMsg: ChatMessage = {
      id: Date.now(),
      sender: userRole === "BUILDER" ? "BUILDER" : "AGENT",
      senderName: userName,
      text: `Proposed Commission Terms: ${rateNum}% (${amountFormatted})`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: "COMMISSION_PROPOSAL",
      proposalData: {
        propertyName: activeChannel.propertyName,
        rate: `${rateNum}%`,
        amount: amountFormatted,
        status: "PENDING"
      }
    };

    setChannels(prev => prev.map(c => {
      if (c.id === activeChannelId) {
        return {
          ...c,
          commissionStatus: "NEGOTIATING",
          agreedRate: `${rateNum}%`,
          agreedAmount: amountFormatted,
          lastMessage: `Commission proposal: ${rateNum}% (${amountFormatted})`,
          lastTime: "Just now",
          messages: [...c.messages, newProposalMsg]
        };
      }
      return c;
    }));

    setShowProposalModal(false);
  };

  const handleAcceptProposal = (msgId: number) => {
    setChannels(prev => prev.map(c => {
      if (c.id === activeChannelId) {
        const updatedMsgs = c.messages.map(m => {
          if (m.id === msgId && m.proposalData) {
            return {
              ...m,
              type: "COMMISSION_LOCKED" as const,
              proposalData: { ...m.proposalData, status: "ACCEPTED" as const }
            };
          }
          return m;
        });

        const proposal = c.messages.find(m => m.id === msgId)?.proposalData;

        return {
          ...c,
          commissionStatus: "LOCKED" as const,
          agreedRate: proposal?.rate || c.agreedRate,
          agreedAmount: proposal?.amount || c.agreedAmount,
          lastMessage: `Commission Terms Locked at ${proposal?.rate || c.agreedRate} (${proposal?.amount || c.agreedAmount})`,
          lastTime: "Just now",
          messages: updatedMsgs
        };
      }
      return c;
    }));

    alert("Commission Agreement Locked! Terms updated in CRM & Builder Payout Ledger.");
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-8 text-slate-900 dark:text-white font-sans transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-xl">
          <div>
            <span className="text-teal-600 dark:text-teal-400 font-extrabold text-xs uppercase tracking-widest px-3 py-1 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-full inline-block">
              Deal Chatroom & Commission Negotiator
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-display mt-1">
              Live Agent ↔ Builder ↔ Buyer Deal Rooms
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <Link href="/crm">
              <Button variant="outline" className="text-xs font-bold border-slate-300 dark:border-slate-800">
                Return to CRM Dashboard
              </Button>
            </Link>
          </div>
        </div>

        {/* CHATROOM MAIN VIEW (2 COLUMNS) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[650px]">
          
          {/* Left Column: Channels List */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 flex flex-col space-y-3 shadow-xl overflow-y-auto">
            <h3 className="font-extrabold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2 pt-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              Active Deal Channels ({channels.length})
            </h3>

            {channels.map(chan => {
              const isSel = chan.id === activeChannelId;

              return (
                <div
                  key={chan.id}
                  onClick={() => setActiveChannelId(chan.id)}
                  className={`p-3.5 rounded-2xl cursor-pointer border transition-all ${
                    isSel 
                      ? "bg-teal-50/80 dark:bg-teal-950/50 border-teal-500 shadow-md" 
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-teal-300"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${
                      chan.participantType === "BUILDER" 
                        ? "bg-orange-50 dark:bg-orange-950/60 border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400"
                        : "bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400"
                    }`}>
                      {chan.participantType === "BUILDER" ? "Agent ↔ Builder Mandate" : "Agent ↔ Buyer Client"}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{chan.lastTime}</span>
                  </div>

                  <div className="mt-2 space-y-0.5">
                    <h4 className="font-black text-sm text-slate-900 dark:text-white font-display truncate">{chan.title}</h4>
                    <p className="text-xs text-teal-600 dark:text-teal-400 font-bold truncate">{chan.propertyName}</p>
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-800 flex justify-between items-center text-[10px] font-bold">
                    <span className="text-slate-600 dark:text-slate-400 truncate max-w-[150px]">{chan.lastMessage}</span>
                    <span className={`px-2 py-0.5 rounded font-black ${
                      chan.commissionStatus === "LOCKED" 
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" 
                        : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    }`}>
                      {chan.commissionStatus === "LOCKED" ? `Locked (${chan.agreedRate})` : "Negotiating"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Live Chat Messages Area & Commission Lock */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl flex flex-col shadow-xl overflow-hidden">
            
            {/* Channel Top Status Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-black text-base text-slate-900 dark:text-white font-display">{activeChannel.title}</h3>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-teal-600 dark:text-teal-400 font-bold">{activeChannel.propertyName}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">
                  Participant: <span className="font-bold text-slate-900 dark:text-white">{activeChannel.participantName}</span>
                </p>
              </div>

              {/* Commission Lock / Propose Button */}
              <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                {activeChannel.commissionStatus === "LOCKED" ? (
                  <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 px-3 py-1.5 rounded-xl text-xs font-black text-emerald-700 dark:text-emerald-300 flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Commission Terms Locked ({activeChannel.agreedRate} • {activeChannel.agreedAmount})</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowProposalModal(true)}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-black text-xs py-2 px-3.5 rounded-xl shadow transition flex items-center space-x-1.5 cursor-pointer"
                  >
                    <DollarSign className="w-4 h-4" />
                    <span>Propose Commission Terms</span>
                  </button>
                )}
              </div>
            </div>

            {/* Chat Messages Stream */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-100/40 dark:bg-slate-950/40">
              {activeChannel.messages.map((msg) => {
                const isMe = (userRole === "BUILDER" && msg.sender === "BUILDER") || 
                             (userRole === "AGENT" && msg.sender === "AGENT") || 
                             (userRole === "BUYER" && msg.sender === "BUYER");

                if (msg.type === "COMMISSION_PROPOSAL" || msg.type === "COMMISSION_LOCKED") {
                  const isAccepted = msg.type === "COMMISSION_LOCKED" || msg.proposalData?.status === "ACCEPTED";

                  return (
                    <div key={msg.id} className="max-w-md mx-auto my-4 bg-white dark:bg-slate-900 border-2 border-orange-500/40 dark:border-orange-500/40 p-5 rounded-3xl shadow-xl space-y-3">
                      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-2">
                        <span className="text-[10px] font-black uppercase text-orange-600 dark:text-orange-400 flex items-center space-x-1">
                          <Award className="w-3.5 h-3.5" />
                          <span>Formal Commission Agreement Proposal</span>
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">{msg.time}</span>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{msg.proposalData?.propertyName}</h4>
                        <div className="grid grid-cols-2 gap-2 pt-1 text-xs font-bold">
                          <div className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                            <span className="text-[10px] text-slate-400 block uppercase">Agreed Rate</span>
                            <span className="text-orange-600 dark:text-orange-400 font-black text-sm">{msg.proposalData?.rate}</span>
                          </div>
                          <div className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                            <span className="text-[10px] text-slate-400 block uppercase">Payout Value</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-black text-sm">{msg.proposalData?.amount}</span>
                          </div>
                        </div>
                      </div>

                      {isAccepted ? (
                        <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700 p-2.5 rounded-xl text-center text-xs font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center justify-center space-x-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Agreement Terms Accepted & Locked</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAcceptProposal(msg.id)}
                          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow cursor-pointer transition"
                        >
                          Accept & Lock Commission Terms
                        </button>
                      )}
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
                    <span className="text-[10px] font-bold text-slate-500 mb-1 px-1">
                      {msg.senderName} • {msg.time}
                    </span>
                    <div className={`p-3.5 rounded-2xl max-w-sm text-xs font-semibold leading-relaxed shadow-sm ${
                      isMe 
                        ? "bg-teal-600 text-white rounded-tr-none" 
                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-tl-none"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Message Input Bar */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center space-x-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type message, site visit dates, or commission terms..."
                className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-semibold rounded-xl px-4 py-3 outline-none focus:border-teal-600"
              />
              <button
                type="submit"
                className="bg-teal-600 hover:bg-teal-700 text-white p-3 rounded-xl shadow cursor-pointer transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

        </div>

      </div>

      {/* PROPOSE COMMISSION MODAL */}
      {showProposalModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6 animate-in fade-in zoom-in-95">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white uppercase font-display">Propose Property Commission</h3>
                <span className="text-[11px] text-teal-600 dark:text-teal-400 font-bold block">{activeChannel.propertyName}</span>
              </div>
              <button onClick={() => setShowProposalModal(false)} className="text-slate-500 hover:text-slate-900 dark:hover:text-white font-black text-lg">✕</button>
            </div>

            <form onSubmit={handleProposeCommission} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Agreed Commission Rate (%) *</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={proposalRate}
                  onChange={(e) => setProposalRate(e.target.value)}
                  placeholder="e.g. 2.5"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-semibold rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Estimated Payout Amount (INR) *</label>
                <input
                  type="number"
                  required
                  value={proposalAmount}
                  onChange={(e) => setProposalAmount(e.target.value)}
                  placeholder="e.g. 212500"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-semibold rounded-xl px-4 py-3 outline-none focus:border-teal-600"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs uppercase py-3.5 rounded-xl transition shadow-lg cursor-pointer"
              >
                Send Formal Commission Proposal
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
