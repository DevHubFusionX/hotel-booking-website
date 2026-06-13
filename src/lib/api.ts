import type { Room, HotelReviewsResponse } from "@/types";
import { ROOMS } from "@/lib/constants";

const API_BASE = "https://api.liteapi.travel/v3.0/data";

/**
 * Fetch hotels from LiteAPI and map them to our Room type.
 * Falls back to local ROOMS constant on failure.
 */
export async function fetchHotels(options?: {
  countryCode?: string;
  cityName?: string;
  placeId?: string;
  limit?: number;
}): Promise<Room[]> {
  const {
    countryCode,
    cityName,
    placeId,
    limit = 12,
  } = options || {};

  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) return ROOMS;

    const params = new URLSearchParams();
    if (placeId) {
      params.append("placeId", placeId);
    } else {
      params.append("countryCode", countryCode || "US");
      params.append("cityName", cityName || "New York");
    }
    params.append("limit", String(limit));

    const res = await fetch(`${API_BASE}/hotels?${params}`, {
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) return ROOMS;

    const json = await res.json();
    if (!json?.data?.length) return ROOMS;

    return json.data.map((hotel: any, index: number) => {
      const rawDesc =
        hotel.hotelDescription || hotel.description || "An elegant stay.";
      const cleanDesc = rawDesc.replace(/<[^>]*>?/gm, "").trim();

      return {
        id: hotel.id || String(index),
        slug: `hotel-${hotel.id || index}`,
        name: hotel.name || "Luxury Suite",
        category: mapCategory(hotel.stars),
        description: cleanDesc,
        shortDescription:
          cleanDesc.length > 100
            ? cleanDesc.substring(0, 100) + "..."
            : cleanDesc,
        price: hotel.rates?.[0]?.price || 300 + index * 75,
        capacity: 2,
        size: 500 + index * 50,
        bedType: "King",
        amenities: ["WiFi", "Pool", "Spa", "Fitness"],
        images: [hotel.main_photo || "/images/rooms/presidential-1.jpg"],
        featured: index < 4,
        available: true,
        stars: hotel.stars || 4,
        city: hotel.city || cityName || "Select Location",
        rating: hotel.rating || 0,
        reviewCount: hotel.reviewCount || 0,
      } as Room & { stars: number; city: string; rating: number; reviewCount: number };
    });
  } catch (error) {
    console.error("LiteAPI fetch failed:", error);
    return ROOMS;
  }
}

export async function fetchHotelDetails(
  hotelId: string,
  options?: {
    timeout?: number;
    language?: string;
    advancedAccessibilityOnly?: boolean;
  }
): Promise<Room | null> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) return null;

    const params = new URLSearchParams();
    params.append("hotelId", hotelId);
    if (options?.timeout !== undefined) {
      params.append("timeout", String(options.timeout));
    }
    if (options?.language) {
      params.append("language", options.language);
    }
    if (options?.advancedAccessibilityOnly !== undefined) {
      params.append("advancedAccessibilityOnly", String(options.advancedAccessibilityOnly));
    }

    const res = await fetch(`${API_BASE}/hotel?${params.toString()}`, {
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const json = await res.json();
    const hotel = json?.data;
    if (!hotel) return null;

    const rawDesc = hotel.hotelDescription || hotel.description || "An elegant stay.";
    const cleanDesc = rawDesc.replace(/<[^>]*>?/gm, "").trim();

    // Map photo library safely
    const photos = hotel.photos && hotel.photos.length > 0 
      ? hotel.photos 
      : [hotel.main_photo || "/images/rooms/presidential-1.jpg"];

    // Map amenities safely
    const hotelAmenities = hotel.amenities && hotel.amenities.length > 0
      ? hotel.amenities.slice(0, 8)
      : ["WiFi", "Pool", "Spa", "Fitness", "Room Service", "Bar"];

    return {
      id: hotel.id,
      slug: `hotel-${hotel.id}`,
      name: hotel.name || "Luxury Suite",
      category: mapCategory(hotel.stars),
      description: cleanDesc,
      shortDescription:
        cleanDesc.length > 100
          ? cleanDesc.substring(0, 100) + "..."
          : cleanDesc,
      price: hotel.rates?.[0]?.price || 350,
      capacity: 2,
      size: 550,
      bedType: "King",
      amenities: hotelAmenities,
      images: photos,
      featured: true,
      available: true,
      stars: hotel.stars || 4,
      city: hotel.city || "New York",
      rating: hotel.rating || 0,
      reviewCount: hotel.reviewCount || 0,
      location: hotel.location || null,
    } as Room & { stars: number; city: string; rating: number; reviewCount: number; location?: { latitude: number; longitude: number } | null };
  } catch (error) {
    console.error("LiteAPI single hotel fetch failed:", error);
    return null;
  }
}

