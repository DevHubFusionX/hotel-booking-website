import Link from "next/link";

interface BookingConfirmationProps {
  bookingId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  price: number;
}

export default function BookingConfirmation({
  bookingId,
  roomName,
  checkIn,
  checkOut,
  price,
}: BookingConfirmationProps) {
  return (
    <div className="bg-white border border-stone-200 rounded-3xl p-10 lg:p-14 text-center max-w-2xl mx-auto shadow-xs animate-fade-in">
      {/* Icon */}
      <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 text-2xl font-light">
        ✓
      </div>

      <p className="text-stone-400 text-[12px] font-semibold tracking-[0.3em] uppercase mb-3">
        Reservation Confirmed
      </p>
      <h2
        className="text-3xl md:text-4xl text-stone-900 font-light mb-6"
        style={{ fontFamily: "var(--font-sans), sans-serif" }}
      >
        Your Sanctuary Awaits
      </h2>

      <p className="text-stone-500 text-[15px] font-light leading-relaxed max-w-md mx-auto mb-10">
        Thank you for booking your stay. Your reservation at DevHubFusionX is successfully registered under confirmation ID:
      </p>

      {/* Confirmation Code Card */}
      <div className="bg-stone-50 rounded-2xl py-6 px-8 max-w-sm mx-auto mb-10 border border-stone-150">
        <span className="text-[10px] text-stone-400 tracking-[0.2em] uppercase block mb-1">
          Confirmation ID
        </span>
        <span
          className="text-stone-900 text-2xl font-semibold tracking-wider"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          {bookingId}
        </span>
      </div>

      {/* Booking Details List */}
      <div className="max-w-md mx-auto border-t border-stone-100 pt-8 mb-10 flex flex-col gap-4 text-left text-[14px] font-light text-stone-500">
        <div className="flex justify-between">
          <span>Selected Suite</span>
          <span className="text-stone-900 font-normal">{roomName}</span>
        </div>
        <div className="flex justify-between">
          <span>Dates</span>
          <span className="text-stone-900 font-normal">
            {new Date(checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric" })} - {new Date(checkOut).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Check-in Time</span>
          <span className="text-stone-900 font-normal">03:00 PM</span>
        </div>
        <div className="flex justify-between">
          <span>Check-out Time</span>
          <span className="text-stone-900 font-normal">11:00 AM</span>
        </div>
      </div>

      <div className="border-t border-stone-100 pt-8 flex flex-col sm:flex-row justify-center gap-4">
        <Link
          href="/rooms"
          className="px-8 py-3 bg-stone-950 text-white rounded-full text-[14px] font-medium hover:bg-stone-850 transition-colors"
        >
          Explore More Stays
        </Link>
        <Link
          href="/"
          className="px-8 py-3 border border-stone-200 text-stone-700 rounded-full text-[14px] font-light hover:bg-stone-50 transition-colors"
        >
          Back To Home
        </Link>
      </div>
    </div>
  );
}
