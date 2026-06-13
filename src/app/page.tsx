import type { Metadata } from "next";
import HeroSection from "@/components/landing/HeroSection";
import AmenitiesSection from "@/components/landing/AmenitiesSection";
import RoomsSection from "@/components/landing/RoomsSection";
import GallerySection from "@/components/landing/GallerySection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import CTASection from "@/components/landing/CTASection";

export const metadata: Metadata = {
  title: "DevHubFusionX Resort | Where Luxury Meets Serenity",
  description:
    "Experience unparalleled luxury at DevHubFusionX Resort — world-class suites, Michelin-starred dining, and an award-winning spa in the heart of the city.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AmenitiesSection />
      <RoomsSection />
      <GallerySection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
