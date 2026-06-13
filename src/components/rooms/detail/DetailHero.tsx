import type { Room } from "@/types";
import Link from "next/link";

interface DetailHeroProps {
  room: Room;
}

export default function DetailHero({ room }: DetailHeroProps) {
  return (
    <section className="relative h-[75vh] min-h-[550px] overflow-hidden">
      {/* Full-bleed background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${room.images[0]}')` }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/30" />

      {/* Breadcrumb at top */}
      <div className="absolute top-28 left-0 right-0 z-10">
        <div className="container mx-auto px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-[13px] text-white/60 font-light">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/rooms" className="hover:text-white transition-colors">
              Rooms & Suites
            </Link>
            <span>/</span>
            <span className="text-white">{room.name}</span>
          </nav>
        </div>
      </div>

      {/* Bottom content overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pb-12">
        <div className="container mx-auto px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            {/* Left: Title + Tags */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-[12px] font-light tracking-wide uppercase border border-white/20">
                  {room.category}
                </span>
                {room.available ? (
                  <span className="px-4 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md text-emerald-300 text-[12px] font-light tracking-wide border border-emerald-400/30">
                    Available
                  </span>
                ) : (
                  <span className="px-4 py-1.5 rounded-full bg-red-500/20 backdrop-blur-md text-red-300 text-[12px] font-light tracking-wide border border-red-400/30">
                    Unavailable
                  </span>
                )}
              </div>
              <h1
                className="text-white text-4xl md:text-5xl lg:text-[56px] font-normal leading-[1.1] tracking-tight max-w-2xl"
                style={{ fontFamily: "var(--font-sans), sans-serif" }}
              >
                {room.name}
              </h1>
            </div>

            {/* Right: Quick stats pills */}
            <div className="flex items-center gap-4 flex-wrap">
              {[
                { label: room.size + " sq ft", icon: "⬡" },
                { label: room.bedType, icon: "◈" },
                { label: "Up to " + room.capacity, icon: "◇" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white text-[13px] font-light"
                >
                  <span className="text-white/50 text-xs">{stat.icon}</span>
                  {stat.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
