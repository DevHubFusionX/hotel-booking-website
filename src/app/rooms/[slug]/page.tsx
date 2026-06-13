import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { 
  fetchHotels, 
  fetchHotelDetails, 
  fetchLanguages 
} from "@/lib/api";
import { ROOMS } from "@/lib/constants";
import DetailGallery from "@/components/rooms/detail/DetailGallery";
import DetailInfo from "@/components/rooms/detail/DetailInfo";
import BookingSidebar from "@/components/rooms/detail/BookingSidebar";
import ImageGallery from "@/components/rooms/detail/ImageGallery";
import SimilarRooms from "@/components/rooms/detail/SimilarRooms";
import LanguageSelector from "@/components/rooms/detail/LanguageSelector";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    lang?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const lang = resolvedSearchParams.lang;
  
  let room = null;
  if (slug.startsWith("hotel-")) {
    const hotelId = slug.replace("hotel-", "");
    room = await fetchHotelDetails(hotelId, { language: lang });
  }
  if (!room) {
    room = ROOMS.find((r) => r.slug === slug);
  }
  if (!room) return { title: "Room Not Found" };
  return {
    title: `${room.name} | DevHubFusionX Resort`,
    description: room.description,
  };
}

export async function generateStaticParams() {
  return ROOMS.map((r) => ({ slug: r.slug }));
}

export default async function RoomDetailPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const lang = resolvedSearchParams.lang;
  const checkIn = resolvedSearchParams.checkIn;
  const checkOut = resolvedSearchParams.checkOut;
  const guests = resolvedSearchParams.guests;
  
  let room: any = null;
  let hotelId = "";
  
  const languagesList = await fetchLanguages();

  if (slug.startsWith("hotel-")) {
    hotelId = slug.replace("hotel-", "");
    room = await fetchHotelDetails(hotelId, { language: lang });
  }

  if (!room) {
    room = ROOMS.find((r) => r.slug === slug);
  }
  
  if (!room) notFound();

  // Fetch similar rooms for recommendation
  const allRooms = await fetchHotels({ limit: 12 });

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans animate-fade-in">
      
      {/* Hero Header Image */}
      <DetailGallery 
        images={room.images} 
        roomName={room.name} 
        category={room.category}
        city={room.city}
        rating={room.rating}
        reviewCount={room.reviewCount}
        available={room.available}
        languagesList={languagesList}
        currentLang={lang || "en"}
      />

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left: Hotel Details (7/12) */}
            <div className="lg:col-span-7">
              <DetailInfo room={room} />
            </div>

            {/* Right: Booking Sidebar (5/12) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="bg-white border border-stone-200 rounded-3xl p-1.5 shadow-lg">
                <BookingSidebar 
                  room={room} 
                  initialCheckIn={checkIn}
                  initialCheckOut={checkOut}
                  initialGuests={guests ? Number(guests) : undefined}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <div className="border-t border-stone-100 bg-stone-50 py-16">
        <ImageGallery room={room} />
      </div>

      {/* Similar Stays */}
      <div className="border-t border-stone-100 bg-white py-16">
        <SimilarRooms rooms={allRooms} currentSlug={slug} />
      </div>

    </div>
  );
}
