"use client";

import { cn } from "@/lib/utils";

interface ViewToggleProps {
  view: "grid" | "list";
  onViewChange: (view: "grid" | "list") => void;
}

export default function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-1 bg-stone-100 rounded-full p-1">
      <button
        onClick={() => onViewChange("grid")}
        className={cn(
          "w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300",
          view === "grid" ? "bg-white shadow-sm text-stone-900" : "text-stone-400 hover:text-stone-600"
        )}
        aria-label="Grid view"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      </button>
      <button
        onClick={() => onViewChange("list")}
        className={cn(
          "w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300",
          view === "list" ? "bg-white shadow-sm text-stone-900" : "text-stone-400 hover:text-stone-600"
        )}
        aria-label="List view"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>
    </div>
  );
}
