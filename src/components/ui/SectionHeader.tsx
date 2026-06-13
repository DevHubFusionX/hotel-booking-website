import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-16",
        align === "center" && "text-center",
        align === "left" && "text-left",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-xs font-light tracking-widest uppercase mb-4",
            light ? "text-white/60" : "text-stone-500"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-4xl md:text-5xl font-normal leading-[1.15] tracking-tight mb-5",
          light ? "text-white" : "text-stone-900"
        )}
        style={{ fontFamily: "var(--font-sans), sans-serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-[15px] font-light leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
            light ? "text-white/70" : "text-stone-600"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
