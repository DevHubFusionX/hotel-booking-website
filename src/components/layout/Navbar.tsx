"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** Custom SVG logo — letter "D" with hotel arch/doorway motif */
function LogoIcon({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background fill */}
      <rect x="0" y="0" width="40" height="40" rx="10" fill={dark ? "#1c1917" : "none"} />
      {/* Outer rounded square border */}
      <rect x="1" y="1" width="38" height="38" rx="10" stroke="currentColor" strokeWidth="1.5" />
      {/* The "D" shape — formed as a hotel arch/doorway */}
      <path
        d="M14 10 L14 30 L22 30 C28 30 31 25.5 31 20 C31 14.5 28 10 22 10 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinejoin="round"
      />
      {/* Inner arch (hotel entrance doorway) */}
      <path
        d="M18 30 L18 21 C18 18 19.5 16.5 22 16.5 C24.5 16.5 26 18 26 21 L26 30"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      {/* Keystone accent at top of arch */}
      <circle cx="22" cy="15" r="1" fill="currentColor" />
    </svg>
  );
}

const NAV_ITEMS = [
  { label: "Explore Stays", href: "/rooms" },
  { label: "My Bookings", href: "/bookings" },
];

// Pages with white/light backgrounds where navbar needs dark text
const LIGHT_BG_ROUTES = ["/booking", "/rooms", "/bookings"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Determine if the current page has a light background
  // Exact match for /rooms (listing page) but NOT /rooms/[slug] (detail page with dark hero)
  const isLightPage = pathname === "/booking" || pathname === "/rooms" || pathname === "/bookings";

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentScrollY = window.scrollY;

      // Check if scrolled past top threshold
      setScrolled(currentScrollY > 60);

      // Smart hide/show logic
      if (currentScrollY < 10) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 150) {
        // Scrolling down -> hide navbar
        setVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up -> show navbar
        setVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [sidebarOpen]);

  // On light pages (or after scroll on any page), use dark text
  const useDarkText = isLightPage || scrolled;

  return (
    <>
      <header
        id="navbar"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 pointer-events-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          visible ? "translate-y-0" : "translate-y-[-120%]"
        )}
      >
        <div className="container mx-auto px-6 lg:px-12 mt-5 flex items-center justify-between">
          {/* ─── Left: Logo (independent, no pill) ─── */}
          <Link
            href="/"
            className="pointer-events-auto flex items-center gap-2.5 shrink-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            {/* SVG Logo */}
            <div
              className={cn(
                "rounded-xl transition-all duration-700 flex items-center justify-center shadow-lg",
                scrolled
                  ? "bg-stone-950 p-1.5"
                  : isLightPage ? "bg-stone-950 p-1.5" : "bg-transparent p-0"
              )}
            >
              <LogoIcon
                dark={useDarkText}
                className={cn(
                  "transition-all duration-700",
                  useDarkText ? "text-white w-8 h-8" : "text-white w-10 h-10"
                )}
              />
            </div>

            {/* Full brand name — collapses on scroll */}
            <span
              className={cn(
                "flex items-center gap-0.5 overflow-hidden whitespace-nowrap transition-all duration-700",
                scrolled ? "w-0 opacity-0" : "w-auto opacity-100"
              )}
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              <span className={cn("text-[20px] font-bold tracking-tight", useDarkText ? "text-stone-900" : "text-white")}>DevHub</span>
              <span className={cn("text-[20px] font-light tracking-tight", useDarkText ? "text-stone-500" : "text-white opacity-80")}>FusionX</span>
            </span>
          </Link>

          {/* ─── Right: Nav pill (desktop) ─── */}
          <nav
            className={cn(
              "pointer-events-auto hidden md:flex items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] rounded-full border",
              scrolled
                ? "bg-stone-950/70 backdrop-blur-2xl shadow-2xl px-2 py-1.5 gap-1 border-white/10"
                : isLightPage
                  ? "bg-stone-100 backdrop-blur-xl px-3 py-2 gap-1 border-stone-200"
                  : "bg-white/10 backdrop-blur-xl px-3 py-2 gap-1 border-white/15"
            )}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-light tracking-wide uppercase rounded-full transition-all duration-300",
                  scrolled
                    ? "text-white text-[11px] px-3 py-1.5 hover:bg-white/10"
                    : isLightPage
                      ? "text-stone-700 text-[13px] px-4 py-2 hover:bg-stone-200"
                      : "text-white text-[13px] px-4 py-2 hover:bg-white/10"
                )}
              >
                {item.label}
              </Link>
            ))}

            <div
              className={cn(
                "w-px mx-1 transition-all duration-500",
                scrolled ? "h-4 bg-white/20" : isLightPage ? "h-5 bg-stone-300" : "h-5 bg-white/20"
              )}
            />

            <Link
              href="/booking"
              className={cn(
                "font-medium tracking-wide uppercase rounded-full transition-all duration-300",
                scrolled
                  ? "bg-white text-stone-950 text-[11px] px-4 py-1.5 hover:bg-stone-200"
                  : isLightPage
                    ? "bg-stone-950 text-white text-[12px] px-5 py-2 hover:bg-stone-800"
                    : "bg-white text-stone-950 text-[12px] px-5 py-2 hover:bg-stone-200"
              )}
            >
              Book Now
            </Link>
          </nav>

          {/* ─── Mobile: Hamburger (only visible on mobile) ─── */}
          <button
            onClick={() => setSidebarOpen(true)}
            className={cn(
              "pointer-events-auto md:hidden rounded-full backdrop-blur-xl flex items-center justify-center transition-all duration-300 shadow-lg",
              scrolled
                ? "w-9 h-9 bg-stone-950 border border-white/10 text-white"
                : isLightPage
                  ? "w-10 h-10 bg-stone-100 border border-stone-200 text-stone-900 hover:bg-stone-200"
                  : "w-10 h-10 bg-white/10 border border-white/15 text-white hover:bg-white hover:text-stone-900"
            )}
            aria-label="Open menu"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {/* ─── Mobile Sidebar Overlay ─── */}
      <div
        className={cn(
          "fixed inset-0 z-100 transition-all duration-500",
          sidebarOpen ? "visible" : "invisible"
        )}
      >
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500",
            sidebarOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Sidebar Panel */}
        <div
          className={cn(
            "absolute top-0 right-0 h-full w-[85vw] max-w-sm bg-stone-950 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            sidebarOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-white/10">
            <Link
              href="/"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-2 text-white"
            >
              <LogoIcon className="w-8 h-8 text-white" />
              <span style={{ fontFamily: "var(--font-sans), sans-serif" }}>
                <span className="text-[16px] font-bold tracking-tight">DevHub</span>
                <span className="text-[16px] font-light opacity-80 tracking-tight">FusionX</span>
              </span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-stone-900 transition-all"
              aria-label="Close menu"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Sidebar Nav Links */}
          <div className="flex-1 flex flex-col px-8 py-10 gap-2">
            {NAV_ITEMS.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className="text-white/70 text-[28px] font-light tracking-tight hover:text-white transition-colors duration-300 py-3"
                style={{
                  fontFamily: "var(--font-sans), sans-serif",
                  transitionDelay: sidebarOpen ? `${i * 50}ms` : "0ms",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Sidebar Footer */}
          <div className="px-8 py-8 border-t border-white/10 flex flex-col gap-3">
            <Link
              href="/rooms"
              onClick={() => setSidebarOpen(false)}
              className="block w-full py-3.5 bg-white text-stone-950 rounded-full text-[15px] font-medium text-center hover:bg-stone-200 transition-colors"
            >
              Explore Stays
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
