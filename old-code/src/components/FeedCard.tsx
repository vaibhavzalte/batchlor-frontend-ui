"use client"

import React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type Props = {
  title: string;
  location?: string;
  price?: string;
  tags?: string[];
  author?: string;
};

export default function FeedCard({ title, location, price, tags = [], author }: Props) {
  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm ring-1 ring-foreground/5 flex items-center gap-4">
      <div className="flex items-start gap-3">
        <Avatar size="default">
          <AvatarFallback>{author ? author[0] : "B"}</AvatarFallback>
        </Avatar>
      </div>

      <div className="flex-1">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-base font-semibold text-foreground truncate">{title}</div>
            <div className="text-sm text-muted-foreground mt-1 truncate">{location} • {price}</div>
          </div>

          <div className="w-36 h-20 rounded-lg bg-gray-200 shrink-0" />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {tags.map((t) => {
              const key = t.toLowerCase();
              let cls = "bg-muted/40 text-muted-foreground";
              if (key.includes("available")) cls = "bg-green-100 text-green-700";
              else if (key.includes("male") || key.includes("female")) cls = "bg-blue-50 text-blue-700";
              else if (key.includes("students")) cls = "bg-orange-100 text-orange-700";
              else if (key.includes("street") || key.includes("food")) cls = "bg-pink-50 text-pink-700";
              else if (key.includes("any gender") || key.includes("2 sharing")) cls = "bg-violet-50 text-violet-700";

              return (
                <span key={t} className={`text-xs px-2 py-1 rounded-full ${cls}`}>{t}</span>
              );
            })}
          </div>

          <div className="text-xs text-muted-foreground">10:30 AM</div>
        </div>
      </div>
    </div>
  );
}
