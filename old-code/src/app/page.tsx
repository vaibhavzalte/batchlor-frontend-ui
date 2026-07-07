
"use client"

import LeftNav from "../components/LeftNav";
import FeedCard from "../components/FeedCard";
import RightSidebar from "../components/RightSidebar";
import CategoryTabs from "../components/CategoryTabs";

const sample = [
  {
    title: "Fully furnished 2BHK flat for rent in Wakad",
    location: "Wakad, Pune",
    price: "₹16,000 / month",
    tags: ["Any Gender", "2 Sharing", "Available from 1 Aug"],
    author: "Rahul Patil",
  },
  {
    title: "Looking for roommate in Hinjawadi",
    location: "Hinjawadi Phase 2",
    price: "₹7,500 / month",
    tags: ["Male Only", "1 Sharing", "Available Now"],
    author: "Amit Verma",
  },
  {
    title: "Spicy Bites – Best Street Food in Baner!",
    location: "Baner, Pune",
    price: "Starting from ₹30",
    tags: ["Street Food", "Budget Friendly", "Must Try"],
    author: "Spicy Bites",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:gap-6" style={{gridTemplateColumns: 'var(--sidebar-width, 280px) minmax(600px,1fr) 320px'}}>
        <LeftNav />

        <main className="space-y-4">
          <CategoryTabs />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-semibold">Home</h1>
              <div className="text-sm text-muted-foreground">Search for rooms, flatmates, food, mess...</div>
            </div>
            <div>
              <button className="rounded-lg bg-primary text-primary-foreground px-4 py-2">Post Listing</button>
            </div>
          </div>

          <div className="space-y-3">
            {sample.map((s) => (
              <FeedCard key={s.title} title={s.title} location={s.location} price={s.price} tags={s.tags} author={s.author} />
            ))}
          </div>
        </main>

        <RightSidebar />
      </div>
    </div>
  );
}
