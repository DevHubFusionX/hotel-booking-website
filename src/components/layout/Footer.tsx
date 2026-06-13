"use client";

import Link from "next/link";
import { SITE_NAME, SITE_EMAIL } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-stone-950 text-stone-400 py-20 border-t border-stone-900 relative overflow-hidden">
      {/* Decorative ambient background light */}
      <div className="absolute -top-40 left-1/3 w-96 h-96 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="container mx-auto px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-stone-900">
          
          {/* Column 1: Brand & Philosophy (5/12 cols) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <Link
              href="/"
              className="text-white text-[22px] tracking-tight leading-none flex items-center gap-2.5"
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              {/* Hotel door/arch icon */}
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
                <svg viewBox="0 0 40 40" fill="none" className="w-5 h-5 text-amber-300">
                  <path
                    d="M14 10 L14 30 L22 30 C28 30 31 25.5 31 20 C31 14.5 28 10 22 10 Z"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    fill="none"
                  />
                  <path
                    d="M18 30 L18 22 C18 20 19.5 18.5 22 18.5 C24.5 18.5 26 20 26 22 L26 30"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </div>
              <span className="font-bold">DevHub</span>
              <span className="font-light opacity-80">FusionX</span>
            </Link>
            
            <p className="text-[14px] font-light text-stone-500 leading-relaxed max-w-sm">
              Crafting unforgettable memories in the world's most luxurious sanctuaries. We design refined, bespoke travel experiences where every detail is a masterpiece.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-stone-950 transition-all duration-300"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-stone-950 transition-all duration-300"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-stone-950 transition-all duration-300"
                title="Youtube"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
                  <polygon points="10 11 10 15 14 13" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation & Services (3/12 cols) */}
          <div className="md:col-span-3 flex flex-col gap-6">
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest text-[11px]">
              Explore
            </h4>
            <ul className="flex flex-col gap-3.5 text-[13.5px] font-light">
              <li>
                <Link href="/rooms" className="hover:text-white transition-colors duration-300">
                  Luxury Suites
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-white transition-colors duration-300">
                  Book a Sanctuary
                </Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-white transition-colors duration-300">
                  My Reservations
                </Link>
              </li>
              <li>
                <a href={`mailto:${SITE_EMAIL}`} className="hover:text-white transition-colors duration-300">
                  Concierge Support
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter Sign-up (4/12 cols) */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest text-[11px]">
              Newsletter
            </h4>
            <p className="text-[13.5px] font-light text-stone-500 leading-relaxed">
              Subscribe to receive exclusive access to private events, seasonal offers, and news from our worldwide destinations.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center mt-1">
              <input
                type="email"
                required
                placeholder="Enter email address"
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-5 pr-12 text-[13.5px] font-light text-white placeholder:text-stone-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 transition-all"
              />
              <button
                type="submit"
                className="absolute right-1 w-9 h-9 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 flex items-center justify-center transition-colors shadow-lg shadow-amber-400/10 cursor-pointer"
                title="Subscribe"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                  <line x1="22" x2="11" y1="2" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 text-[12.5px] font-light text-stone-550">
          <p>© {currentYear} {SITE_NAME}. All rights reserved.</p>
          <div className="flex flex-wrap gap-8 text-[12px]">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