export async function fetchHotelReviews(
  hotelId: string,
  options?: {
    limit?: number;
    offset?: number;
    timeout?: number;
    getSentiment?: boolean;
    language?: string;
  }
): Promise<HotelReviewsResponse | null> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) return null;

    const params = new URLSearchParams();
    params.append("hotelId", hotelId);
    if (options?.limit !== undefined) {
      params.append("limit", String(options.limit));
    }
    if (options?.offset !== undefined) {
      params.append("offset", String(options.offset));
    }
    if (options?.timeout !== undefined) {
      params.append("timeout", String(options.timeout));
    }
    if (options?.getSentiment !== undefined) {
      params.append("getSentiment", String(options.getSentiment));
    }
    if (options?.language) {
      params.append("language", options.language);
    }

    const res = await fetch(`${API_BASE}/reviews?${params.toString()}`, {
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const json = await res.json();
    return {
      data: json.data || [],
      total: json.total || 0,
      sentimentAnalysis: json.sentimentAnalysis,
    };
  } catch (error) {
    console.error("LiteAPI reviews fetch failed:", error);
    return null;
  }
}

function mapCategory(stars?: number): string {
  if (!stars) return "standard";
  if (stars >= 5) return "suite";
  if (stars >= 4) return "deluxe";
  if (stars >= 3) return "standard";
  return "standard";
}

export async function searchHotelsSemantically(query: string): Promise<any[]> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) return [];

    const params = new URLSearchParams({ query });
    const res = await fetch(`${API_BASE}/hotels/semantic-search?${params.toString()}`, {
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) return [];

    const json = await res.json();
    if (!json?.data?.length) return [];

    return json.data.map((hotel: any) => {
      const amenitiesList = hotel.tags || ["WiFi", "Pool", "Spa", "Fitness"];
      return {
        id: hotel.id,
        slug: `hotel-${hotel.id}`,
        name: hotel.name || "Luxury Suite",
        category: "standard",
        description: hotel.story || hotel.description || "An elegant stay.",
        shortDescription: hotel.story ? (hotel.story.length > 100 ? hotel.story.substring(0, 100) + "..." : hotel.story) : "An elegant stay.",
        price: hotel.price || 250,
        capacity: 2,
        size: 500,
        bedType: "King",
        amenities: amenitiesList,
        images: [hotel.main_photo || "/images/rooms/presidential-1.jpg"],
        featured: false,
        available: true,
        stars: hotel.starRating || 4,
        city: hotel.city || "Select Location",
        rating: hotel.rating || 0,
        reviewCount: hotel.reviewCount || 0,
        score: hotel.score || 1,
      } as Room & { stars: number; city: string; rating: number; reviewCount: number; score: number };
    });
  } catch (error) {
    console.error("Semantic search failed:", error);
    return [];
  }
}

export async function fetchWeather(
  latitude: number,
  longitude: number,
  options?: {
    startDate?: string;
    endDate?: string;
    units?: "metric" | "imperial";
  }
): Promise<any | null> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) return null;

    const getSafeDate = (offset: number) => {
      const d = new Date();
      d.setDate(d.getDate() + offset);
      return d.toISOString().split("T")[0];
    };

    const start = options?.startDate || getSafeDate(1);
    const end = options?.endDate || getSafeDate(7);
    const units = options?.units || "metric";

    const params = new URLSearchParams({
      latitude: String(latitude),
      longitude: String(longitude),
      startDate: start,
      endDate: end,
      units,
    });

    const res = await fetch(`${API_BASE}/weather?${params.toString()}`, {
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      next: { revalidate: 1800 },
    });

    if (!res.ok) return null;

    const json = await res.json();
    return json?.weatherData?.[0]?.detailedWeatherData || null;
  } catch (error) {
    console.error("Weather fetch failed:", error);
    return null;
  }
}

export async function fetchLanguages(): Promise<{ code: string; name: string }[]> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) return [];

    const res = await fetch(`${API_BASE}/languages`, {
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      next: { revalidate: 86400 },
    });

    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    console.error("Languages fetch failed:", error);
    return [];
  }
}

export async function fetchChains(): Promise<{ id: number; name: string }[]> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) return [];

    const res = await fetch(`${API_BASE}/chains`, {
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      next: { revalidate: 86400 },
    });

    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    console.error("Chains fetch failed:", error);
    return [];
  }
}

