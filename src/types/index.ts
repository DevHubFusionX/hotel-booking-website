// ─── Room Types ───────────────────────────────────────────────────────────────

export type RoomCategory = "suite" | "deluxe" | "standard" | "villa";

export interface Room {
  id: string;
  slug: string;
  name: string;
  category: RoomCategory;
  description: string;
  shortDescription: string;
  price: number; // per night in USD
  capacity: number; // max guests
  size: number; // in sqft
  bedType: string;
  amenities: string[];
  images: string[];
  featured: boolean;
  available: boolean;
}

// ─── Testimonial Types ────────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  avatar: string;
  rating: number;
  review: string;
  stayDate: string;
  roomStayed: string;
}

// ─── Amenity Types ────────────────────────────────────────────────────────────

export interface Amenity {
  id: string;
  icon: string;
  title: string;
  description: string;
  image?: string;
}

// ─── Gallery Types ────────────────────────────────────────────────────────────

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "rooms" | "dining" | "spa" | "exterior" | "events";
}

// ─── Booking Types ────────────────────────────────────────────────────────────

export interface BookingFormData {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: RoomCategory | "";
}

// ─── Navigation Types ─────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

// ─── LiteAPI Review Types ──────────────────────────────────────────────────────

export interface HotelReview {
  averageScore: number;
  country: string;
  type: string;
  name: string;
  date: string;
  headline: string;
  language: string;
  pros: string;
  cons: string;
  source: string;
}

export interface SentimentCategory {
  name: string;
  rating: number;
  description: string;
}

export interface SentimentAnalysis {
  categories: SentimentCategory[];
  pros: string[];
  cons: string[];
}

export interface HotelReviewsResponse {
  data: HotelReview[];
  total: number;
  sentimentAnalysis?: SentimentAnalysis;
}

