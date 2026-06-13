import { ROOMS } from "@/lib/constants";
import SectionHeader from "@/components/ui/SectionHeader";
import Link from "next/link";
import RoomCard from "@/components/rooms/RoomCard";
import type { Room } from "@/types";

export default async function RoomsSection() {
  // Default to our local constants
  let roomsData: Room[] = ROOMS.filter((r) => r.featured);

  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (apiKey) {
      // Fetching sample hotels in a city to display as our "Rooms" or "Offers" using LiteAPI
      const res = await fetch(
        "https://api.liteapi.travel/v3.0/data/hotels?countryCode=US&cityName=New%20York&limit=3",
        {
          headers: {
            "accept": "application/json",
            "X-API-Key": apiKey,
          },
          next: { revalidate: 3600 },
        }
      );
      
      if (res.ok) {
        const data = await res.json();
        if (data && data.data && data.data.length > 0) {
          // Map external LiteAPI hotel data to our RoomCard format
          roomsData = data.data.slice(0, 3).map((hotel: any, index: number) => {
            const rawDesc = hotel.hotelDescription || hotel.description || "An elegant stay fetched from LiteAPI.";
            const cleanDesc = rawDesc.replace(/<[^>]*>?/gm, '').trim();

            return {
              id: hotel.id || String(index),
              slug: `hotel-${hotel.id || index}`,
              name: hotel.name || "Luxury Suite",
              category: "Exclusive",
              description: cleanDesc,
              shortDescription: cleanDesc.length > 80 ? cleanDesc.substring(0, 80) + "..." : cleanDesc,
              price: hotel.rates?.[0]?.price || 400 + index * 100, // mock price if none provided
              capacity: 2,
              size: 600,
              bedType: "King",
              amenities: ["WiFi", "Pool", "Spa"],
              images: [hotel.main_photo || "/images/rooms/presidential-1.jpg"],
              featured: true,
              available: true,
            };
          });
        }
      }
    }
  } catch (error) {
    console.error("Failed to fetch from LiteAPI:", error);
    // Gracefully fallback to local ROOMS constant
  }

  return (
    <section id="rooms" className="py-16 md:py-24 bg-stone-50 border-b border-stone-100">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 md:mb-16 gap-6">
          <SectionHeader
            eyebrow="Rooms & Suites"
            title="Your Private Sanctuary"
            subtitle="Each room is a masterclass in refined design — an intimate world of comfort, crafted for the discerning traveller."
            align="left"
            className="mb-0 max-w-xl"
          />
          <Link
            href="/rooms"
            className="self-start md:self-end shrink-0 px-6 py-2 rounded-full border border-stone-300 text-stone-900 text-[15px] font-light hover:bg-stone-900 hover:text-white transition-colors"
          >
            View All Rooms
          </Link>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-8 pb-8 -mx-6 px-6 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12 scrollbar-none [&::-webkit-scrollbar]:hidden">
          {roomsData.map((room) => (
            <div key={room.id} className="min-w-[85vw] md:min-w-[400px] lg:min-w-[500px] snap-center shrink-0">
              <RoomCard room={room} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
