import type { NavLink, Room, Amenity, Testimonial } from "@/types";

// ─── Site Config ──────────────────────────────────────────────────────────────

export const SITE_NAME = "DevHubFusionX Resort";
export const SITE_TAGLINE = "Where Luxury Meets Serenity";
export const SITE_DESCRIPTION =
  "Experience unparalleled luxury at Lumière Grand Hotel. Nestled in the heart of the city, we offer world-class accommodations, fine dining, and rejuvenating spa services.";
export const SITE_EMAIL = "reservations@lumieregrand.com";
export const SITE_PHONE = "+1 (800) 555-LUXE";
export const SITE_ADDRESS = "12 Avenue des Lumières, Monte Vista, CA 94102";

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Explore Stays", href: "/rooms" },
];

// ─── Rooms Data ───────────────────────────────────────────────────────────────

export const ROOMS: Room[] = [
  {
    id: "1",
    slug: "presidential-suite",
    name: "Presidential Suite",
    category: "suite",
    description:
      "Our crown jewel — a sprawling 2,200 sq ft sanctuary of refinement. The Presidential Suite features a private terrace with panoramic city views, a grand piano, private butler service, and a custom marble bath.",
    shortDescription: "Unmatched luxury with panoramic city views & butler service.",
    price: 1200,
    capacity: 4,
    size: 2200,
    bedType: "King",
    amenities: ["Private Terrace", "Butler Service", "Grand Piano", "Marble Bath", "Jacuzzi", "Smart Home Controls", "Mini Bar", "Espresso Machine"],
    images: ["/images/rooms/presidential-1.jpg", "/images/rooms/presidential-2.jpg"],
    featured: true,
    available: true,
  },
  {
    id: "2",
    slug: "ocean-villa",
    name: "Ocean Villa",
    category: "villa",
    description:
      "A private standalone villa with direct pool access and sweeping ocean vistas. Features an open-plan living area, outdoor rain shower, and a curated minibar stocked with premium selections.",
    shortDescription: "Private villa with pool access and ocean vistas.",
    price: 950,
    capacity: 3,
    size: 1800,
    bedType: "King",
    amenities: ["Private Pool", "Ocean View", "Outdoor Shower", "Living Room", "Kitchenette", "Mini Bar", "Smart TV", "Terrace"],
    images: ["/images/rooms/villa-1.jpg", "/images/rooms/villa-2.jpg"],
    featured: true,
    available: true,
  },
  {
    id: "3",
    slug: "deluxe-king",
    name: "Deluxe King Room",
    category: "deluxe",
    description:
      "Spacious and elegantly appointed, the Deluxe King Room blends classic grandeur with modern comforts. Enjoy city or garden views, a luxurious rain shower, and our signature pillow menu.",
    shortDescription: "Elegant comfort with city or garden views.",
    price: 420,
    capacity: 2,
    size: 650,
    bedType: "King",
    amenities: ["City/Garden View", "Rain Shower", "Pillow Menu", "Smart TV", "Espresso Machine", "Mini Bar", "Bathrobe & Slippers"],
    images: ["/images/rooms/deluxe-king-1.jpg", "/images/rooms/deluxe-king-2.jpg"],
    featured: true,
    available: true,
  },
  {
    id: "4",
    slug: "classic-twin",
    name: "Classic Twin Room",
    category: "standard",
    description:
      "Perfect for both leisure and business travel, our Classic Twin Room offers refined comfort with two plush queen beds, a dedicated work desk, and all the thoughtful amenities you need.",
    shortDescription: "Refined comfort with two plush queen beds.",
    price: 280,
    capacity: 2,
    size: 480,
    bedType: "Twin Queen",
    amenities: ["Work Desk", "Smart TV", "Coffee Maker", "In-Room Safe", "Mini Bar", "High-Speed WiFi"],
    images: ["/images/rooms/twin-1.jpg", "/images/rooms/twin-2.jpg"],
    featured: false,
    available: true,
  },
];

// ─── Amenities ────────────────────────────────────────────────────────────────

export const AMENITIES: Amenity[] = [
  {
    id: "spa",
    icon: "✦",
    title: "Spa & Wellness",
    description: "Award-winning spa with 14 treatment rooms, thermal pools, and bespoke rituals.",
    image: "/images/hero/hero-bg.jpg",
  },
  {
    id: "dining",
    icon: "◈",
    title: "Fine Dining",
    description: "Three Michelin-starred restaurants offering global cuisine with local soul.",
    image: "/images/hero/cta-bg.jpg",
  },
  {
    id: "pool",
    icon: "◇",
    title: "Infinity Pool",
    description: "A rooftop infinity pool with breathtaking panoramic views of the skyline.",
    image: "/images/hero/hero-bg.jpg",
  },
  {
    id: "concierge",
    icon: "❖",
    title: "24/7 Concierge",
    description: "Personal concierge service to craft every detail of your bespoke stay.",
    image: "/images/hero/cta-bg.jpg",
  },
  {
    id: "fitness",
    icon: "◆",
    title: "Fitness Centre",
    description: "State-of-the-art gym with personal trainers and wellness classes.",
    image: "/images/hero/hero-bg.jpg",
  },
  {
    id: "events",
    icon: "✧",
    title: "Event Spaces",
    description: "Stunning ballrooms and meeting rooms for weddings, galas, and conferences.",
    image: "/images/hero/cta-bg.jpg",
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Isabelle Moreau",
    country: "France",
    avatar: "/images/avatars/isabelle.jpg",
    rating: 5,
    review:
      "From the moment we arrived, we were enveloped in pure luxury. The Presidential Suite exceeded every expectation — the butler was impeccable and the views are something out of a dream.",
    stayDate: "April 2026",
    roomStayed: "Presidential Suite",
  },
  {
    id: "2",
    name: "James Whitfield",
    country: "United Kingdom",
    avatar: "/images/avatars/james.jpg",
    rating: 5,
    review:
      "Lumière Grand is simply unrivaled. The spa treatments were transcendent, the Michelin-starred dinner was unforgettable, and the staff remembered my name everywhere I went.",
    stayDate: "March 2026",
    roomStayed: "Ocean Villa",
  },
  {
    id: "3",
    name: "Yuki Tanaka",
    country: "Japan",
    avatar: "/images/avatars/yuki.jpg",
    rating: 5,
    review:
      "Every detail was thoughtfully curated. The pillow menu, the in-room fragrance, the personalised welcome note — I felt like royalty. Already planning my return stay.",
    stayDate: "February 2026",
    roomStayed: "Deluxe King Room",
  },
];
