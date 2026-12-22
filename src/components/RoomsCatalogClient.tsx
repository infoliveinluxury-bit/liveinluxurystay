"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Users,
  BedDouble,
  Bath,
  MapPin,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";
import { PLACES, VILLAS, type Villa } from "@/data/seedData";
import WishlistHeartButton from "@/components/WishlistHeartButton";

interface RoomsCatalogClientProps {
  initialLocation: string;
  initialBhk: number;
  initialGuests: number;
}

function RoomGridCard({ villa }: { villa: Villa }) {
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

      {/* Card Body */}
      <Link
        href={`/rooms/${villa.slug}`}
        className="p-4 flex-1 flex flex-col justify-between"
      >
        <div>
          <h3 className="text-base sm:text-lg font-bold text-neutral-900 group-hover:text-[#ff7000] transition line-clamp-2 leading-snug">
            {villa.name}
          </h3>
          <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
            {villa.description}
          </p>

          <p className="mt-2.5 text-sm sm:text-base font-bold text-neutral-900">
            From{" "}
            <span className="text-[#ff7000]">
              ₹{villa.price.toLocaleString("en-IN")}
            </span>{" "}
            <span className="font-normal text-neutral-600 text-xs sm:text-sm">
              / night
            </span>
          </p>
          <p className="text-[11px] text-neutral-500">per night + taxes</p>
        </div>

        {/* Bottom 3 Cream Stat Boxes */}
        <div className="mt-3.5 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-[#fff5eb] px-1.5 py-2 flex flex-col items-center justify-center text-center gap-0.5">
            <Users className="w-4 h-4 text-[#ff7000] shrink-0" />
            <span className="text-[11px] font-semibold text-neutral-800 whitespace-nowrap">
              {villa.maxAdults} Guests
            </span>
          </div>
          <div className="rounded-xl bg-[#fff5eb] px-1.5 py-2 flex flex-col items-center justify-center text-center gap-0.5">
            <BedDouble className="w-4 h-4 text-[#ff7000] shrink-0" />
            <span className="text-[11px] font-semibold text-neutral-800 whitespace-nowrap">
              {villa.bedrooms} Rooms
            </span>
          </div>
          <div className="rounded-xl bg-[#fff5eb] px-1.5 py-2 flex flex-col items-center justify-center text-center gap-0.5">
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

export default function RoomsCatalogClient({
  initialLocation,
  initialBhk,
  initialGuests,
}: RoomsCatalogClientProps) {
  const [location, setLocation] = useState(initialLocation);
  const [bhk, setBhk] = useState(initialBhk);
  const [minGuests, setMinGuests] = useState(initialGuests);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "guests">("featured");

  const filtered = useMemo(() => {
    const list = VILLAS.filter((v) => {
      const matchLoc = !location || v.location.toLowerCase() === location.toLowerCase();
      const matchBhk = !bhk || v.bedrooms === bhk;
      const matchGuests = !minGuests || v.maxAdults >= minGuests;
      return matchLoc && matchBhk && matchGuests;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "guests") {
      return [...list].sort((a, b) => b.maxAdults - a.maxAdults);
    }
    return list;
  }, [location, bhk, minGuests, sortBy]);

  const hasFilters = Boolean(location || bhk || minGuests);

  const clearAll = () => {
    setLocation("");
    setBhk(0);
    setMinGuests(0);
    setSortBy("featured");
  };

  const categorySections = useMemo(() => {
    const sections = [
      {
        id: "7bhk",
        eyebrow: "Ultra Luxury Estates",
        title: "7 BHK Grand Villas",
        items: filtered.filter((v) => v.bedrooms === 7),
      },
      {
        id: "6bhk",
        eyebrow: "Mega Estates",
        title: "6 BHK Luxury Villas",
        items: filtered.filter((v) => v.bedrooms === 6),
      },
      {
        id: "5bhk",
        eyebrow: "Grand Estates",
        title: "5 BHK Luxury Villas",
        items: filtered.filter((v) => v.bedrooms === 5),
      },
      {
        id: "4bhk",
        eyebrow: "Family Favorites",
        title: "4 BHK Pool Villas",
        items: filtered.filter((v) => v.bedrooms === 4),
      },
      {
        id: "3bhk",
        eyebrow: "Cozy Retreats",
        title: "3 BHK Boutique Villas",
        items: filtered.filter((v) => v.bedrooms === 3),
      },
      {
        id: "large-groups",
        eyebrow: "Celebrations & Reunions",
        title: "Large Group Villas (15+ Guests)",
        items: filtered.filter((v) => v.maxAdults >= 15),
      },
    ].filter((s) => s.items.length > 0);

    if (sections.length === 0 && filtered.length > 0) {
      sections.push({
        id: "matching",
        eyebrow: "Handpicked Stays",
        title: "Matching Villas",
        items: filtered,
      });
    }
    return sections;
  }, [filtered]);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Filter Controls Card */}
      <div className="bg-white rounded-2xl border border-[#e6ddd3] p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Location Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => setLocation("")}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                !location
                  ? "bg-[#ff7000] text-white shadow-xs"
                  : "bg-[#faf7f2] text-neutral-700 border border-[#e6ddd3] hover:border-[#ff7000]"
              }`}
            >
              All Locations
            </button>
            {PLACES.map((p) => {
              const count = VILLAS.filter(
                (v) => v.location.toLowerCase() === p.slug.toLowerCase()
              ).length;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setLocation(p.slug)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                    location.toLowerCase() === p.slug.toLowerCase()
                      ? "bg-[#ff7000] text-white shadow-xs"
                      : "bg-[#faf7f2] text-neutral-700 border border-[#e6ddd3] hover:border-[#ff7000]"
                  }`}
                >
                  {p.name} ({count})
                </button>
              );
            })}
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2 shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-[#ff7000]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-9 px-3 rounded-full border border-[#e6ddd3] bg-[#faf7f2] text-xs font-semibold text-neutral-800 focus:outline-none focus:border-[#ff7000]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="guests">Capacity: Most Guests</option>
            </select>
          </div>
        </div>

        {/* Category / BHK Filter Pills + Results Count */}
        <div className="pt-3 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {[
              { label: "All BHK", bhkVal: 0, guestsVal: 0 },
              { label: "2 BHK", bhkVal: 2, guestsVal: 0 },
              { label: "3 BHK", bhkVal: 3, guestsVal: 0 },
              { label: "4 BHK", bhkVal: 4, guestsVal: 0 },
              { label: "5 BHK", bhkVal: 5, guestsVal: 0 },
              { label: "6 BHK", bhkVal: 6, guestsVal: 0 },
              { label: "7 BHK", bhkVal: 7, guestsVal: 0 },
              { label: "Large Groups (15+)", bhkVal: 0, guestsVal: 15 },
            ].map((cat) => {
              const active =
                cat.guestsVal > 0
                  ? minGuests >= 15
                  : bhk === cat.bhkVal && minGuests === 0;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => {
                    setBhk(cat.bhkVal);
                    setMinGuests(cat.guestsVal);
                  }}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? "bg-[#fff5eb] border-[#ff7000] text-[#ff7000]"
                      : "bg-white border-neutral-200 text-neutral-600 hover:border-[#ff7000]/60"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-neutral-600 shrink-0">
            <span>
              Showing <strong className="text-neutral-900">{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "villa" : "villas"}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#ff7000] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category-Wise Horizontal Scroll Sections */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-[#e6ddd3]">
          <p className="text-sm font-semibold text-neutral-800">
            No villas matched your filter.
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            More luxury stays in this location are coming soon — or try clearing your filters.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-4 inline-block px-6 py-2.5 rounded-full bg-[#ff7000] text-white text-xs font-bold uppercase cursor-pointer"
          >
            Show All Villas ({VILLAS.length})
          </button>
        </div>
      ) : (
        <div className="space-y-8 sm:space-y-10">
          {categorySections.map((sec) => (
            <div key={sec.id} className="space-y-3 sm:space-y-4">
              <div className="flex items-end justify-between gap-3 px-1">
                <div>
                  <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#ff7000]">
                    {sec.eyebrow}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-extrabold text-neutral-900 mt-0.5">
                    {sec.title}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#fff5eb] text-[#ff7000] text-[11px] font-bold shrink-0">
                  {sec.items.length} {sec.items.length === 1 ? "Villa" : "Villas"}
                </span>
              </div>

              <div className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {sec.items.map((villa) => (
                  <RoomGridCard key={`${sec.id}-${villa.slug}`} villa={villa} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
