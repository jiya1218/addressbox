"use client";

import React, { useState } from "react";
import { MessageCircle, X, Send, FileText, Calendar, ShieldCheck, Sparkles } from "lucide-react";
import { getWhatsappGeneralLink } from "@/lib/whatsapp";

export default function FloatingWhatsappButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState("");

  const quickPrompts = [
    "Hi EstateNest, please send available 3 BHK properties in Bopal & SBR.",
    "I need a commercial office space in GIFT City Gandhinagar.",
    "Schedule a zero-brokerage site visit for luxury villas in Science City.",
    "I want to post my property for free on EstateNest."
  ];

  const handleSendPrompt = (promptText: string) => {
    window.open(getWhatsappGeneralLink(promptText), "_blank");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Popover Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-2xl animate-in slide-in-from-bottom-5 duration-200 text-white relative">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white font-display">EstateNest WhatsApp Hub</h4>
                <p className="text-[10px] text-slate-600 dark:text-slate-400 font-medium">Instant Zero-Brokerage Assistant</p>
              </div>
            </div>

            <button onClick={() => setIsOpen(false)} className="text-slate-600 dark:text-slate-400 hover:text-white p-1">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Option Prompts */}
          <div className="space-y-2 mb-4">
            <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 tracking-wider block">Tap to chat on WhatsApp:</span>
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendPrompt(p)}
                className="w-full text-left bg-slate-100 dark:bg-slate-950 hover:bg-slate-800 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-xs text-slate-700 dark:text-slate-300 hover:text-white transition flex justify-between items-center"
              >
                <span className="truncate pr-2">{p}</span>
                <Send className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              </button>
            ))}
          </div>

          {/* Custom Message Input */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 focus-within:border-emerald-500">
            <input
              type="text"
              placeholder="Type your WhatsApp query..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="w-full bg-transparent text-xs text-white outline-none placeholder:text-slate-600 dark:text-slate-400"
            />
            <button
              onClick={() => handleSendPrompt(customMsg)}
              className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition ml-1"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between text-[10px] text-slate-600 dark:text-slate-400 font-bold border-t border-slate-200 dark:border-slate-800 pt-2">
            <span className="flex items-center space-x-1 text-emerald-400">
              <ShieldCheck className="w-3 h-3" />
              <span>Official WhatsApp Business</span>
            </span>
            <span>+91 98250 79334</span>
          </div>

        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition duration-300 transform hover:scale-110 flex items-center justify-center group"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute inset-0 rounded-full border-2 border-emerald-400 animate-ping opacity-75 pointer-events-none" />
        <span className="absolute right-full mr-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-xl whitespace-nowrap hidden group-hover:block">
          Chat on WhatsApp
        </span>
      </button>

    </div>
  );
}
