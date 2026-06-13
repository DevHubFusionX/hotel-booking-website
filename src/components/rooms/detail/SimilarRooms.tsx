import RoomCard from "@/components/rooms/RoomCard";
import type { Room } from "@/types";

interface SimilarRoomsProps {
  rooms: Room[];
  currentSlug: string;
}

export default function SimilarRooms({ rooms, currentSlug }: SimilarRoomsProps) {
  const similar = rooms.filter((r) => r.slug !== currentSlug).slice(0, 3);
  if (similar.length === 0) return null;

  return (
    <section className="py-24 bg-stone-50 border-t border-stone-100">
      <div className="container mx-auto px-8 lg:px-12">
        <div className="mb-12">
          <p className="text-stone-400 text-[13px] tracking-[0.3em] uppercase mb-3">
            You May Also Like
          </p>
          <h2
            className="text-3xl font-normal text-stone-900 tracking-tight"
            style={{ fontFamily: "var(--font-sans), sans-serif" }}
          >
            Similar Stays
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {similar.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </section>
  );
}
