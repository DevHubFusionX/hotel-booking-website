# LuxeBook - Premium Next.js 16 Hotel Booking Web App

LuxeBook is a state-of-the-art, responsive Hotel Booking and Room Reservation web application. It combines striking minimalist luxury aesthetics with a cutting-edge tech stack: **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **TypeScript**.

The application is fully integrated with **LiteAPI** for real-time travel and hotel booking capabilities, and includes a smart, built-in offline mock fallback—allowing the site to function beautifully out of the box without any setup.

---

## 🌟 Key Features

*   ⚡ **Modern Framework Architecture:** Leverages Next.js 16 and React 19 App Router with server-side page structures and API routes.
*   🔌 **LiteAPI Live Booking Engine:** Integrated live search, real-time rates, room details, facilities, reviews, and pre-booking/booking completion checkout.
*   🔄 **Dual Database Modes (Automatic Fallback):**
    *   **Live Mode:** Connects to the LiteAPI travel catalog using your API key.
    *   **Mock Mode:** Automatically falls back to a locally cached mockup dataset (rooms, amenities, reviews, local storage bookings) if no API key is present—ideal for local demonstrations, portfolio showcases, or small boutique hotels.
*   ☀️ **Live Weather Forecast Widget:** Real-time weather predictions on room detail pages based on geographical coordinates to guide visitor decisions.
*   🎵 **Immersive Ambient Soundtrack:** Ambient sound controls on room detail pages to create a luxury, sensory digital experience.
*   🔍 **Advanced Search & Filter Suite:** Semantic search integration alongside standard price, category, rating, and amenity filters.
*   🧾 **Seamless Booking checkout:** A 3-step checkout wizard (Select room -> Guest Details Checkout -> Confirmation) with booking history stored in LocalStorage.
*   🎨 **Premium Minimalist UI:** Tailored with warm sand & marble tones, custom styling tokens, Playfair Display & Inter typography, and subtle micro-animations.

---

## 🛠️ The Tech Stack

*   **Core:** React 19, Next.js 16
*   **Styling:** Tailwind CSS v4 (vanilla CSS variables tokens setup)
*   **Icons:** Lucide React
*   **Type Safety:** Strict TypeScript implementation
*   **Package Manager:** `pnpm` (Workspace configured)

---

## 📁 Project Structure

```
├── public/                     # Static assets (images, favicon)
├── src/
│   ├── app/                    # Next.js App Router (pages and API routes)
│   │   ├── api/                # API routes (weather, liteapi proxy, mock data endpoints)
│   │   ├── booking/            # Checkout page
│   │   ├── bookings/           # Booking history page
│   │   └── rooms/              # Explore stays list and dynamic detail pages
│   ├── components/             # Reusable UI components
│   │   ├── ui/                 # Basic design system components (buttons, badges, cards)
│   │   ├── layout/             # Shared layout elements (navbar, footer, menus)
│   │   ├── booking/            # Booking flow and summary components
│   │   └── landing/            # Landing page sections
│   ├── lib/                    # API clients, constants, utilities
│   │   ├── api.ts              # LiteAPI client (fetches, bookings, weather)
│   │   ├── constants.ts        # Default data configuration & site metadata
│   │   └── utils.ts            # Helper utilities
│   └── types/                  # TypeScript definitions
```

---

## 🚀 Quick Start

### 1. Prerequisites

Ensure you have **Node.js** (v18 or higher) and **pnpm** installed.

### 2. Install Dependencies

Clone this repository and run:

```bash
pnpm install
```

### 3. Setup Environment Variables

Create a `.env.local` file in the root directory. You can copy the contents of `.env.example`:

```bash
cp .env.example .env.local
```

Configure the variable:

```env
NEXT_PUBLIC_LITE_API_KEY=your_lite_api_key_here
```

> 💡 **No API Key? No Problem!**
> If you leave `NEXT_PUBLIC_LITE_API_KEY` blank or remove it, the application will automatically enter **Mock Mode**. It will load default curated hotel stays and handle booking creations locally using mock endpoint responses.

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 5. Production Build

To build and run the optimized production bundle:

```bash
pnpm build
pnpm start
```

---

## ⚙️ Customization Guide

### Changing Hotel Branding
To customize the website for a specific hotel, edit `src/lib/constants.ts`:
*   Update `SITE_NAME`, `SITE_TAGLINE`, `SITE_DESCRIPTION` to change the layout branding.
*   Edit `SITE_EMAIL`, `SITE_PHONE`, and `SITE_ADDRESS` to match your details.
*   Modify `ROOMS`, `AMENITIES`, and `TESTIMONIALS` arrays to customize the mock/fallback content instantly.

### Styling & Theme customization
LuxeBook uses **Tailwind CSS v4**.
*   Global configurations, color tokens, and custom styling parameters can be customized directly in `src/app/globals.css`.
*   Standard UI building blocks are located in `src/components/ui/` for easy modular edits.

---

## 🌐 Deployment

This application is ready to deploy on **Vercel** with one click. 

1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Import the project into Vercel.
3. (Optional) Set your `NEXT_PUBLIC_LITE_API_KEY` environment variable.
4. Deploy!
