"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, Star, ArrowRight } from "lucide-react";
import { VILLAS } from "@/data/seedData";
import { useWishlist } from "@/lib/wishlist";

export default function LovedHomesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const { isSaved, toggle } = useWishlist();

  const slideBy = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = window.innerWidth >= 640 ? 20 : 16;
    const step = firstCard ? firstCard.offsetWidth + gap : 220;
    if (direction === "right") {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 16) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (el.scrollLeft <= 16) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      slideBy("right");
    }, 2000);
    return () => clearInterval(timer);
  }, [paused]);

  const toggleLike = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(slug);
  };

  return (
    <section
      className="py-8 sm:py-10 bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <Link
            href="/rooms"
            className="group inline-flex items-center gap-2 text-xl sm:text-2xl font-bold text-neutral-900 hover:text-[#ff7000] transition"
          >
            <span>Most Booked Villas</span>
            <span className="w-7 h-7 rounded-full bg-[#fff5eb] text-[#ff7000] group-hover:bg-[#ff7000] group-hover:text-white flex items-center justify-center transition">
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          {/* Manual Slide Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => slideBy("left")}
              aria-label="Previous Villas"
              className="w-8 h-8 rounded-full border border-[#ff7000]/40 bg-white hover:bg-[#ff7000] hover:text-white text-[#ff7000] flex items-center justify-center transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => slideBy("right")}
              aria-label="Next Villas"
              className="w-8 h-8 rounded-full border border-[#ff7000]/40 bg-white hover:bg-[#ff7000] hover:text-white text-[#ff7000] flex items-center justify-center transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Slider */}
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {VILLAS.map((villa) => {
            const isLiked = isSaved(villa.slug);
            return (
              <Link
                key={villa.slug}
                href={`/rooms/${villa.slug}`}
                className="group shrink-0 w-[46%] sm:w-[30%] md:w-[22%] lg:w-[19%] snap-start flex flex-col"
              >
                {/* Square Photo */}
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100">
                  <img
                    src={villa.images[0]}
                    alt={villa.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#ff7000] text-white text-[11px] font-semibold shadow-sm">
                    Guest favourite
                  </span>
                  <button
                    type="button"
                    onClick={(e) => toggleLike(e, villa.slug)}
                    aria-label="Save villa"
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <Heart
                      className={`w-5 h-5 drop-shadow transition ${
                        isLiked
                          ? "fill-[#ff7000] text-[#ff7000]"
                          : "fill-black/45 text-white hover:scale-110"
                      }`}
                    />
                  </button>
                </div>

                {/* Clean Info Below */}
                <div className="pt-2.5">
                  <h3 className="text-sm font-semibold text-neutral-900 group-hover:text-[#ff7000] transition line-clamp-1">
                    {villa.name}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5 line-clamp-1">
                    {villa.location} • {villa.bedrooms} BHK • {villa.maxAdults} guests
                  </p>
                  <p className="mt-1 text-xs text-neutral-700 flex items-center gap-1.5">
                    <span>
                      <strong className="font-semibold text-neutral-900">
                        ₹{villa.price.toLocaleString("en-IN")}
                      </strong>{" "}
                      night
                    </span>
                    <span className="text-neutral-400">•</span>
                    <span className="inline-flex items-center gap-0.5 text-neutral-800 font-medium">
                      <Star className="w-3 h-3 fill-neutral-900 text-neutral-900" />
                      4.9
                    </span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
