"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  User,
  LogOut,
  FileText,
  Heart,
  Sparkles,
  Building2,
  Users,
  BookOpen,
  Plus,
  Wrench
} from "lucide-react";
import { Button } from "./ui/button";
import StampDutyCalculatorModal from "./StampDutyCalculatorModal";
import PropertyCompareModal from "./PropertyCompareModal";
import { Logo } from "./Logo";
import ReraCheckerModal from "./ReraCheckerModal";
import LoanEligibilityModal from "./LoanEligibilityModal";
import CurrencyConverterModal from "./CurrencyConverterModal";
import QuickSearchShortcutModal from "./QuickSearchShortcutModal";
import CommuteCalculatorModal from "./CommuteCalculatorModal";
import OfferSubmissionModal from "./OfferSubmissionModal";
import RentalYieldModal from "./RentalYieldModal";
import FloorPlanViewerModal from "./FloorPlanViewerModal";
import LegalTitleCheckerModal from "./LegalTitleCheckerModal";
import PropertyShareModal from "./PropertyShareModal";
import PropertyReviewModal from "./PropertyReviewModal";
import DeveloperPortfolioModal from "./DeveloperPortfolioModal";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("light");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Modal controls
  const [showStampDutyModal, setShowStampDutyModal] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [showReraModal, setShowReraModal] = useState(false);
  const [showLoanModal, setShowLoanModal] = useState(false);
  const [showCurrencyModal, setShowCurrencyModal] = useState(false);
  const [showCommuteModal, setShowCommuteModal] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showYieldModal, setShowYieldModal] = useState(false);
  const [showFloorPlanModal, setShowFloorPlanModal] = useState(false);
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("addressbox_theme") as "dark" | "light" | null;
    if (saved === "dark") {
      setTheme("dark");
      document.documentElement.classList.remove("light-theme");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.add("light-theme");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("addressbox_theme", newTheme);
    if (newTheme === "light") {
      document.documentElement.classList.add("light-theme");
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.remove("light-theme");
      document.documentElement.classList.add("dark");
    }
  };

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" });
  };

  const megaMenus = {
    buy: [
      { label: "Residential Flats", href: "/buy?category=flat" },
      { label: "Luxury Villas", href: "/buy?category=villa" },
      { label: "Plots & Land", href: "/plots" },
      { label: "Farm Houses", href: "/buy?category=farm-house" }
    ],
    rent: [
      { label: "Apartments & Flats", href: "/rent?category=flat" },
      { label: "Hostels & PGs", href: "/pg" },
      { label: "Independent Houses", href: "/rent?category=house" }
    ],
    commercial: [
      { label: "Office Spaces", href: "/commercial?category=office" },
      { label: "Shops & Showrooms", href: "/commercial?category=shop" },
      { label: "Warehouses", href: "/commercial?category=warehouse" },
      { label: "Industrial Land", href: "/land" }
    ],
    explore: [
      { label: "Builders & Developers", href: "/builders", icon: Building2 },
      { label: "Verified Agents", href: "/builders", icon: Users },
      { label: "Real Estate Blog", href: "/blog", icon: BookOpen },
      { label: "AI Property Valuation", href: "/valuation", icon: Sparkles },
      { label: "Post Requirement", href: "/requirements", icon: FileText }
    ]
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm transition-colors">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Brand Logo & Primary Nav */}
          <div className="flex items-center space-x-8">
            
            {/* Logo */}
            <Logo size="md" />

            {/* Desktop Navigation Items */}
            <nav className="hidden lg:flex items-center space-x-1 font-extrabold text-xs tracking-wide text-slate-700 dark:text-slate-300">
              
              {/* Buy Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveMenu("buy")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className="flex items-center space-x-1 px-3 py-2 rounded-xl text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400 transition cursor-pointer">
                  <span>Buy</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>
                {activeMenu === "buy" && (
                  <div className="absolute top-full left-0 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-2xl flex flex-col space-y-1 mt-0 z-50">
                    {megaMenus.buy.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        className="text-slate-700 dark:text-slate-300 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-800 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Rent Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveMenu("rent")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className="flex items-center space-x-1 px-3 py-2 rounded-xl text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400 transition cursor-pointer">
                  <span>Rent</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>
                {activeMenu === "rent" && (
                  <div className="absolute top-full left-0 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-2xl flex flex-col space-y-1 mt-0 z-50">
                    {megaMenus.rent.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        className="text-slate-700 dark:text-slate-300 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-800 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Commercial Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveMenu("commercial")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className="flex items-center space-x-1 px-3 py-2 rounded-xl text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400 transition cursor-pointer">
                  <span>Commercial</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>
                {activeMenu === "commercial" && (
                  <div className="absolute top-full left-0 w-52 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-2xl flex flex-col space-y-1 mt-0 z-50">
                    {megaMenus.commercial.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        className="text-slate-700 dark:text-slate-300 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-800 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Direct Link: Projects */}
              <Link
                href="/buy"
                className="px-3 py-2 rounded-xl text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400 transition"
              >
                Projects
              </Link>

              {/* Explore Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setActiveMenu("explore")}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className="flex items-center space-x-1 px-3 py-2 rounded-xl text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400 transition cursor-pointer">
                  <span>Explore</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>
                {activeMenu === "explore" && (
                  <div className="absolute top-full left-0 w-60 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-2xl flex flex-col space-y-1 mt-0 z-50">
                    {megaMenus.explore.map((item, idx) => {
                      const IconComp = item.icon;
                      return (
                        <Link
                          key={idx}
                          href={item.href}
                          className="flex items-center space-x-2.5 text-slate-700 dark:text-slate-300 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-800 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition"
                        >
                          <IconComp className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

            </nav>
          </div>

          {/* Right Action Group */}
          <div className="hidden lg:flex items-center space-x-3">
            
            {/* Quick Tools & Calculators Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("tools")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button className="px-3 py-2 text-slate-700 dark:text-slate-300 hover:text-teal-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer flex items-center space-x-1.5 text-xs sm:text-sm font-bold">
                <Wrench className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Tools</span>
              </button>
              {activeMenu === "tools" && (
                <div className="absolute top-full right-0 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 shadow-2xl flex flex-col space-y-1 mt-0 z-50">
                  <button
                    onClick={() => setShowStampDutyModal(true)}
                    className="w-full text-left text-slate-700 dark:text-slate-300 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-800 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition"
                  >
                    Stamp Duty Calculator
                  </button>
                  <button
                    onClick={() => setShowLoanModal(true)}
                    className="w-full text-left text-slate-700 dark:text-slate-300 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-800 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition"
                  >
                    Loan Eligibility Calculator
                  </button>
                  <button
                    onClick={() => setShowReraModal(true)}
                    className="w-full text-left text-slate-700 dark:text-slate-300 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-800 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition"
                  >
                    RERA Registration Checker
                  </button>
                  <button
                    onClick={() => setShowYieldModal(true)}
                    className="w-full text-left text-slate-700 dark:text-slate-300 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-slate-800 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition"
                  >
                    Rental Yield Calculator
                  </button>
                </div>
              )}
            </div>

            {/* Saved Favorites Icon */}
            <Link
              href="/dashboard"
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
              title="Saved Properties"
            >
              <Heart className="w-5 h-5" />
            </Link>

            {/* Enhanced Dual-Mode Theme Switcher Button */}
            <button
              onClick={toggleTheme}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition cursor-pointer border border-slate-200 dark:border-slate-700 text-xs font-bold"
              title="Toggle Light / Dark Mode"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            {/* Profile & Account Menu Dropdown */}
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2 border border-slate-200 dark:border-slate-700 hover:border-teal-500 rounded-xl px-2.5 py-1.5 transition cursor-pointer bg-slate-50 dark:bg-slate-800/50 shadow-sm"
              >
                <Menu className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                <div className="w-5.5 h-5.5 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-black">
                  <User className="w-3 h-3" />
                </div>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150 text-slate-800 dark:text-white space-y-1">
                  <Link
                    href="/dashboard"
                    onClick={() => setIsProfileOpen(false)}
                    className="block px-3.5 py-2.5 text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 hover:text-teal-600 rounded-xl transition"
                  >
                    My Dashboard
                  </Link>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsProfileOpen(false)}
                    className="block px-3.5 py-2.5 text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 hover:text-teal-600 rounded-xl transition"
                  >
                    Shortlisted Listings
                  </Link>
                  <Link
                    href="/dashboard"
                    onClick={() => setIsProfileOpen(false)}
                    className="block px-3.5 py-2.5 text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 hover:text-teal-600 rounded-xl transition"
                  >
                    Contacted Properties
                  </Link>
                  <Link
                    href="/requirements"
                    onClick={() => setIsProfileOpen(false)}
                    className="block px-3.5 py-2.5 text-xs font-extrabold text-slate-800 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-slate-800 hover:text-teal-600 rounded-xl transition"
                  >
                    Post Requirement
                  </Link>
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-1 mt-1">
                    {session ? (
                      <button
                        onClick={() => { setIsProfileOpen(false); handleSignOut(); }}
                        className="w-full text-left text-xs font-black text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 px-3.5 py-2.5 rounded-xl transition cursor-pointer"
                      >
                        Sign Out
                      </button>
                    ) : (
                      <Link
                        href="/login"
                        onClick={() => setIsProfileOpen(false)}
                        className="block w-full text-center bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs py-2.5 rounded-xl transition shadow"
                      >
                        Login / Register
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Single Primary Action CTA: Post Property Button */}
            <Link
              href="/post-property"
              className="inline-flex items-center space-x-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold px-3.5 py-2 rounded-lg shadow-sm hover:shadow transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Post Property</span>
              <span className="bg-white/20 text-[9px] font-black uppercase px-1.5 py-0.5 rounded ml-1">
                Free
              </span>
            </Link>

          </div>

          {/* Mobile responsive toggle */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 rounded-lg transition"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 rounded-lg transition"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer list */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-4 flex flex-col space-y-3 shadow-xl">
          <Link href="/buy" className="text-slate-800 dark:text-slate-200 text-sm font-bold hover:text-orange-500">Buy Properties</Link>
          <Link href="/rent" className="text-slate-800 dark:text-slate-200 text-sm font-bold hover:text-orange-500">Rent Properties</Link>
          <Link href="/commercial" className="text-slate-800 dark:text-slate-200 text-sm font-bold hover:text-orange-500">Commercial Space</Link>
          <Link href="/builders" className="text-slate-800 dark:text-slate-200 text-sm font-bold hover:text-orange-500">Builders & Developers</Link>
          <Link href="/valuation" className="text-slate-800 dark:text-slate-200 text-sm font-bold hover:text-orange-500 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>AI Valuation</span>
          </Link>
          <Link href="/blog" className="text-slate-800 dark:text-slate-200 text-sm font-bold hover:text-orange-500">Blog & Insights</Link>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-3 flex flex-col space-y-2">
            {session ? (
              <button
                onClick={handleSignOut}
                className="w-full text-left text-red-500 text-sm font-bold py-2 flex items-center space-x-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            ) : (
              <Link href="/login" className="w-full">
                <Button variant="primary" className="w-full text-xs font-bold py-2">Sign In / Register</Button>
              </Link>
            )}
            <Link href="/post-property" className="w-full">
              <Button variant="accent" className="w-full text-xs font-bold py-2">Post Property For Free</Button>
            </Link>
          </div>
        </div>
      )}

      {/* Auxiliary Modals */}
      <StampDutyCalculatorModal
        isOpen={showStampDutyModal}
        onClose={() => setShowStampDutyModal(false)}
      />
      <PropertyCompareModal
        isOpen={showCompareModal}
        onClose={() => setShowCompareModal(false)}
      />
      <ReraCheckerModal
        isOpen={showReraModal}
        onClose={() => setShowReraModal(false)}
      />
      <LoanEligibilityModal
        isOpen={showLoanModal}
        onClose={() => setShowLoanModal(false)}
      />
      <CurrencyConverterModal
        isOpen={showCurrencyModal}
        onClose={() => setShowCurrencyModal(false)}
      />
      <CommuteCalculatorModal
        isOpen={showCommuteModal}
        onClose={() => setShowCommuteModal(false)}
      />
      <OfferSubmissionModal
        isOpen={showOfferModal}
        onClose={() => setShowOfferModal(false)}
      />
      <RentalYieldModal
        isOpen={showYieldModal}
        onClose={() => setShowYieldModal(false)}
      />
      <FloorPlanViewerModal
        isOpen={showFloorPlanModal}
        onClose={() => setShowFloorPlanModal(false)}
      />
      <LegalTitleCheckerModal
        isOpen={showLegalModal}
        onClose={() => setShowLegalModal(false)}
      />
      <PropertyShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
      />
      <PropertyReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
      />
      <DeveloperPortfolioModal
        isOpen={showPortfolioModal}
        onClose={() => setShowPortfolioModal(false)}
      />
      <QuickSearchShortcutModal />
    </header>
  );
}
