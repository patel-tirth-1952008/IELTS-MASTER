"use client";

import { useEffect, useState } from "react";
import Timer from "./Timer";
import { useUser } from "@/components/UserProvider";
import { apiPost, apiGet, apiDelete } from "@/lib/client/api";
import { Loader2, Send, Sparkles, CheckCircle2, AlertCircle, Trash2 } from "lucide-react";

function Task1Visual({ examId }) {
  if (examId === "writing-test-1") {
    return (
      <table className="w-full text-left border-collapse border border-slate-300 mt-6 text-sm">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-300 p-2">Energy Source</th>
            <th className="border border-slate-300 p-2">1990</th>
            <th className="border border-slate-300 p-2">2020</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className="border border-slate-300 p-2">Oil</td><td className="border border-slate-300 p-2">40%</td><td className="border border-slate-300 p-2">32%</td></tr>
          <tr><td className="border border-slate-300 p-2">Coal</td><td className="border border-slate-300 p-2">27%</td><td className="border border-slate-300 p-2">15%</td></tr>
          <tr><td className="border border-slate-300 p-2">Gas</td><td className="border border-slate-300 p-2">22%</td><td className="border border-slate-300 p-2">25%</td></tr>
          <tr><td className="border border-slate-300 p-2">Renewables</td><td className="border border-slate-300 p-2">11%</td><td className="border border-slate-300 p-2">28%</td></tr>
        </tbody>
      </table>
    );
  }
  if (examId === "writing-test-2") {
    return (
      <div className="mt-6 space-y-4 text-xs font-semibold text-slate-700">
        <div>
          <p className="mb-1 text-sm font-bold text-slate-900">2000</p>
          <div className="flex items-center gap-2"><div className="w-[70%] bg-red-400 h-5 rounded-r"></div> VHS (70%)</div>
          <div className="flex items-center gap-2 mt-1"><div className="w-[28%] bg-blue-400 h-5 rounded-r"></div> DVD (28%)</div>
          <div className="flex items-center gap-2 mt-1"><div className="w-[2%] bg-green-400 h-5 rounded-r"></div> Streaming (2%)</div>
        </div>
        <div>
          <p className="mb-1 text-sm font-bold text-slate-900">2010</p>
          <div className="flex items-center gap-2"><div className="w-[5%] bg-red-400 h-5 rounded-r"></div> VHS (5%)</div>
          <div className="flex items-center gap-2 mt-1"><div className="w-[65%] bg-blue-400 h-5 rounded-r"></div> DVD (65%)</div>
          <div className="flex items-center gap-2 mt-1"><div className="w-[30%] bg-green-400 h-5 rounded-r"></div> Streaming (30%)</div>
        </div>
        <div>
          <p className="mb-1 text-sm font-bold text-slate-900">2020</p>
          <div className="flex items-center gap-2"><div className="w-[1%] bg-red-400 h-5 rounded-r"></div> VHS (0%)</div>
          <div className="flex items-center gap-2 mt-1"><div className="w-[15%] bg-blue-400 h-5 rounded-r"></div> DVD (15%)</div>
          <div className="flex items-center gap-2 mt-1"><div className="w-[85%] bg-green-400 h-5 rounded-r"></div> Streaming (85%)</div>
        </div>
      </div>
    );
  }
  if (examId === "writing-test-3") {
    return (
      <div className="flex flex-col items-center gap-2 mt-6 text-sm font-bold text-slate-700">
        <div className="p-3 border-2 border-emerald-400 rounded-lg bg-emerald-50 w-64 text-center">1. Collection from households</div>
        <div className="text-emerald-500">â†“</div>
        <div className="p-3 border-2 border-emerald-400 rounded-lg bg-emerald-50 w-64 text-center">2. Sorting by plastic type & colour</div>
        <div className="text-emerald-500">â†“</div>
        <div className="p-3 border-2 border-emerald-400 rounded-lg bg-emerald-50 w-64 text-center">3. Washing & shredding into flakes</div>
        <div className="text-emerald-500">â†“</div>
        <div className="p-3 border-2 border-emerald-400 rounded-lg bg-emerald-50 w-64 text-center">4. Melting down into pellets</div>
        <div className="text-emerald-500">â†“</div>
        <div className="p-3 border-2 border-emerald-400 rounded-lg bg-emerald-50 w-64 text-center">5. Manufacturing new items</div>
      </div>
    );
  }
  if (examId === "writing-test-4") {
    return (
      <table className="w-full text-left border-collapse border border-slate-300 mt-6 text-sm">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-300 p-2">City</th>
            <th className="border border-slate-300 p-2">Average Daily Use (Litres/Household)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className="border border-slate-300 p-2 font-semibold">City A</td><td className="border border-slate-300 p-2">450 L</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">City B</td><td className="border border-slate-300 p-2">420 L</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">City C</td><td className="border border-slate-300 p-2">310 L</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">City D</td><td className="border border-slate-300 p-2">290 L</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">City E</td><td className="border border-slate-300 p-2">210 L</td></tr>
        </tbody>
      </table>
    );
  }
  if (examId === "writing-test-5") {
    return (
      <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
          <p className="font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">2010 Electricity Sources</p>
          <ul className="space-y-2 font-medium text-slate-700">
            <li><span className="inline-block w-3 h-3 bg-stone-700 rounded-full mr-2"></span>Coal: 50%</li>
            <li><span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Gas: 25%</li>
            <li><span className="inline-block w-3 h-3 bg-purple-500 rounded-full mr-2"></span>Nuclear: 20%</li>
            <li><span className="inline-block w-3 h-3 bg-emerald-500 rounded-full mr-2"></span>Renewables: 5%</li>
          </ul>
        </div>
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
          <p className="font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">2020 Electricity Sources</p>
          <ul className="space-y-2 font-medium text-slate-700">
            <li><span className="inline-block w-3 h-3 bg-stone-700 rounded-full mr-2"></span>Coal: 20%</li>
            <li><span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Gas: 40%</li>
            <li><span className="inline-block w-3 h-3 bg-purple-500 rounded-full mr-2"></span>Nuclear: 15%</li>
            <li><span className="inline-block w-3 h-3 bg-emerald-500 rounded-full mr-2"></span>Renewables: 25%</li>
          </ul>
        </div>
      </div>
    );
  }
  
  if (examId === "writing-test-6") {
    return (
      <div className="mt-6 grid grid-cols-2 gap-4 text-sm font-semibold text-slate-700">
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50 text-center">
          <p className="font-black text-slate-900 mb-3 text-lg">1990</p>
          <div className="space-y-2">
            <div className="p-3 bg-green-100 border border-green-300 rounded text-green-800">Dense Forest</div>
            <div className="p-3 bg-yellow-100 border border-yellow-300 rounded text-yellow-800">Farmland</div>
            <div className="p-1 bg-slate-300 border border-slate-400 rounded-full my-2">Single Dirt Road</div>
            <div className="p-3 bg-sky-100 border border-sky-300 rounded text-sky-800">Small Post Office</div>
          </div>
        </div>
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50 text-center">
          <p className="font-black text-slate-900 mb-3 text-lg">2020</p>
          <div className="space-y-2">
            <div className="p-3 bg-orange-100 border border-orange-300 rounded text-orange-800">Housing Estate (50 Homes)</div>
            <div className="p-3 bg-blue-100 border border-blue-300 rounded text-blue-800">Large Supermarket</div>
            <div className="p-2 bg-slate-700 border border-slate-800 rounded-full my-2 text-white">Four-lane Highway</div>
            <div className="p-3 bg-sky-100 border border-sky-300 rounded text-sky-800">Expanded Post Office & Bank</div>
          </div>
        </div>
      </div>
    );
  }
  if (examId === "writing-test-7") {
    return (
      <table className="w-full text-left border-collapse border border-slate-300 mt-6 text-sm">
        <thead><tr className="bg-slate-100"><th className="border border-slate-300 p-2">Month</th><th className="border border-slate-300 p-2">City X</th><th className="border border-slate-300 p-2">City Y</th><th className="border border-slate-300 p-2">City Z</th></tr></thead>
        <tbody>
          <tr><td className="border border-slate-300 p-2">Jan</td><td className="border border-slate-300 p-2">5°C</td><td className="border border-slate-300 p-2">15°C</td><td className="border border-slate-300 p-2">30°C</td></tr>
          <tr><td className="border border-slate-300 p-2">Jun</td><td className="border border-slate-300 p-2">25°C</td><td className="border border-slate-300 p-2">20°C</td><td className="border border-slate-300 p-2">12°C</td></tr>
          <tr><td className="border border-slate-300 p-2">Dec</td><td className="border border-slate-300 p-2">4°C</td><td className="border border-slate-300 p-2">14°C</td><td className="border border-slate-300 p-2">28°C</td></tr>
        </tbody>
      </table>
    );
  }
  if (examId === "writing-test-8") {
    return (
      <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
          <p className="font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">2000 Spending</p>
          <ul className="space-y-2 font-medium text-slate-700">
            <li><span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-2"></span>Housing: 40%</li>
            <li><span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Food: 30%</li>
            <li><span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>Books: 20%</li>
            <li><span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>Leisure: 10%</li>
          </ul>
        </div>
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
          <p className="font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">2020 Spending</p>
          <ul className="space-y-2 font-medium text-slate-700">
            <li><span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-2"></span>Housing: 50%</li>
            <li><span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Food: 25%</li>
            <li><span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>Books: 10%</li>
            <li><span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>Leisure: 15%</li>
          </ul>
        </div>
      </div>
    );
  }
  if (examId === "writing-test-9") {
    return (
      <div className="flex flex-col items-center gap-2 mt-6 text-sm font-bold text-slate-700">
        <div className="p-3 border-2 border-orange-400 rounded-lg bg-orange-50 w-64 text-center">1. Harvesting Cacao Pods</div>
        <div className="text-orange-500">↓</div>
        <div className="p-3 border-2 border-orange-400 rounded-lg bg-orange-50 w-64 text-center">2. Fermenting Beans (6 days)</div>
        <div className="text-orange-500">↓</div>
        <div className="p-3 border-2 border-orange-400 rounded-lg bg-orange-50 w-64 text-center">3. Sun-Drying</div>
        <div className="text-orange-500">↓</div>
        <div className="p-3 border-2 border-orange-400 rounded-lg bg-orange-50 w-64 text-center">4. Roasting & Grinding</div>
      </div>
    );
  }
  if (examId === "writing-test-10") {
    return (
      <table className="w-full text-left border-collapse border border-slate-300 mt-6 text-sm">
        <thead><tr className="bg-slate-100"><th className="border border-slate-300 p-2">Country</th><th className="border border-slate-300 p-2">Car</th><th className="border border-slate-300 p-2">Bus/Train</th><th className="border border-slate-300 p-2">Bicycle</th></tr></thead>
        <tbody>
          <tr><td className="border border-slate-300 p-2 font-semibold">UK</td><td className="border border-slate-300 p-2">65%</td><td className="border border-slate-300 p-2">30%</td><td className="border border-slate-300 p-2">5%</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">France</td><td className="border border-slate-300 p-2">60%</td><td className="border border-slate-300 p-2">35%</td><td className="border border-slate-300 p-2">5%</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">Germany</td><td className="border border-slate-300 p-2">55%</td><td className="border border-slate-300 p-2">35%</td><td className="border border-slate-300 p-2">10%</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">Netherlands</td><td className="border border-slate-300 p-2">40%</td><td className="border border-slate-300 p-2">25%</td><td className="border border-slate-300 p-2">35%</td></tr>
        </tbody>
      </table>
    );
  }
  
  if (examId === "writing-test-11") {
    return (
      <div className="flex flex-col items-center gap-2 mt-6 text-sm font-bold text-slate-700">
        <div className="p-3 border-2 border-yellow-400 rounded-lg bg-yellow-50 w-64 text-center">1. Sunlight strikes Photovoltaic Panels</div>
        <div className="text-yellow-500">↓</div>
        <div className="p-3 border-2 border-yellow-400 rounded-lg bg-yellow-50 w-64 text-center">2. Direct Current (DC) to Inverter</div>
        <div className="text-yellow-500">↓</div>
        <div className="p-3 border-2 border-yellow-400 rounded-lg bg-yellow-50 w-64 text-center">3. AC Electricity to Main Breaker Box</div>
        <div className="text-yellow-500">↓</div>
        <div className="p-3 border-2 border-yellow-400 rounded-lg bg-yellow-50 w-64 text-center">4. Power Home Appliances / Grid Export</div>
      </div>
    );
  }
  if (examId === "writing-test-12") {
    return (
      <table className="w-full text-left border-collapse border border-slate-300 mt-6 text-sm">
        <thead><tr className="bg-slate-100"><th className="border border-slate-300 p-2">Age Group</th><th className="border border-slate-300 p-2">2010 Usage (%)</th><th className="border border-slate-300 p-2">2020 Usage (%)</th></tr></thead>
        <tbody>
          <tr><td className="border border-slate-300 p-2 font-semibold">16-24</td><td className="border border-slate-300 p-2">90%</td><td className="border border-slate-300 p-2">99%</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">25-44</td><td className="border border-slate-300 p-2">75%</td><td className="border border-slate-300 p-2">95%</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">45-64</td><td className="border border-slate-300 p-2">45%</td><td className="border border-slate-300 p-2">80%</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">65+</td><td className="border border-slate-300 p-2">15%</td><td className="border border-slate-300 p-2">50%</td></tr>
        </tbody>
      </table>
    );
  }
  if (examId === "writing-test-13") {
    return (
      <table className="w-full text-left border-collapse border border-slate-300 mt-6 text-sm">
        <thead><tr className="bg-slate-100"><th className="border border-slate-300 p-2">Town Library</th><th className="border border-slate-300 p-2">Annual Visitors</th><th className="border border-slate-300 p-2">Book Borrowings</th></tr></thead>
        <tbody>
          <tr><td className="border border-slate-300 p-2 font-semibold">Town A</td><td className="border border-slate-300 p-2">120,000</td><td className="border border-slate-300 p-2">180,000</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">Town B</td><td className="border border-slate-300 p-2">85,000</td><td className="border border-slate-300 p-2">110,000</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">Town C</td><td className="border border-slate-300 p-2">50,000</td><td className="border border-slate-300 p-2">60,000</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">Town D</td><td className="border border-slate-300 p-2">25,000</td><td className="border border-slate-300 p-2">30,000</td></tr>
        </tbody>
      </table>
    );
  }
  if (examId === "writing-test-14") {
    return (
      <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
          <p className="font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">2015 Food Waste</p>
          <ul className="space-y-2 font-medium text-slate-700">
            <li><span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-2"></span>Households: 45%</li>
            <li><span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Supermarkets: 25%</li>
            <li><span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>Restaurants: 20%</li>
            <li><span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>Agriculture: 10%</li>
          </ul>
        </div>
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
          <p className="font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">2025 Food Waste (Projected)</p>
          <ul className="space-y-2 font-medium text-slate-700">
            <li><span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>Agriculture: 35%</li>
            <li><span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-2"></span>Households: 25%</li>
            <li><span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Supermarkets: 20%</li>
            <li><span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>Restaurants: 20%</li>
          </ul>
        </div>
      </div>
    );
  }
  if (examId === "writing-test-15") {
    return (
      <div className="mt-6 grid grid-cols-2 gap-4 text-sm font-semibold text-slate-700">
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50 text-center">
          <p className="font-black text-slate-900 mb-3 text-lg">Before Construction</p>
          <div className="space-y-2">
            <div className="p-3 bg-green-100 border border-green-300 rounded text-green-800">Central Palm Trees</div>
            <div className="p-3 bg-yellow-100 border border-yellow-300 rounded text-yellow-800">Natural West Beach</div>
            <div className="p-3 bg-emerald-100 border border-emerald-300 rounded text-emerald-800">Open Grassland</div>
          </div>
        </div>
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50 text-center">
          <p className="font-black text-slate-900 mb-3 text-lg">After Resort Construction</p>
          <div className="space-y-2">
            <div className="p-3 bg-sky-100 border border-sky-300 rounded text-sky-800">Over-water Accommodation Huts</div>
            <div className="p-3 bg-indigo-100 border border-sky-300 rounded text-indigo-800">Central Reception & Restaurant</div>
            <div className="p-2 bg-slate-700 border border-slate-800 rounded text-white">South Boat Pier & Swimming Zone</div>
          </div>
        </div>
      </div>
    );
  }
  
  if (examId === "writing-test-16") {
    return (
      <table className="w-full text-left border-collapse border border-slate-300 mt-6 text-sm">
        <thead><tr className="bg-slate-100"><th className="border border-slate-300 p-2">Vehicle Type</th><th className="border border-slate-300 p-2">2015 Sales</th><th className="border border-slate-300 p-2">2020 Sales</th><th className="border border-slate-300 p-2">2025 (Projected)</th></tr></thead>
        <tbody>
          <tr><td className="border border-slate-300 p-2 font-semibold">Petrol / Diesel Cars</td><td className="border border-slate-300 p-2">80 Million</td><td className="border border-slate-300 p-2">65 Million</td><td className="border border-slate-300 p-2">45 Million</td></tr>
          <tr><td className="border border-slate-300 p-2 font-semibold">Electric Vehicles (EVs)</td><td className="border border-slate-300 p-2">1 Million</td><td className="border border-slate-300 p-2">5 Million</td><td className="border border-slate-300 p-2">30 Million</td></tr>
        </tbody>
      </table>
    );
  }
  if (examId === "writing-test-17") {
    return (
      <div className="mt-6 space-y-3 text-xs font-semibold text-slate-700">
        <p className="text-sm font-bold text-slate-900 border-b pb-2">Employment Rate 6 Months Post-Graduation (2022)</p>
        <div className="flex items-center gap-2"><div className="w-[95%] bg-emerald-500 h-5 rounded-r"></div> Medicine (95%)</div>
        <div className="flex items-center gap-2"><div className="w-[88%] bg-blue-500 h-5 rounded-r"></div> Engineering (88%)</div>
        <div className="flex items-center gap-2"><div className="w-[78%] bg-indigo-500 h-5 rounded-r"></div> Business (78%)</div>
        <div className="flex items-center gap-2"><div className="w-[55%] bg-amber-500 h-5 rounded-r"></div> Arts (55%)</div>
      </div>
    );
  }
  if (examId === "writing-test-18") {
    return (
      <div className="flex flex-col items-center gap-2 mt-6 text-sm font-bold text-slate-700">
        <div className="p-3 border-2 border-amber-600 rounded-lg bg-amber-50 w-64 text-center">1. Roasting Raw Beans</div>
        <div className="text-amber-600">↓</div>
        <div className="p-3 border-2 border-amber-600 rounded-lg bg-amber-50 w-64 text-center">2. Coarse Grinding & Hot Water Brewing</div>
        <div className="text-amber-600">↓</div>
        <div className="p-3 border-2 border-amber-600 rounded-lg bg-amber-50 w-64 text-center">3. Vacuum Evaporation & Concentration</div>
        <div className="text-amber-600">↓</div>
        <div className="p-3 border-2 border-amber-600 rounded-lg bg-amber-50 w-64 text-center">4. Sub-zero Freeze Drying & Granulation</div>
      </div>
    );
  }
  if (examId === "writing-test-19") {
    return (
      <div className="mt-6 grid grid-cols-2 gap-6 text-sm">
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
          <p className="font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">2010 Energy Waste</p>
          <ul className="space-y-2 font-medium text-slate-700">
            <li><span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-2"></span>Space Heating: 50%</li>
            <li><span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Water Heating: 25%</li>
            <li><span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>Lighting: 15%</li>
            <li><span className="inline-block w-3 h-3 bg-purple-500 rounded-full mr-2"></span>Electronics: 10%</li>
          </ul>
        </div>
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50">
          <p className="font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">2020 Energy Waste</p>
          <ul className="space-y-2 font-medium text-slate-700">
            <li><span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-2"></span>Space Heating: 45%</li>
            <li><span className="inline-block w-3 h-3 bg-purple-500 rounded-full mr-2"></span>Electronics: 25%</li>
            <li><span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>Water Heating: 25%</li>
            <li><span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>Lighting: 5%</li>
          </ul>
        </div>
      </div>
    );
  }
  if (examId === "writing-test-20") {
    return (
      <div className="mt-6 grid grid-cols-2 gap-4 text-sm font-semibold text-slate-700">
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50 text-center">
          <p className="font-black text-slate-900 mb-3 text-lg">Before Sea Wall</p>
          <div className="space-y-2">
            <div className="p-3 bg-yellow-100 border border-yellow-300 rounded text-yellow-800">Unprotected Beach</div>
            <div className="p-3 bg-red-100 border border-red-300 rounded text-red-800">Low-lying Houses</div>
            <div className="p-3 bg-slate-200 border border-slate-300 rounded">Exposed Coastal Road</div>
          </div>
        </div>
        <div className="p-4 border-2 border-slate-200 rounded-xl bg-slate-50 text-center">
          <p className="font-black text-slate-900 mb-3 text-lg">After Sea Wall & Protection</p>
          <div className="space-y-2">
            <div className="p-3 bg-blue-100 border border-blue-300 rounded text-blue-800">Concrete Sea Wall & Wave Breakers</div>
            <div className="p-3 bg-sky-100 border border-sky-300 rounded text-sky-800">Pedestrian Promenade & Seating</div>
            <div className="p-2 bg-slate-700 border border-slate-800 rounded text-white">Elevated Road Embankment & Floodgate</div>
          </div>
        </div>
      </div>
    );
  }
  return null;



}

