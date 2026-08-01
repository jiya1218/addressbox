"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, MessageSquare, Mic, Heart, Home, Sparkles } from "lucide-react";
import AiVoiceSearch from "./AiVoiceSearch";

export default function MobileBottomBar() {
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 text-white py-2 px-4 md:hidden shadow-2xl flex items-center justify-around">
        
        {/* Home */}
        <Link href="/" className="flex flex-col items-center space-y-0.5 text-slate-600 dark:text-slate-400 hover:text-white transition">
          <Home className="w-5 h-5 text-blue-400" />
          <span className="text-[10px] font-extrabold">Home</span>
        </Link>

        {/* Voice Search */}
        <button
          onClick={() => setIsVoiceOpen(true)}
          className="flex flex-col items-center space-y-0.5 text-slate-600 dark:text-slate-400 hover:text-white transition cursor-pointer"
        >
          <Mic className="w-5 h-5 text-purple-400" />
          <span className="text-[10px] font-extrabold">AI Voice</span>
        </button>

        {/* WhatsApp Inquiry */}
        <a
          href="https://wa.me/919327494799?text=Hello%20EstateNest%20Team%2C%20I%20want%20to%20inquire%20about%20verified%20properties."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center space-y-0.5 text-slate-600 dark:text-slate-400 hover:text-emerald-400 transition"
        >
          <MessageSquare className="w-5 h-5 text-emerald-400" />
          <span className="text-[10px] font-extrabold">WhatsApp</span>
        </a>

        {/* Direct Call */}
        <a
          href="tel:+919327494799"
          className="flex flex-col items-center space-y-0.5 text-slate-600 dark:text-slate-400 hover:text-blue-400 transition"
        >
          <Phone className="w-5 h-5 text-amber-400" />
          <span className="text-[10px] font-extrabold">Call Now</span>
        </a>

      </div>

      <AiVoiceSearch
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onQueryResolved={(q) => {
          window.location.href = `/search?query=${encodeURIComponent(q)}`;
        }}
      />
    </>
  );
}
