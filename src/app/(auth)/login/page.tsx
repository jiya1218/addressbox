"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Mail, Lock, Eye, EyeOff, Loader2, UserCheck, ShieldCheck, 
  Building2, Briefcase, Key, ArrowRight 
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("buyer@estatenest.in");
  const [password, setPassword] = useState("password123");
  const [role, setRole] = useState<"BUYER" | "SELLER" | "BUILDER" | "AGENT" | "ADMIN">("BUYER");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const getRedirectPath = (targetRole: string) => {
    switch (targetRole) {
      case "BUILDER": return "/builder";
      case "AGENT": return "/crm";
      case "ADMIN": return "/admin";
      default: return "/dashboard";
    }
  };

  const executeLogin = async (loginEmail: string, loginPass: string, targetRole: string) => {
    setIsLoading(true);
    setAuthError(null);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: loginEmail,
        password: loginPass,
      });

      if (res?.error) {
        setAuthError(res.error || "Invalid credentials. Please verify your email and password.");
      } else {
        const destination = getRedirectPath(targetRole);
        router.push(destination);
        router.refresh();
      }
    } catch (err) {
      setAuthError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await executeLogin(email, password, role);
  };

  const handleQuickDemo = (demoEmail: string, demoPass: string, demoRole: "BUYER" | "SELLER" | "BUILDER" | "AGENT" | "ADMIN") => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setRole(demoRole);
    executeLogin(demoEmail, demoPass, demoRole);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen text-slate-900 dark:text-white flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-250">
      
      <div className="relative z-10 w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-center space-y-6">
        
        {/* Logo & Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="bg-teal-600 p-2.5 rounded-2xl text-white shadow-md">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
            </div>
            <span className="font-black text-2xl tracking-tight font-display text-slate-900 dark:text-white">
              Address<span className="text-teal-600 dark:text-teal-400 font-black">Box</span>
            </span>
          </Link>
          <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-slate-900 dark:text-slate-900 dark:text-white">Sign In to Dashboard</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">Access verified listings, developer portals & RERA CRM</p>
        </div>

        {/* 1-Click Instant Demo Presets Section */}
        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase text-teal-600 dark:text-teal-400 tracking-wider flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Instant 1-Click Demo Dashboard Access</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              type="button"
              onClick={() => handleQuickDemo("buyer@estatenest.in", "password123", "BUYER")}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500 text-left transition flex items-center justify-between group shadow-sm cursor-pointer"
            >
              <div>
                <span className="font-extrabold text-slate-900 dark:text-white block">1. Buyer Portal</span>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 font-mono">buyer@estatenest.in</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-teal-600 group-hover:translate-x-0.5 transition" />
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo("builder@estatenest.in", "password123", "BUILDER")}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500 text-left transition flex items-center justify-between group shadow-sm cursor-pointer"
            >
              <div>
                <span className="font-extrabold text-slate-900 dark:text-white block">2. Builder Portal</span>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 font-mono">builder@estatenest.in</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-teal-600 group-hover:translate-x-0.5 transition" />
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo("agent@estatenest.in", "password123", "AGENT")}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500 text-left transition flex items-center justify-between group shadow-sm cursor-pointer"
            >
              <div>
                <span className="font-extrabold text-slate-900 dark:text-white block">3. Agent CRM</span>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 font-mono">agent@estatenest.in</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-teal-600 group-hover:translate-x-0.5 transition" />
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemo("admin@estatenest.in", "admin123", "ADMIN")}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500 text-left transition flex items-center justify-between group shadow-sm cursor-pointer"
            >
              <div>
                <span className="font-extrabold text-slate-900 dark:text-white block">4. Admin Panel</span>
                <span className="text-[10px] text-slate-600 dark:text-slate-400 font-mono">admin@estatenest.in</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-teal-600 group-hover:translate-x-0.5 transition" />
            </button>
          </div>
        </div>

        {/* Role Selector Tabs */}
        <div>
          <label className="text-[10px] font-black uppercase text-slate-600 dark:text-slate-400 tracking-wider block mb-2">Select Account Persona</label>
          <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/60 rounded-xl">
            {[
              { id: "BUYER", label: "Buyer" },
              { id: "BUILDER", label: "Builder" },
              { id: "AGENT", label: "Agent" },
              { id: "ADMIN", label: "Admin" }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setRole(tab.id as any);
                  if (tab.id === "BUYER") { setEmail("buyer@estatenest.in"); setPassword("password123"); }
                  if (tab.id === "BUILDER") { setEmail("builder@estatenest.in"); setPassword("password123"); }
                  if (tab.id === "AGENT") { setEmail("agent@estatenest.in"); setPassword("password123"); }
                  if (tab.id === "ADMIN") { setEmail("admin@estatenest.in"); setPassword("admin123"); }
                }}
                className={`py-1.5 px-1 rounded-lg text-[11px] font-extrabold uppercase transition cursor-pointer ${
                  role === tab.id
                    ? "bg-teal-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {authError && (
          <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-xl text-rose-600 dark:text-rose-400 text-xs font-bold">
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3.5 w-4 h-4 text-slate-600 dark:text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="buyer@estatenest.in"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 focus:border-teal-600 text-slate-900 dark:text-white rounded-xl pl-10 pr-4 py-3 text-xs font-extrabold outline-none transition"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="block text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">Password</label>
              <Link href="/forgot-password" className="text-xs text-teal-600 dark:text-teal-400 hover:underline font-bold">
                Forgot password?
              </Link>
            </div>
            <div className="relative flex items-center">
              <Lock className="absolute left-3.5 w-4 h-4 text-slate-600 dark:text-slate-400" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 focus:border-teal-600 text-slate-900 dark:text-white rounded-xl pl-10 pr-10 py-3 text-xs font-extrabold outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 text-slate-600 dark:text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-3.5 rounded-xl transition flex items-center justify-center space-x-2 text-xs uppercase tracking-wider cursor-pointer shadow-lg disabled:opacity-50 border-none"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <span>Sign In as {role.charAt(0) + role.slice(1).toLowerCase()}</span>
            )}
          </button>
        </form>

        <div className="mt-4 text-center text-xs text-slate-600 dark:text-slate-400 font-bold">
          New to EstateNest?{" "}
          <Link href="/signup" className="text-teal-600 dark:text-teal-400 hover:underline font-extrabold">
            Create an account
          </Link>
        </div>

      </div>
    </div>
  );
}