export default function WritingTest({ exam }) {
  const { applyStats } = useUser();
  const [mounted, setMounted] = useState(false);

  const tasksList = Array.isArray(exam?.tasks)
    ? exam.tasks
    : Array.isArray(exam?.questions) && typeof exam.questions[0] === "object"
      ? exam.questions
      : [];

  const hasMultipleTasks = tasksList.length > 0;

  const [activeIdx, setActiveIdx] = useState(0);
  const [texts, setTexts] = useState({});
  const [results, setResults] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [startedAt] = useState(() => Date.now());

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="skeleton h-96 rounded-2xl" />;

  const activeQuestion = hasMultipleTasks
    ? tasksList[activeIdx]
    : {
        prompt: exam?.prompt || "",
        minWords: exam?.minWords ?? 250,
        sampleAnswer: exam?.sampleAnswer || null,
        type: exam?.taskType || "task2",
      };

  const currentText = texts[activeIdx] || "";
  const currentResult = results[activeIdx] || null;
  const words = currentText.split(/\s+/).filter(Boolean).length;
  const minWords = activeQuestion.minWords ?? exam?.minWords ?? 250;

  async function submit() {
    if (words < 20) {
      setError("Please write at least 20 words for feedback.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const data = await apiPost("/api/score/writing", {
        examId: exam.id,
        taskId: activeQuestion.id || `task-${activeIdx}`,
        text: currentText,
        timeTaken: Math.round((Date.now() - startedAt) / 1000),
      });
      setResults((prev) => ({ ...prev, [activeIdx]: data }));
      if (data.stats) applyStats(data.stats);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-4">
      {hasMultipleTasks && (
        <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {tasksList.map((q, i) => (
            <button
              key={q.id || i}
              type="button"
              onClick={() => {
                setError("");
                setActiveIdx(i);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                activeIdx === i
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {q.type === "task1" ? "Task 1" : q.type === "task2" ? "Task 2" : `Task ${i + 1}`}
            </button>
          ))}
        </div>
      )}

      <div className="warm-card p-6">
        <span className="badge-blue">
          {hasMultipleTasks
            ? activeQuestion.type === "task1"
              ? "Task 1"
              : activeQuestion.type === "task2"
                ? "Task 2"
                : `Task ${activeIdx + 1}`
            : "Question"}
        </span>
        
        <div className="mt-4 whitespace-pre-wrap font-medium leading-relaxed text-slate-800">
          {activeQuestion.prompt || (
            <span className="text-slate-400 italic">No prompt found for this task. Check exam.tasks data.</span>
          )}
        </div>

        {/* Dynamic Task 1 Visual Injection */}
        {activeQuestion.type === "task1" && <Task1Visual examId={exam.id} />}

        {activeQuestion.sampleAnswer && (
          <details className="group mt-6 border-t border-slate-200 pt-4">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900">
              <Sparkles size={16} className="text-[#0284C7]" />
              Show Sample Answer
            </summary>
            <div className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
              {activeQuestion.sampleAnswer}
            </div>
          </details>
        )}
      </div>

      {currentResult ? (
        <div className="space-y-4">
          <div className="warm-card p-6 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Overall band {currentResult.aiUsed ? "Â· AI examiner" : "Â· quick estimate"}
            </p>
            <p className="text-5xl font-black tracking-tight text-slate-900">{currentResult.overall}</p>
            <p className="mt-1 text-sm text-slate-600">
              {currentResult.wordCount} words Â· target {currentResult.minWords}+
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Task Achievement", currentResult.task],
              ["Coherence & Cohesion", currentResult.coherence],
              ["Lexical Resource", currentResult.lexical],
              ["Grammar Range & Accuracy", currentResult.grammar],
            ].map(([label, band]) => (
              <div key={label} className="warm-card p-4 text-center">
                <p className="text-2xl font-black text-slate-900">{band ?? "â€”"}</p>
                <p className="text-xs font-semibold text-slate-600">{label}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="warm-card p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <CheckCircle2 size={18} className="text-emerald-500" /> Strengths
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {(currentResult.strengths ?? []).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="warm-card p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <AlertCircle size={18} className="text-[#D97706]" /> To improve
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {(currentResult.improvements ?? []).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
          {currentResult.corrected && (
            <div className="warm-card p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <Sparkles size={18} className="text-[#0284C7]" /> Examiner rewrite
              </h3>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
                {currentResult.corrected}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={() => setResults((prev) => ({ ...prev, [activeIdx]: null }))}
            className="btn-secondary"
          >
            Try this task again
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={`text-sm font-semibold ${words >= minWords ? "text-emerald-600" : "text-slate-500"}`}>
              {words} / {minWords}+ words
            </p>
            <Timer seconds={(exam.durationMin || 60) * 60} onExpire={submit} />
          </div>
          <textarea
            className="warm-input min-h-[320px] leading-relaxed"
            placeholder="Write your essay hereâ€¦"
            value={currentText}
            onChange={(e) => setTexts((prev) => ({ ...prev, [activeIdx]: e.target.value }))}
          />
          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
          )}
          <button type="button" onClick={submit} disabled={submitting} className="btn-primary w-full sm:w-auto">
            {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} strokeWidth={1.75} />}
            {submitting ? "AI is markingâ€¦" : "Get AI band score"}
          </button>
        </div>
      )}
    </div>
  );
}
