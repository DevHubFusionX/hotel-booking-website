"use client";

import { useState } from "react";

const RESTAURANTS = [
  { id: "lum", name: "Lumière (Michelin 3-Star)" },
  { id: "sel", name: "Le Sel (French Bistro)" },
  { id: "kum", name: "Kumo (Rooftop Sushi)" }
];

export default function DiningReservation() {
  const [restaurant, setRestaurant] = useState(RESTAURANTS[0].id);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState("2");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      setIsSubmitted(true);
    }
  };

  const selectedRestName = RESTAURANTS.find((r) => r.id === restaurant)?.name || "";

  return (
    <div className="relative group w-full">
      {/* Glow board effect */}
      <div className="absolute -inset-0.5 bg-linear-to-r from-amber-500/10 to-indigo-500/10 rounded-4xl blur opacity-75 pointer-events-none" />
      <div className="relative bg-stone-900/70 backdrop-blur-2xl rounded-3xl border border-stone-800/80 p-8 shadow-2xl">
        
        {isSubmitted ? (
          <div className="text-center py-10 space-y-5 animate-fade-in">
            <span className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-400 flex items-center justify-center text-xl mx-auto">
              ✓
            </span>
            <div>
              <h3 className="text-stone-100 text-[18px] font-serif font-light">
                Table Reserved Successfully
              </h3>
              <p className="text-stone-400 text-[13px] font-light mt-2 max-w-sm mx-auto">
                We have saved a table for {guests} guests at {selectedRestName} on {date} at {time}. A confirmation summary was dispatched to {email}.
              </p>
            </div>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setName("");
                setEmail("");
              }}
              className="px-6 py-2.5 rounded-full border border-stone-800 hover:bg-stone-800 text-stone-300 text-[12px] font-medium tracking-wide transition-all cursor-pointer"
            >
              Reserve Another Table
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h3 className="text-stone-150 text-[16px] font-serif font-light mb-1">
                Secure a Table
              </h3>
              <p className="text-stone-500 text-[12px] font-light">
                Reserve your dining experience at our signature venues.
              </p>
            </div>

            <div className="space-y-4">
              {/* Restaurant */}
              <div>
                <label htmlFor="dining-rest" className="text-stone-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">
                  Select Venue
                </label>
                <select
                  id="dining-rest"
                  value={restaurant}
                  onChange={(e) => setRestaurant(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-850 text-stone-300 rounded-xl px-4 py-3 text-[13.5px] focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  {RESTAURANTS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date, Time, Guests */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="dining-date" className="text-stone-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">
                    Date
                  </label>
                  <input
                    id="dining-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-850 text-stone-300 rounded-xl px-3.5 py-3 text-[13px] focus:outline-none focus:border-amber-400 cursor-pointer"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="dining-time" className="text-stone-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">
                    Time
                  </label>
                  <input
                    id="dining-time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-850 text-stone-300 rounded-xl px-3.5 py-3 text-[13px] focus:outline-none focus:border-amber-400 cursor-pointer"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="dining-guests" className="text-stone-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">
                    Guests
                  </label>
                  <select
                    id="dining-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-850 text-stone-300 rounded-xl px-3.5 py-3 text-[13px] focus:outline-none focus:border-amber-400 cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
                      <option key={g} value={g}>
                        {g} {g === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="dining-name" className="text-stone-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">
                  Full Name
                </label>
                <input
                  id="dining-name"
                  type="text"
                  placeholder="e.g. Isabelle Moreau"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-850 text-stone-300 rounded-xl px-4 py-3 text-[13.5px] focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="dining-email" className="text-stone-500 text-[10px] font-semibold uppercase tracking-wider block mb-2">
                  Email Address
                </label>
                <input
                  id="dining-email"
                  type="email"
                  placeholder="e.g. guest@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-850 text-stone-300 rounded-xl px-4 py-3 text-[13.5px] focus:outline-none focus:border-amber-400"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-amber-500 hover:bg-amber-600 text-stone-950 text-[12.5px] font-semibold tracking-wide shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 transition-all cursor-pointer"
            >
              Book Selected Table
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
