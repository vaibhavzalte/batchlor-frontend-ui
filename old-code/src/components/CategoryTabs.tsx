"use client"

import React from "react";

const items = [
  { key: "all", label: "All" },
  { key: "rooms", label: "Rooms" },
  { key: "roommates", label: "Roommates" },
  { key: "vacancies", label: "Vacancies" },
  { key: "food", label: "Food Stalls" },
  { key: "mess", label: "Mess" },
  { key: "study", label: "Study Rooms" },
];

export default function CategoryTabs() {
  return (
    <div className="flex items-center gap-3 overflow-x-auto py-3">
      {items.map((it, idx) => (
        <button
          key={it.key}
          className={`min-w-[72px] px-4 py-2 rounded-full text-sm ${idx===0 ? 'chip-primary' : 'chip-secondary'}`}>
          {it.label}
        </button>
      ))}
    </div>
  );
}
