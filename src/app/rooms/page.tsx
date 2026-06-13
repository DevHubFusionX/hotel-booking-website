import type { Metadata } from "next";
import { fetchHotels } from "@/lib/api";
import RoomsPageHero from "@/components/rooms/RoomsPageHero";
import RoomsGrid from "@/components/rooms/RoomsGrid";

export const metadata: Metadata = {
  title: "Rooms & Suites | DevHubFusionX Resort",
  description:
    "Browse and filter our curated collection of luxury stays at DevHubFusionX Resort. Find your perfect sanctuary.",
};

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function RoomsPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const search = typeof resolvedParams.search === "string" ? resolvedParams.search : "";
  const destination = typeof resolvedParams.destination === "string" ? resolvedParams.destination : "New York";
  const placeId = typeof resolvedParams.placeId === "string" ? resolvedParams.placeId : "";

  // Fetch initial hotels for the specified destination (defaults to New York)
  const rooms = await fetchHotels({ cityName: destination, placeId, limit: 12 });

  return (
    <>
      <RoomsPageHero totalCount={rooms.length} />
      <RoomsGrid
        initialRooms={rooms}
        initialSearchQuery={search}
        initialDestination={destination}
      />
    </>
  );
}
