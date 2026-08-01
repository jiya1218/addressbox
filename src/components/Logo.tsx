import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "", size = "md", showText = true }) => {
  const iconSizes = {
    sm: "w-7 h-7 p-1.5",
    md: "w-9 h-9 p-2",
    lg: "w-11 h-11 p-2.5"
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl"
  };

  return (
    <Link href="/" className={`inline-flex items-center space-x-2.5 shrink-0 group ${className}`}>
      {/* Premium Geometric Shield / Nest Icon Badge */}
      <div className={`relative bg-gradient-to-tr from-teal-700 via-emerald-600 to-teal-500 rounded-2xl ${iconSizes[size]} text-white shadow-lg shadow-teal-600/30 group-hover:scale-105 group-hover:shadow-teal-500/40 transition-all duration-300 flex items-center justify-center border border-emerald-400/30 overflow-hidden`}>
        {/* Subtle Ambient Glow Effect inside icon */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
        
        {/* Architectural House / Nest SVG */}
        <svg className="w-full h-full relative z-10 drop-shadow-xs" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          <circle cx="12" cy="11.5" r="1.5" fill="#f97316" stroke="none" />
        </svg>
      </div>

      {/* Brand Text Typography */}
      {showText && (
        <div className="flex items-center">
          <span className={`font-black tracking-tight font-display text-slate-900 dark:text-white ${textSizes[size]}`}>
            Estate<span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent dark:from-teal-400 dark:to-emerald-300 ml-0.5">Nest</span>
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 ml-1 animate-pulse" />
        </div>
      )}
    </Link>
  );
};
