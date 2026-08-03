"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { 
  MessageSquare, Send, CheckCircle2, DollarSign, Building2, User, 
  ShieldCheck, Phone, FileText, Lock, Clock, Plus, Sparkles, ChevronRight, Award, LogIn, ArrowRight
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
  const { data: session, status } = useSession();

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
      propertyName: "Shivalik Skydeck 4 BHK (₹ 1.85 Cr)",
      lastMessage: "Can we schedule site visit tomorrow at 4 PM?",
      lastTime: "Yesterday",
      commissionStatus: "NOT_SET",
      messages: [
        {
          id: 1,
          sender: "BUYER",
          senderName: "Amit Shah",
          text: "Hi, I am interested in Shivalik Skydeck 4 BHK unit.",
          time: "Yesterday"
        },
        {
          id: 2,
          sender: "AGENT",
          senderName: userName,
          text: "Hello Mr. Shah! The 4 BHK corner unit is available. Would you like a guided site visit with developer manager?",
          time: "Yesterday"
        },
        {
          id: 3,
          sender: "BUYER",
          senderName: "Amit Shah",
          text: "Can we schedule site visit tomorrow at 4 PM?",
          time: "Yesterday"
        }
      ]
    }
  ]);

  const [activeChannelId, setActiveChannelId] = useState<string>("chan-builder-1");
  const [inputText, setInputText] = useState("");
  const [proposalRate, setProposalRate] = useState("2.5%");

  // Show loading spinner while session status is resolving
  if (status === "loading") {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-24 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-slate-600 dark:text-slate-400 text-xs font-semibold">Verifying secure chat access...</p>
        </div>
      </div>
    );
  }

  // Authentication Guard: Block unauthenticated access to messages
  if (status === "unauthenticated" || !session) {
    return (
      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-16 px-4 flex items-center justify-center text-slate-800 dark:text-slate-100">
        <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-2xl p-8 max-w-md w-full text-center space-y-5 shadow-xl">
          
          <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center mx-auto text-blue-600 dark:text-blue-400 shadow-sm">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white font-display">
              Login Required
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              Your conversations, builder proposals, and client inquiries are private and protected. Please log in to your account to view your messages.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Link href="/login" className="block w-full">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 text-xs rounded-lg transition flex items-center justify-center space-x-2 shadow cursor-pointer uppercase tracking-wider">
                <LogIn className="w-4 h-4" />
                <span>Log In / Sign In</span>
              </Button>
            </Link>

            <Link href="/" className="block text-xs text-slate-500 hover:text-slate-800 dark:hover:text-white font-semibold transition">
              Return to Homepage
            </Link>
          </div>

        </div>
      </div>
    );
  }

  const activeChannel = channels.find(c => c.id === activeChannelId) || channels[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now(),
      sender: "AGENT",
      senderName: userName,
      text: inputText.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setChannels(prev => prev.map(ch => {
      if (ch.id === activeChannelId) {
        return {
          ...ch,
          lastMessage: inputText.trim(),
          lastTime: "Just now",
          messages: [...ch.messages, newMsg]
        };
      }
      return ch;
    }));

    setInputText("");
  };

  const handleAcceptProposal = (channelId: string, msgId: number) => {
    setChannels(prev => prev.map(ch => {
      if (ch.id === channelId) {
        const targetMsg = ch.messages.find(m => m.id === msgId);
        const rate = targetMsg?.proposalData?.rate || "2.5%";
        const amt = targetMsg?.proposalData?.amount || "₹ 2,12,500";

        const updatedMsgs = ch.messages.map(m => {
          if (m.id === msgId && m.proposalData) {
            return {
              ...m,
              proposalData: { ...m.proposalData, status: "ACCEPTED" as const }
            };
          }
          return m;
        });

        const lockedNotice: ChatMessage = {
          id: Date.now(),
          sender: "AGENT",
          senderName: "System Security Bot",
          text: `Commission Locked: ${rate} (${amt}) verified & locked under GUJRERA brokerage protocol.`,
          time: "Just now",
          type: "COMMISSION_LOCKED"
        };

        return {
          ...ch,
          commissionStatus: "LOCKED",
          agreedRate: rate,
          agreedAmount: amt,
          messages: [...updatedMsgs, lockedNotice]
        };
      }
      return ch;
    }));
  };

  return (
    <div className="bg-slate-50 dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 min-h-screen py-6 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="addressbox-container space-y-4">
        
        {/* Top Header */}
        <div className="flex flex-wrap justify-between items-center bg-white dark:bg-[#0f172a] p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-display flex items-center space-x-2">
              <MessageSquare className="w-6 h-6 text-blue-600" />
              <span>Deal Chat & Builder Commission Mandates</span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              Logged in as <strong className="text-slate-800 dark:text-white">{userName}</strong> ({userRole})
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded text-xs font-bold flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>GUJRERA Lock Protocol Active</span>
            </span>
          </div>
        </div>

        {/* Chat Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white dark:bg-[#0f172a] rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm min-h-[600px]">
          
          {/* Left Channels List (4/12) */}
          <div className="lg:col-span-4 border-r border-slate-200 dark:border-slate-800 p-4 space-y-3 bg-slate-50/50 dark:bg-slate-950/50">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Active Conversations</span>
              <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">{channels.length}</span>
            </div>

            <div className="space-y-2">
              {channels.map((chan) => (
                <button
                  key={chan.id}
                  onClick={() => setActiveChannelId(chan.id)}
                  className={`w-full text-left p-3 rounded-lg border transition cursor-pointer flex flex-col justify-between space-y-1.5 ${
                    activeChannelId === chan.id
                      ? "bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 shadow-xs"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-xs text-slate-900 dark:text-white truncate max-w-[180px]">{chan.title}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{chan.lastTime}</span>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 font-medium">{chan.lastMessage}</p>

                  <div className="flex items-center justify-between pt-1 text-[10px]">
                    <span className="text-slate-400 font-medium">{chan.participantType}</span>
                    {chan.commissionStatus === "LOCKED" ? (
                      <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.5 rounded font-bold">
                        Locked {chan.agreedRate}
                      </span>
                    ) : chan.commissionStatus === "NEGOTIATING" ? (
                      <span className="bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 px-1.5 py-0.5 rounded font-bold">
                        Proposal Pending
                      </span>
                    ) : null}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Chat Messages Window (8/12) */}
          <div className="lg:col-span-8 p-4 sm:p-6 flex flex-col justify-between space-y-4">
            
            {/* Header */}
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex justify-between items-center">
              <div>
                <h2 className="font-bold text-base text-slate-900 dark:text-white">{activeChannel.title}</h2>
                <p className="text-xs text-slate-500 font-medium mt-0.5">{activeChannel.propertyName}</p>
              </div>

              {activeChannel.commissionStatus === "LOCKED" && (
                <div className="bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 p-2 rounded text-xs text-right">
                  <span className="text-emerald-700 dark:text-emerald-300 font-bold block">Commission Locked: {activeChannel.agreedRate}</span>
                  <span className="text-[11px] text-slate-500 font-medium">Payout Value: {activeChannel.agreedAmount}</span>
                </div>
              )}
            </div>

            {/* Messages Display */}
            <div className="flex-1 space-y-4 overflow-y-auto max-h-[420px] p-2 pr-3">
              {activeChannel.messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === "AGENT" ? "items-end" : "items-start"}`}>
                  
                  <div className="flex items-center space-x-1.5 mb-1 text-[10px] text-slate-400 font-medium">
                    <span>{msg.senderName}</span>
                    <span>•</span>
                    <span>{msg.time}</span>
                  </div>

                  {msg.type === "COMMISSION_PROPOSAL" && msg.proposalData ? (
                    <div className="bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 p-4 rounded-xl max-w-sm space-y-3 shadow-xs">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-5 h-5 text-amber-600" />
                        <span className="font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider">Brokerage Agreement Proposal</span>
                      </div>

                      <div className="space-y-1 text-xs text-slate-700 dark:text-slate-200 font-medium">
                        <p>Property: <strong>{msg.proposalData.propertyName}</strong></p>
                        <p>Proposed Rate: <strong className="text-amber-600 font-bold">{msg.proposalData.rate}</strong></p>
                        <p>Estimated Payout: <strong className="text-slate-900 dark:text-white font-bold">{msg.proposalData.amount}</strong></p>
                      </div>

                      {msg.proposalData.status === "ACCEPTED" ? (
                        <div className="bg-emerald-600 text-white p-2 rounded text-center text-xs font-bold flex items-center justify-center space-x-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Agreement Accepted & Locked</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAcceptProposal(activeChannel.id, msg.id)}
                          className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded transition shadow-xs cursor-pointer"
                        >
                          Accept & Lock Commission
                        </button>
                      )}
                    </div>
                  ) : msg.type === "COMMISSION_LOCKED" ? (
                    <div className="bg-emerald-50 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800 p-3 rounded-xl max-w-md text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center space-x-2 shadow-xs">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>{msg.text}</span>
                    </div>
                  ) : (
                    <div className={`p-3 rounded-xl text-xs max-w-md font-medium ${
                      msg.sender === "AGENT"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none"
                    }`}>
                      {msg.text}
                    </div>
                  )}

                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="flex items-center space-x-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <input
                type="text"
                placeholder="Type your message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-600 font-medium"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition shadow-xs flex items-center space-x-1.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
            </form>

          </div>

        </div>

      </div>
    </div>
  );
}
