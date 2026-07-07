"use client"

import React, { useState, useEffect } from "react";

export default function LeftNav() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    // update global CSS var for sidebar width
    const width = collapsed ? '72px' : '280px';
    document.documentElement.style.setProperty('--sidebar-width', width);
  }, [collapsed]);

  const items = [
    { label: "Home", emoji: "🏠" },
    { label: "Rooms", emoji: "🛏️" },
    { label: "Roommates", emoji: "🧑‍🤝‍🧑" },
    { label: "Vacancies", emoji: "📣" },
    { label: "Food Stalls", emoji: "🍔" },
    { label: "Mess", emoji: "🍽️" },
    { label: "Study Rooms", emoji: "📚" },
    { label: "Saved", emoji: "💾" },
    { label: "My Listings", emoji: "📄" },
    { label: "Messages", emoji: "💬" },
  ];

  return (
    <aside className={`hidden lg:flex flex-col gap-6 p-6 sticky top-24 self-start sidebar-border bg-transparent ${collapsed ? 'collapsed' : ''}`}>
      <div className="flex items-center gap-3 px-2">
        <div className={`rounded-full bg-white h-12 w-12 flex items-center justify-center text-black font-medium shadow avatar-short`}>BS</div>
        <div>
          <div className="text-base font-semibold nav-label">BachelorSolution</div>
          <div className="text-sm text-muted-foreground nav-label">Premium Living</div>
        </div>
      </div>

      <nav className="mt-4 flex-1">
        <ul className="space-y-1">
          {items.map((it, idx) => (
            <li key={it.label} className="px-1">
              <button className={`w-full text-left nav-item ${idx===0? 'nav-item-active' : ''}`}>
                <span className="text-lg">{it.emoji}</span>
                <span className="font-medium nav-label">{it.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="rounded-lg bg-card p-4 promo-panel">
        <div className="text-sm font-medium">Find your perfect living space</div>
        <div className="text-xs text-muted-foreground mt-1">Connect with verified bachelors in Pune</div>
        <div className="mt-3">
          <button className="w-full rounded-md btn-gradient">Explore Now</button>
        </div>
      </div>

      <div className="mt-2">
        <button onClick={() => setCollapsed(!collapsed)} className="w-full rounded-md border py-2 text-sm">
          {collapsed ? 'Expand' : 'Collapse'}
        </button>
      </div>
    </aside>
  );
}
