import { NextResponse } from "next/server";

const CURATED_DESTINATIONS = [
  { cityName: "New York", placeId: "ChIJOwg_06VPwokRYv534hhWAW0", countryName: "United States" },
  { cityName: "London", placeId: "ChIJdd4hrwug2EcRmSrJAdeepnQ", countryName: "United Kingdom" },
  { cityName: "Paris", placeId: "ChIJD7fiBh9u5kcRYJSMaMOCCwQ", countryName: "France" },
  { cityName: "Tokyo", placeId: "ChIJ51t_7a6IGGARg51t_7a6IGA", countryName: "Japan" },
  { cityName: "Rome", placeId: "ChIJu46S-wBcLxMRow51t_7a6IGA", countryName: "Italy" },
  { cityName: "Miami", placeId: "ChIJE5w_14VPwokRYv534hhWAW0", countryName: "United States" },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query")?.toLowerCase() || "";

  if (!query) {
    return NextResponse.json({ destinations: CURATED_DESTINATIONS });
  }

  const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;

  if (apiKey) {
    try {
      // Fetch matching places from Google Places via LiteAPI
      const res = await fetch(
        `https://api.liteapi.travel/v3.0/data/places?textQuery=${encodeURIComponent(query)}&type=hotel&language=en`,
        {
          headers: {
            accept: "application/json",
            "X-API-Key": apiKey,
          },
        }
      );

      if (res.ok) {
        const json = await res.json();
        if (json?.data?.length) {
          const apiDestinations = json.data.map((place: any) => ({
            cityName: place.name || query,
            placeId: place.placeId,
            countryName: place.description || "Location Description",
          }));
          return NextResponse.json({ destinations: apiDestinations });
        }
      }
    } catch (error) {
      console.error("LiteAPI places fetch failed:", error);
    }
  }

  // Fallback to Curated List
  const filtered = CURATED_DESTINATIONS.filter(
    (d) =>
      d.cityName.toLowerCase().includes(query) ||
      d.countryName.toLowerCase().includes(query)
  );

  return NextResponse.json({ destinations: filtered });
}
