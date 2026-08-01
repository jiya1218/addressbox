"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X, Search, CheckCircle2 } from "lucide-react";

export default function ZeroBrokeragePopupModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Form states
  const [intent, setIntent] = useState<"BUY" | "RENT">("BUY");
  const [city, setCity] = useState<"Ahmedabad" | "Gandhinagar">("Ahmedabad");
  const [propertyType, setPropertyType] = useState("Residential");
  const [subType, setSubType] = useState("Flat/Apartment");
  const [locality, setLocality] = useState("");
  const [userRole, setUserRole] = useState<"Buyer/Owner/Tenant" | "Agent" | "Builder">("Buyer/Owner/Tenant");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Check session storage to avoid annoying users if already dismissed in session
    const hasSeenModal = sessionStorage.getItem("hasSeenZeroBrokerageModal");
    if (!hasSeenModal) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("hasSeenZeroBrokerageModal", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setSubmitted(true);
    setTimeout(() => {
      handleClose();
      setSubmitted(false);
    }, 2500);
  };

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300 font-sans"
      onClick={handleClose}
    >
      <div 
        className="bg-white rounded-2xl w-full max-w-[540px] shadow-2xl p-6 sm:p-8 relative text-slate-800 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 text-slate-700 hover:text-slate-950 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-6 h-6 stroke-[2.2]" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6 pr-6 pl-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#ea580c] tracking-tight mb-2">
            Zero Brokerage Offer
          </h2>
          <p className="text-sm sm:text-base font-semibold text-slate-600 leading-snug">
            Your Dream Home is calling you! Choose from 2 Lac+ properties
          </p>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto animate-bounce" />
            <h3 className="text-xl font-bold text-slate-800">Thank You, {name}!</h3>
            <p className="text-sm text-slate-600">
              Your inquiry has been submitted. Our property specialists in {city} will get back to you at {phone} shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Buy / Rent & City Radio Row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm sm:text-base font-semibold text-slate-700 pt-1">
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="intent"
                    checked={intent === "BUY"}
                    onChange={() => setIntent("BUY")}
                    className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                  />
                  <span>BUY</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="intent"
                    checked={intent === "RENT"}
                    onChange={() => setIntent("RENT")}
                    className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                  />
                  <span>RENT</span>
                </label>
              </div>

              <span className="text-slate-600 dark:text-slate-400 font-normal">In</span>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="city"
                    checked={city === "Ahmedabad"}
                    onChange={() => setCity("Ahmedabad")}
                    className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                  />
                  <span>Ahmedabad</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="city"
                    checked={city === "Gandhinagar"}
                    onChange={() => setCity("Gandhinagar")}
                    className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                  />
                  <span>Gandhinagar</span>
                </label>
              </div>
            </div>

            {/* Dropdowns Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Property Type*
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] cursor-pointer"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Plot/Land">Plot / Land</option>
                  <option value="Industrial">Industrial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Sub Type*
                </label>
                <select
                  value={subType}
                  onChange={(e) => setSubType(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c] cursor-pointer"
                >
                  <option value="Flat/Apartment">Flat/Apartment</option>
                  <option value="Villa/Bungalow">Villa / Bungalow</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Studio">Studio Apartment</option>
                  <option value="Office Space">Office Space</option>
                  <option value="Shop/Showroom">Shop / Showroom</option>
                </select>
              </div>
            </div>

            {/* Interested Localities Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Interested Localities*
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="Select preferred localities"
                  className="w-full pl-3.5 pr-10 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-700 placeholder:text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c]"
                />
                <Search className="w-4 h-4 text-slate-600 dark:text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* User Role Radio Group */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-700 pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="radio"
                  name="userRole"
                  checked={userRole === "Buyer/Owner/Tenant"}
                  onChange={() => setUserRole("Buyer/Owner/Tenant")}
                  className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                />
                <span>Buyer/Owner/Tenant</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="radio"
                  name="userRole"
                  checked={userRole === "Agent"}
                  onChange={() => setUserRole("Agent")}
                  className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                />
                <span>Agent</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="radio"
                  name="userRole"
                  checked={userRole === "Builder"}
                  onChange={() => setUserRole("Builder")}
                  className="w-4 h-4 accent-[#ea580c] cursor-pointer"
                />
                <span>Builder</span>
              </label>
            </div>

            {/* Name & Mobile Number Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Name*
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-700 placeholder:text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Mobile Number*
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-700 placeholder:text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#ea580c]/30 focus:border-[#ea580c]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 text-center">
              <button
                type="submit"
                className="px-8 py-2.5 bg-white border border-slate-200 dark:border-slate-800 hover:bg-white dark:bg-slate-900 hover:text-white text-slate-900 font-bold text-base rounded-xl transition-all duration-200 shadow-sm active:scale-95 cursor-pointer"
              >
                Submit
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
