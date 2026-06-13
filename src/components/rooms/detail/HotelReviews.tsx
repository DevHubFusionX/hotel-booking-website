"use client";

import { useState } from "react";
import type { HotelReview, SentimentAnalysis } from "@/types";

interface HotelReviewsProps {
  reviews: {
    data: HotelReview[];
    total: number;
    sentimentAnalysis?: SentimentAnalysis;
  } | null;
  hotelId: string;
}

// ─── Simulated / Fallback Data for Mock Rooms ─────────────────────────────────

const SIMULATED_REVIEWS: HotelReview[] = [
  {
    averageScore: 10,
    country: "FR",
    type: "couple",
    name: "Isabelle Moreau",
    date: "2026-04-12T00:00:00Z",
    headline: "Unmatched luxury with panoramic city views!",
    language: "en",
    pros: "From the moment we arrived, we were enveloped in pure luxury. The Presidential Suite exceeded every expectation — the butler was impeccable and the views are something out of a dream.",
    cons: "Absolutely nothing. It was perfection from start to finish.",
    source: "DevHubFusionX Resort"
  },
  {
    averageScore: 9,
    country: "GB",
    type: "solo",
    name: "James Whitfield",
    date: "2026-03-24T00:00:00Z",
    headline: "Simply unrivaled stay",
    language: "en",
    pros: "Lumière Grand is simply unrivaled. The spa treatments were transcendent, the Michelin-starred dinner was unforgettable, and the staff remembered my name everywhere I went.",
    cons: "Check-in took slightly longer than expected, but the glass of champagne made up for it.",
    source: "DevHubFusionX Resort"
  },
  {
    averageScore: 10,
    country: "JP",
    type: "couple",
    name: "Yuki Tanaka",
    date: "2026-02-15T00:00:00Z",
    headline: "Every detail was thoughtfully curated",
    language: "en",
    pros: "Every detail was thoughtfully curated. The pillow menu, the in-room fragrance, the personalised welcome note — I felt like royalty. Already planning my return stay.",
    cons: "None.",
    source: "DevHubFusionX Resort"
  }
];

const SIMULATED_SENTIMENT: SentimentAnalysis = {
  categories: [
    { name: "Cleanliness", rating: 9.8, description: "Flawless housekeeping, pristine bathrooms, and high-quality room products." },
    { name: "Service", rating: 9.7, description: "Highly trained staff, personalized butler services, and immediate responsiveness." },
    { name: "Location", rating: 9.9, description: "Perfect central location with breathtaking views and easy access to local landmarks." },
    { name: "Room Quality", rating: 9.6, description: "Plush king bedding, premium materials, and state-of-the-art smart home integration." },
    { name: "Amenities", rating: 9.5, description: "Exceptional spa access, rooftop infinity pool, and high-speed fiber WiFi." },
    { name: "Value for Money", rating: 9.2, description: "Premium pricing that is well-justified by the unmatched luxury and quality." },
    { name: "Food and Beverage", rating: 9.6, description: "Michelin-starred breakfast options, mini-bars, and exceptional in-room dining." },
    { name: "Overall Experience", rating: 9.7, description: "Highly satisfying stay that creates lasting luxury memories." }
  ],
  pros: ["Exceptional Butler Service", "Stunning City/Ocean Views", "Michelin-starred Dining", "World-class Spa Rituals"],
  cons: ["Premium rates", "High occupancy makes booking in advance necessary"]
};

interface ReviewCardProps {
  review: HotelReview;
  getTravelerTypeLabel: (type: string) => string;
  formatDate: (date: string) => string;
}

