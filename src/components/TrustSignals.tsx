import React from "react";
import { Star, ShieldCheck, Award, Lock, CheckCircle2 } from "lucide-react";

export default function TrustSignals() {
  return (
    <section className="py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          
          {/* Google Reviews */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 text-center space-y-2 hover:shadow-md transition">
            <div className="flex items-center justify-center space-x-1 text-amber-500">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
            </div>
            <span className="text-xl font-black text-slate-900 font-display block">4.9 / 5.0 Rating</span>
            <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider block">Google Verified Reviews (3,400+)</span>
          </div>

          {/* GUJRERA Registration */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 text-center space-y-2 hover:shadow-md transition">
            <ShieldCheck className="w-6 h-6 text-blue-600 mx-auto" />
            <span className="text-xl font-black text-slate-900 font-display block">GUJRERA Verified</span>
            <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider block">RERA Reg: GJ/PROP/2024/001</span>
          </div>

          {/* ISO 9001:2015 */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 text-center space-y-2 hover:shadow-md transition">
            <Award className="w-6 h-6 text-emerald-600 mx-auto" />
            <span className="text-xl font-black text-slate-900 font-display block">ISO 9001:2015</span>
            <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider block">Certified Quality Management</span>
          </div>

          {/* 256-Bit SSL */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 text-center space-y-2 hover:shadow-md transition">
            <Lock className="w-6 h-6 text-indigo-600 mx-auto" />
            <span className="text-xl font-black text-slate-900 font-display block">256-Bit SSL Encryption</span>
            <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-wider block">Bank-Grade Data Privacy</span>
          </div>

        </div>

      </div>
    </section>
  );
}
