"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  href?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium tracking-widest uppercase transition-all duration-300 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-stone-900 text-white hover:bg-stone-700 focus-visible:ring-stone-900",
    outline:
      "border border-stone-900 text-stone-900 bg-transparent hover:bg-stone-900 hover:text-white focus-visible:ring-stone-900",
    ghost:
      "bg-transparent text-white hover:bg-white/10 border border-white/30 focus-visible:ring-white",
    gold:
      "bg-amber-600 text-white hover:bg-amber-500 focus-visible:ring-amber-600",
  };

  const sizes = {
    sm: "text-[10px] px-5 py-2.5 rounded-sm",
    md: "text-[11px] px-7 py-3.5 rounded-sm",
    lg: "text-xs px-10 py-4 rounded-sm",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