function ReviewCard({ review, getTravelerTypeLabel, formatDate }: ReviewCardProps) {
  const [isProsExpanded, setIsProsExpanded] = useState(false);
  const [isConsExpanded, setIsConsExpanded] = useState(false);

  const textLimit = 220;
  const isProsLong = (review.pros?.length || 0) > textLimit;
  const isConsLong = (review.cons?.length || 0) > textLimit;

  const displayPros = isProsLong && !isProsExpanded
    ? review.pros.substring(0, textLimit).trim() + "..."
    : review.pros;

  const displayCons = isConsLong && !isConsExpanded
    ? review.cons.substring(0, textLimit).trim() + "..."
    : review.cons;

  return (
    <div className="bg-stone-900/30 border border-stone-850 rounded-2xl p-6 md:p-8 hover:border-stone-800 transition-all duration-350 shadow-xs relative">
      
      {/* Reviewer Meta & Score */}
      <div className="flex justify-between items-start gap-4 mb-5">
        <div>
          <h4 className="text-stone-100 text-[14.5px] font-medium mb-1">
            {review.name || "Anonymous Guest"}
          </h4>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-stone-500 text-[11px] font-light">
            {review.type && <span>{getTravelerTypeLabel(review.type)}</span>}
            {review.type && review.country && <span>•</span>}
            {review.country && <span className="uppercase">{review.country}</span>}
            {(review.type || review.country) && review.date && <span>•</span>}
            {review.date && <span>Chronicle: {formatDate(review.date)}</span>}
          </div>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl text-[13.5px] font-semibold shrink-0 bg-amber-500/10 border border-amber-400/20 text-amber-400">
          {review.averageScore.toFixed(1)}
        </div>
      </div>

      {/* Headline */}
      {review.headline && (
        <h5 className="text-stone-300 text-[14.5px] font-serif font-light mb-4 italic">
          "{review.headline}"
        </h5>
      )}

      {/* Pros and Cons */}
      <div className="space-y-4">
        {review.pros && (
          <div className="flex gap-3 items-start">
            <span className="text-emerald-400 font-semibold text-xs mt-0.5 shrink-0">✓</span>
            <div className="text-stone-400 text-[13.5px] font-light leading-relaxed">
              <p className="inline">{displayPros}</p>
              {isProsLong && (
                <button
                  onClick={() => setIsProsExpanded(!isProsExpanded)}
                  className="ml-2.5 text-amber-400 font-medium underline text-[12px] cursor-pointer hover:text-amber-300"
                >
                  {isProsExpanded ? "Read Less" : "Read More"}
                </button>
              )}
            </div>
          </div>
        )}
        {review.cons && (
          <div className="flex gap-3 items-start">
            <span className="text-amber-400/60 font-medium text-xs mt-1 shrink-0">✦</span>
            <div className="text-stone-400 text-[13.5px] font-light leading-relaxed">
              <p className="inline">{displayCons}</p>
              {isConsLong && (
                <button
                  onClick={() => setIsConsExpanded(!isConsExpanded)}
                  className="ml-2.5 text-amber-400 font-medium underline text-[12px] cursor-pointer hover:text-amber-300"
                >
                  {isConsExpanded ? "Read Less" : "Read More"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Source */}
      {review.source && (
        <div className="text-right text-[10px] text-stone-600 uppercase tracking-widest mt-6">
          via {review.source}
        </div>
      )}
    </div>
  );
}

export default function HotelReviews({ reviews, hotelId }: HotelReviewsProps) {
  const isMock = !hotelId || !reviews || reviews.total === 0;
  const reviewList = isMock ? SIMULATED_REVIEWS : reviews.data;
  const totalReviews = isMock ? SIMULATED_REVIEWS.length : reviews.total;
  const sentiment = isMock ? SIMULATED_SENTIMENT : reviews.sentimentAnalysis;

  const avgScore = isMock
    ? (SIMULATED_REVIEWS.reduce((sum, r) => sum + r.averageScore, 0) / SIMULATED_REVIEWS.length).toFixed(1)
    : (reviewList.reduce((sum, r) => sum + r.averageScore, 0) / (reviewList.length || 1)).toFixed(1);

  // States
  const [filterType, setFilterType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [visibleCount, setVisibleCount] = useState<number>(3);

  const getTravelerTypeLabel = (type: string) => {
    return type
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
    } catch {
      return dateString;
    }
  };

  const travelerTypes = Array.from(new Set(reviewList.map((r) => r.type))).filter(Boolean);

  const filteredReviews = reviewList
    .filter((r) => filterType === "all" || r.type === filterType)
    .sort((a, b) => {
      if (sortBy === "highest") return b.averageScore - a.averageScore;
      if (sortBy === "lowest") return a.averageScore - b.averageScore;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

  return (
    <div className="space-y-12">
      {/* Summary Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-stone-100 text-2xl font-serif font-light mb-1">
            Chronicles of Past Stays
          </h3>
          <p className="text-stone-400 text-[13.5px] font-light">
            Verified diaries recorded from {totalReviews} previous residents.
          </p>
        </div>

        {/* Score Ring */}
        <div className="flex items-center gap-5 bg-stone-900/40 p-5 rounded-2xl border border-stone-850/60 w-fit">
          <div className="text-center">
            <p className="text-amber-400 text-3xl font-semibold leading-none">
              {avgScore}
            </p>
            <p className="text-stone-500 text-[9px] uppercase tracking-wider mt-1">
              Index / 10
            </p>
          </div>
          <div className="h-8 w-px bg-stone-800" />
          <div>
            <div className="flex items-center gap-0.5 text-amber-400 text-[10px] mb-0.5">
              {"★".repeat(Math.round(parseFloat(avgScore) / 2) || 5)}
              {"☆".repeat(5 - (Math.round(parseFloat(avgScore) / 2) || 5))}
            </div>
            <p className="text-stone-300 text-[13px] font-medium">
              {parseFloat(avgScore) >= 8.5 ? "Exceptional" : parseFloat(avgScore) >= 7.5 ? "Very Good" : "Good"}
            </p>
          </div>
        </div>
      </div>

      {/* AI Sentiment analysis */}
      {sentiment && (
        <div className="bg-stone-900/20 rounded-3xl p-6 md:p-8 border border-stone-850">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-amber-400 text-xs">✦</span>
            <h3 className="text-stone-200 text-[12px] font-semibold uppercase tracking-wider">
              AI Atmosphere Assessment
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Category progress */}
            <div className="space-y-4">
              <h4 className="text-stone-300 text-[13px] font-medium mb-3">
                Atmosphere Indexes
              </h4>
              <div className="space-y-4">
                {sentiment.categories.map((cat) => (
                  <div key={cat.name} className="group">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="text-stone-400 text-[13px] font-light">
                        {cat.name}
                      </span>
                      <span className="text-amber-400 text-[12px] font-medium">
                        {cat.rating.toFixed(1)} / 10
                      </span>
                    </div>
                    {/* Progress Bar */}
                    <div className="h-1 w-full bg-stone-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full transition-all duration-500"
                        style={{ width: `${cat.rating * 10}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pros/Cons lists */}
            <div className="flex flex-col justify-between gap-6">
              {/* Pros */}
              <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-5">
                <h5 className="text-emerald-400 text-[13px] font-medium mb-3 flex items-center gap-1.5">
                  <span className="text-emerald-400">✓</span> Highly Celebrated
                </h5>
                <ul className="space-y-2">
                  {sentiment.pros.map((pro, i) => (
                    <li key={i} className="text-stone-400 text-[13px] font-light flex items-start gap-2">
                      <span className="text-emerald-500 shrink-0">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div className="bg-stone-900/40 border border-stone-850 rounded-2xl p-5">
                <h5 className="text-stone-300 text-[13px] font-medium mb-3 flex items-center gap-1.5">
                  <span className="text-stone-500">✦</span> Noteworthy Insights
                </h5>
                <ul className="space-y-2">
                  {sentiment.cons.map((con, i) => (
                    <li key={i} className="text-stone-400 text-[13px] font-light flex items-start gap-2">
                      <span className="text-stone-600 shrink-0">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Individual list */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-850 pb-5">
          <h3 className="text-stone-200 text-[15px] font-serif font-light">
            Chronicle Logs ({filteredReviews.length})
          </h3>

          <div className="flex flex-wrap items-center gap-3">
            {/* Type */}
            <div className="flex items-center gap-2">
              <label htmlFor="traveler-type" className="text-stone-500 text-[10px] font-semibold uppercase tracking-wider">
                Type:
              </label>
              <select
                id="traveler-type"
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setVisibleCount(3);
                }}
                className="bg-stone-900 border border-stone-800 text-stone-300 text-[12px] rounded-full px-3.5 py-1.5 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="all">All Travelers</option>
                {travelerTypes.map((type) => (
                  <option key={type} value={type}>
                    {getTravelerTypeLabel(type)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <label htmlFor="sort-order" className="text-stone-500 text-[10px] font-semibold uppercase tracking-wider">
                Sort:
              </label>
              <select
                id="sort-order"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-stone-900 border border-stone-800 text-stone-300 text-[12px] rounded-full px-3.5 py-1.5 focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="highest">Highest Score</option>
                <option value="lowest">Lowest Score</option>
              </select>
            </div>
          </div>
        </div>

        {/* List render */}
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12 text-stone-500 font-light text-[14px]">
            No chronicles match this filter.
          </div>
        ) : (
          <div className="space-y-5">
            {filteredReviews.slice(0, visibleCount).map((review, i) => (
              <ReviewCard
                key={i}
                review={review}
                getTravelerTypeLabel={getTravelerTypeLabel}
                formatDate={formatDate}
              />
            ))}

            {visibleCount < filteredReviews.length && (
              <div className="text-center pt-2">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 3)}
                  className="px-5 py-2.5 rounded-full border border-stone-800 text-stone-300 text-[13px] font-medium hover:bg-stone-900/60 hover:text-white transition-all duration-300 cursor-pointer"
                >
                  Show More Chronicles
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
