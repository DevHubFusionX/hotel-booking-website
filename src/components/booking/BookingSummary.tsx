import { formatPrice } from "@/lib/utils";

interface BookingSummaryProps {
  roomName: string;
  price: number;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export default function BookingSummary({
  roomName,
  price,
  checkIn,
  checkOut,
  guests,
}: BookingSummaryProps) {
  // Timezone-safe date formatter
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "Select date";
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Calculate nights
  const date1 = new Date(checkIn || Date.now());
  const date2 = new Date(checkOut || Date.now() + 86400000);
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const subtotal = price * nights;
  const resortFee = 45 * nights;
  const taxes = subtotal * 0.147; // 14.7% standard hotel tax
  const total = subtotal + resortFee + taxes;

  return (
    <div className="border border-stone-200 rounded-3xl p-8 bg-stone-50/50 sticky top-28">
      <h3
        className="text-stone-900 text-lg font-normal mb-6"
        style={{ fontFamily: "var(--font-sans), sans-serif" }}
      >
        Reservation Summary
      </h3>

      {/* Room Details */}
      <div className="mb-6 pb-6 border-b border-stone-200/60">
        <p className="text-stone-400 text-[11px] font-medium tracking-[0.2em] uppercase mb-1">
          Selected Stay
        </p>
        <h4
          className="text-stone-900 text-lg font-normal mb-1"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          {roomName || "Luxury Suite"}
        </h4>
        <p className="text-stone-500 text-[14px] font-light">
          {guests} {guests === 1 ? "Guest" : "Guests"}
        </p>
      </div>

      {/* Stay Dates */}
      <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-stone-200/60">
        <div>
          <p className="text-stone-400 text-[11px] font-medium tracking-[0.2em] uppercase mb-1">
            Check-in
          </p>
          <p className="text-stone-800 text-[14px] font-normal">
            {formatDate(checkIn)}
          </p>
        </div>
        <div>
          <p className="text-stone-400 text-[11px] font-medium tracking-[0.2em] uppercase mb-1">
            Check-out
          </p>
          <p className="text-stone-800 text-[14px] font-normal">
            {formatDate(checkOut)}
          </p>
        </div>
      </div>

      {/* Calculations */}
      <div className="flex flex-col gap-3.5 mb-6 pb-6 border-b border-stone-200/60 text-[14px] font-light text-stone-500">
        <div className="flex justify-between">
          <span>
            {formatPrice(price)} × {nights} {nights === 1 ? "night" : "nights"}
          </span>
          <span className="text-stone-900 font-normal">{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Resort Fee</span>
          <span className="text-stone-900 font-normal">{formatPrice(resortFee)}</span>
        </div>
        <div className="flex justify-between">
          <span>Taxes & Fees</span>
          <span className="text-stone-900 font-normal">{formatPrice(taxes)}</span>
        </div>
      </div>

      {/* Total */}
      <div className="flex items-baseline justify-between">
        <span className="text-stone-900 text-[15px] font-normal">Total Stay Price</span>
        <div className="text-right">
          <p
            className="text-3xl font-semibold text-stone-900 tracking-tight"
            style={{ fontFamily: "var(--font-sans), sans-serif" }}
          >
            {formatPrice(total)}
          </p>
          <p className="text-stone-400 text-xs font-light">All taxes included</p>
        </div>
      </div>
    </div>
  );
}
