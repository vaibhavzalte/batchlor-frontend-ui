"use client"

import React from "react";

export default function RightSidebar() {
  const categories = [
    ["Rooms", 128],
    ["Roommates", 86],
    ["Vacancies", 54],
    ["Food Stalls", 32],
    ["Mess", 18],
    ["Study Rooms", 24],
  ];

  const locations = ["Hinjawadi", "Baner", "Wakad", "Aundh", "FC Road"];

  return (
    <aside className="hidden lg:flex w-80 flex-col gap-6 p-6">
      <div className="bg-card rounded-2xl p-4 shadow-sm ring-1 ring-foreground/5">
        <h3 className="font-semibold">Browse Categories</h3>
        <ul className="mt-3 space-y-2">
          {categories.map(([name, count]) => (
            <li key={String(name)} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-3"><span className="bg-muted/30 rounded-full p-2 inline-block" />{name}</span>
              <span className="text-muted-foreground">{count}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-card rounded-2xl p-4 shadow-sm ring-1 ring-foreground/5">
        <h3 className="font-semibold">Popular Locations</h3>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          {locations.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>

      <div className="bg-card rounded-2xl p-4 shadow-sm ring-1 ring-foreground/5">
        <div className="text-sm font-medium">Post your listing</div>
        <div className="text-xs text-muted-foreground mt-1">Reach thousands of bachelors looking for accommodations and services.</div>
        <div className="mt-3">
          <button className="w-full rounded-md bg-white border border-muted/20 py-2">Post Now</button>
        </div>
      </div>
    </aside>
  );
}
