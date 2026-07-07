"use client"

import React from "react";

export default function Navbar() {
  return (
    <header className="w-full bg-transparent py-4">
      <div className="max-w-[1400px] mx-auto flex items-center gap-6 px-6">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-white shadow flex items-center justify-center"> 
            <img src="/file.svg" alt="logo" className="h-6 w-6" />
          </div>
          <div className="hidden sm:block">
            <div className="text-base font-semibold">BachelorSolution</div>
            <div className="text-xs text-muted-foreground">Premium Living</div>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="flex items-center gap-3 w-full max-w-2xl">
            <select className="rounded-lg border px-3 py-2 bg-white text-sm">
              <option>Pune</option>
            </select>
            <div className="flex-1 relative">
              <input placeholder="Search for rooms, flatmates, food, mess..." className="w-full rounded-full border px-4 py-2 text-sm" />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-black text-white rounded-full p-2">🔍</button>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden md:inline-block btn-gradient">+ Post Listing</button>
          <button className="p-2 rounded-full bg-white shadow">🔔</button>
          <div className="h-9 w-9 rounded-full bg-gray-300" />
        </div>
      </div>
    </header>
  );
}