export async function fetchHotelTypes(): Promise<{ id: number; name: string }[]> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) return [];

    const res = await fetch(`${API_BASE}/hotelTypes`, {
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      next: { revalidate: 86400 },
    });

    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    console.error("Hotel types fetch failed:", error);
    return [];
  }
}

export async function fetchFacilities(): Promise<any[]> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) return [];

    const res = await fetch(`${API_BASE}/facilities`, {
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      next: { revalidate: 86400 },
    });

    if (!res.ok) return [];
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    console.error("Facilities fetch failed:", error);
    return [];
  }
}

const LITEAPI_API_BASE = "https://api.liteapi.travel/v3.0";
const LITEAPI_BOOK_BASE = "https://book.liteapi.travel/v3.0";

export async function fetchHotelRates(body: {
  hotelIds: string[];
  occupancies: { rooms?: number; adults: number; children?: number[] }[];
  currency: string;
  guestNationality: string;
  checkin: string;
  checkout: string;
  timeout?: number;
  roomMapping?: boolean;
}) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) throw new Error("API Key is missing");

    const res = await fetch(`${LITEAPI_API_BASE}/hotels/rates`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      body: JSON.stringify(body),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || `API error ${res.status}`);
    }
    return json;
  } catch (error: any) {
    console.error("fetchHotelRates failed:", error);
    throw error;
  }
}

export async function fetchHotelMinRates(body: {
  hotelIds: string[];
  occupancies: { adults: number; children?: number[] }[];
  currency: string;
  guestNationality: string;
  checkin: string;
  checkout: string;
  timeout?: number;
}) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) throw new Error("API Key is missing");

    const res = await fetch(`${LITEAPI_API_BASE}/hotels/min-rates`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      body: JSON.stringify(body),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || `API error ${res.status}`);
    }
    return json;
  } catch (error: any) {
    console.error("fetchHotelMinRates failed:", error);
    throw error;
  }
}

export async function fetchPrebookById(prebookId: string, includeCreditBalance?: boolean) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) throw new Error("API Key is missing");

    const url = new URL(`${LITEAPI_BOOK_BASE}/prebooks/${prebookId}`);
    if (includeCreditBalance !== undefined) {
      url.searchParams.append("includeCreditBalance", String(includeCreditBalance));
    }

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || `API error ${res.status}`);
    }
    return json;
  } catch (error: any) {
    console.error("fetchPrebookById failed:", error);
    throw error;
  }
}

export async function createPrebook(body: {
  offerId: string;
  usePaymentSdk?: boolean;
  voucherCode?: string;
  addons?: {
    addon: string;
    value: number;
    currency: string;
    addonDetails: {
      package_id: number;
      destination_code: string;
      start_date: string;
      end_date: string;
    };
  }[];
  bedTypeIds?: string[];
  includeCreditBalance?: boolean;
}) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) throw new Error("API Key is missing");

    const res = await fetch(`${LITEAPI_BOOK_BASE}/rates/prebook`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      body: JSON.stringify(body),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || `API error ${res.status}`);
    }
    return json;
  } catch (error: any) {
    console.error("createPrebook failed:", error);
    throw error;
  }
}

export async function completeBooking(body: {
  prebookId: string;
  holder: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  guests: {
    occupancyNumber: number;
    firstName: string;
    lastName: string;
    email?: string;
  }[];
  payment: {
    method: string;
  };
}) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) throw new Error("API Key is missing");

    const res = await fetch(`${LITEAPI_BOOK_BASE}/rates/book`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        accept: "application/json",
        "X-API-Key": apiKey,
      },
      body: JSON.stringify(body),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || `API error ${res.status}`);
    }
    return json;
  } catch (error: any) {
    console.error("completeBooking failed:", error);
    throw error;
  }
}

export async function listBookings(params?: {
  clientReference?: string;
  guestId?: string;
  timeout?: number;
}) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (!apiKey) throw new Error("API Key is missing");

    const url = new URL(`${LITEAPI_BOOK_BASE}/bookings`);
    if (params?.clientReference) {
      url.searchParams.append("clientReference", params.clientReference);
    }
    if (params?.guestId) {
      url.searchParams.append("guestId", params.guestId);
    }
    if (params?.timeout !== undefined) {
      url.searchParams.append("timeout", String(params.timeout));
    }

    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        accept: "application/json",
        "X-API-Key": apiKey,
      },
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || `API error ${res.status}`);
    }
    return json;
  } catch (error: any) {
    console.error("listBookings failed:", error);
    throw error;
  }
}

