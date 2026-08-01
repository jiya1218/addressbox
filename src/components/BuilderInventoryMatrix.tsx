"use client";

import React, { useState } from "react";
import { Building, Layers, Eye, Download, Info, CheckCircle2, ShieldCheck } from "lucide-react";

interface Unit {
  id: string;
  floor: number;
  type: string;
  status: "Available" | "Sold" | "Booked" | "Blocked";
  price: string;
}

export default function BuilderInventoryMatrix() {
  const [activeTower, setActiveTower] = useState("Tower A");
  const towers = ["Tower A", "Tower B", "Tower C"];

  const [units, setUnits] = useState<Record<string, Unit[]>>({
    "Tower A": [
      { id: "101", floor: 1, type: "3 BHK", status: "Sold", price: "₹1.83 Cr" },
      { id: "102", floor: 1, type: "3 BHK", status: "Available", price: "₹1.85 Cr" },
      { id: "201", floor: 2, type: "3 BHK", status: "Booked", price: "₹1.88 Cr" },
      { id: "202", floor: 2, type: "3 BHK", status: "Sold", price: "₹1.89 Cr" },
      { id: "301", floor: 3, type: "4 BHK", status: "Available", price: "₹2.10 Cr" },
      { id: "302", floor: 3, type: "4 BHK", status: "Blocked", price: "₹2.15 Cr" }
    ],
    "Tower B": [
      { id: "101", floor: 1, type: "2 BHK", status: "Available", price: "₹95 Lac" },
      { id: "102", floor: 1, type: "2 BHK", status: "Sold", price: "₹96 Lac" },
      { id: "201", floor: 2, type: "2 BHK", status: "Available", price: "₹98 Lac" },
      { id: "202", floor: 2, type: "2 BHK", status: "Sold", price: "₹99 Lac" }
    ],
    "Tower C": [
      { id: "101", floor: 1, type: "4 BHK Penthouse", status: "Booked", price: "₹3.5 Cr" },
      { id: "102", floor: 1, type: "4 BHK Penthouse", status: "Blocked", price: "₹3.6 Cr" }
    ]
  });

  const handleUnitStatusChange = (tower: string, unitId: string, newStatus: Unit["status"]) => {
    setUnits(prev => ({
      ...prev,
      [tower]: prev[tower].map(u => u.id === unitId ? { ...u, status: newStatus } : u)
    }));
  };

  const currentUnitsList = units[activeTower] || [];

  return (
    <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 shadow-md">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-black text-lg text-slate-900 font-display uppercase tracking-wider flex items-center space-x-2">
            <Building className="w-5 h-5 text-blue-600" />
            <span>Builder Real-Time Unit Inventory Control</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Manage Tower availability, bookings, and block status in real-time</p>
        </div>

        {/* Tower Selector Tabs */}
        <div className="flex items-center space-x-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          {towers.map(t => (
            <button
              key={t}
              onClick={() => setActiveTower(t)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition ${
                activeTower === t ? "bg-blue-600 text-white shadow" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Status Legend */}
      <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-700">
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <span>Available</span>
        </span>
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded-full bg-amber-500" />
          <span>Booked</span>
        </span>
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span>Sold</span>
        </span>
        <span className="flex items-center space-x-1.5">
          <span className="w-3 h-3 rounded-full bg-slate-400" />
          <span>Blocked</span>
        </span>
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {currentUnitsList.map((unit) => (
          <div key={unit.id} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-600 dark:text-slate-400 block">Floor {unit.floor}</span>
                <h4 className="text-base font-black text-slate-900">Unit {unit.id}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">{unit.type}</p>
              </div>

              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase ${
                unit.status === "Available" ? "bg-emerald-100 text-emerald-700 border border-emerald-200" :
                unit.status === "Booked" ? "bg-amber-100 text-amber-700 border border-amber-200" :
                unit.status === "Sold" ? "bg-red-100 text-red-700 border border-red-200" :
                "bg-slate-200 text-slate-600 border border-slate-300"
              }`}>
                {unit.status}
              </span>
            </div>

            <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-xs">
              <span className="font-extrabold text-blue-600">{unit.price}</span>
              
              <select
                value={unit.status}
                onChange={(e) => handleUnitStatusChange(activeTower, unit.id, e.target.value as Unit["status"])}
                className="bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-700 px-2 py-1 focus:outline-none"
              >
                <option value="Available">Set Available</option>
                <option value="Booked">Set Booked</option>
                <option value="Sold">Set Sold</option>
                <option value="Blocked">Set Blocked</option>
              </select>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
