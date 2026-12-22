"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Users,
  BedDouble,
  Bath,
  MapPin,
} from "lucide-react";
import type { Villa } from "@/data/seedData";
import WishlistHeartButton from "@/components/WishlistHeartButton";

interface VillaLocationSliderProps {
  locationName: string;
  locationSlug: string;
  villas: Villa[];
}

function VillaCard({ villa }: { villa: Villa }) {
  const [imgIdx, setImgIdx] = useState(0);
  const total = villa.images.length;

  const prevImg = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((i) => (i - 1 + total) % total);
  };

  const nextImg = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((i) => (i + 1) % total);
  };

  return (
    <div className="group shrink-0 w-[82%] sm:w-[46%] lg:w-[31.5%] snap-start bg-white rounded-2xl overflow-hidden border border-[#e6ddd3] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col">
      {/* Image with Manual Inner Slider */}
      <div className="relative aspect-[5/4] overflow-hidden bg-neutral-100">
        <WishlistHeartButton slug={villa.slug} />
        <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-1 rounded-full bg-white/95 text-neutral-900 text-[11px] font-semibold flex items-center gap-1 shadow-xs">
          <MapPin className="w-3 h-3 text-[#ff7000]" />
          {villa.location}
        </span>
        <Link href={`/rooms/${villa.slug}`} className="block w-full h-full">
          <img
            src={villa.images[imgIdx]}
            alt={`${villa.name} ${imgIdx + 1}`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        </Link>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prevImg}
              aria-label="Previous photo"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-neutral-800 shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextImg}
              aria-label="Next photo"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-neutral-800 shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="absolute bottom-2.5 right-2.5 z-10 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-semibold">
              {imgIdx + 1}/{total}
            </span>
          </>
        )}
      </div>

      {/* Card Body (matches /rooms page card) */}
      <Link href={`/rooms/${villa.slug}`} className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h4 className="text-base sm:text-lg font-bold text-neutral-900 group-hover:text-[#ff7000] transition line-clamp-2 leading-snug">
            {villa.name}
          </h4>
          <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
            {villa.description}
          </p>

          <p className="mt-2.5 text-sm sm:text-base font-bold text-neutral-900">
            From <span className="text-[#ff7000]">₹{villa.price.toLocaleString("en-IN")}</span>{" "}
            <span className="font-normal text-neutral-600 text-xs sm:text-sm">/ night</span>
          </p>
          <p className="text-[11px] text-neutral-500">per night + taxes</p>
        </div>

        {/* Bottom 3 Cream Stat Boxes (Centered & Zero-Overflow) */}
        <div className="mt-3.5 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-[#fff5eb] px-1.5 py-2.5 flex flex-col items-center justify-center text-center gap-1">
            <Users className="w-4 h-4 text-[#ff7000] shrink-0" />
            <span className="text-[11px] font-semibold text-neutral-800 whitespace-nowrap">
              {villa.maxAdults} Guests
            </span>
          </div>
          <div className="rounded-xl bg-[#fff5eb] px-1.5 py-2.5 flex flex-col items-center justify-center text-center gap-1">
            <BedDouble className="w-4 h-4 text-[#ff7000] shrink-0" />
            <span className="text-[11px] font-semibold text-neutral-800 whitespace-nowrap">
              {villa.bedrooms} Rooms
            </span>
          </div>
          <div className="rounded-xl bg-[#fff5eb] px-1.5 py-2.5 flex flex-col items-center justify-center text-center gap-1">
            <Bath className="w-4 h-4 text-[#ff7000] shrink-0" />
            <span className="text-[11px] font-semibold text-neutral-800 whitespace-nowrap">
              {villa.beds} Baths
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function VillaLocationSlider({
  villas,
}: VillaLocationSliderProps) {
  if (villas.length === 0) return null;

  return (
    <div className="mb-4 last:mb-0">
      {/* Single-Row Horizontal Slider */}
      <div className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {villas.map((villa) => (
          <VillaCard key={villa.slug} villa={villa} />
        ))}
      </div>
    </div>
  );
}
