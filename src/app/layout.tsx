import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DevHubFusionX Resort | Where Luxury Meets Serenity",
    template: "%s | DevHubFusionX Resort",
  },
  description:
    "Experience unparalleled luxury at DevHubFusionX Resort. World-class rooms, Michelin-starred dining, award-winning spa, and impeccable concierge service in the heart of the city.",
  keywords: ["luxury hotel", "boutique hotel", "fine dining", "spa", "suites", "DevHubFusionX Resort"],
  openGraph: {
    type: "website",
    siteName: "DevHubFusionX Resort",
    title: "DevHubFusionX Resort | Where Luxury Meets Serenity",
    description: "Experience unparalleled luxury at DevHubFusionX Resort.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased bg-white text-stone-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
