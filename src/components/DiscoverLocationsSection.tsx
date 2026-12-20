"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, MapPin, ArrowRight } from "lucide-react";
import { PLACES, VILLAS } from "@/data/seedData";

const BHK_OPTIONS = [
  { label: "ALL", value: "" },
  { label: "2BHK", value: "2" },
  { label: "3BHK", value: "3" },
  { label: "4BHK", value: "4" },
  { label: "5BHK", value: "5" },
  { label: "6BHK", value: "6" },
  { label: "7BHK", value: "7" },
];

export default function DiscoverLocationsSection() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenSlug(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="py-6 sm:py-8 bg-[#faf7f2] border-b border-[#e8dfd5]/60">
      <div ref={containerRef} className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="text-center mb-4 sm:mb-6">
          <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#ff7000]">
            Explore Destinations
          </span>
          <h2 className="text-xl sm:text-3xl font-extrabold text-neutral-900 mt-1">
            Discover The Locations
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {PLACES.map((place) => {
            const locVillas = VILLAS.filter(
              (v) => v.location.toLowerCase() === place.slug.toLowerCase()
            );
            const hasVillas = locVillas.length > 0;
            const isOpen = hasVillas && openSlug === place.slug;
            const displayName =
              place.name.charAt(0) + place.name.slice(1).toLowerCase();

            return (
              <div key={place.slug} className="relative">
                <button
                  type="button"
                  disabled={!hasVillas}
                  onClick={() => hasVillas && setOpenSlug(isOpen ? null : place.slug)}
                  aria-expanded={isOpen}
                  className={`w-full text-center sm:text-left bg-white rounded-2xl p-3 sm:p-4 border transition-all flex flex-col sm:flex-row items-center gap-2 sm:gap-3 shadow-xs ${
                    !hasVillas
                      ? "border-[#e6ddd3]/80 opacity-85 cursor-default"
                      : isOpen
                      ? "border-[#ff7000] ring-2 ring-[#ff7000]/20 cursor-pointer shadow-md"
                      : "border-[#e6ddd3] hover:border-[#ff7000]/60 hover:shadow-md cursor-pointer"
                  }`}
                >
                  <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-[#fff5eb] overflow-hidden shrink-0 flex items-center justify-center p-1.5">
                    <img
                      src={place.image}
                      alt={displayName}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 w-full sm:flex-1">
                    <div className="flex items-center justify-center sm:justify-between gap-1">
                      <h3 className="text-sm sm:text-base font-bold text-neutral-900 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#ff7000] shrink-0 hidden sm:inline" />
                        <span>{displayName}</span>
                      </h3>
                      {hasVillas && (
                        <ChevronDown
                          className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform ${
                            isOpen ? "rotate-180 text-[#ff7000]" : ""
                          }`}
                        />
                      )}
                    </div>
                    {hasVillas ? (
                      <p className="text-[11px] sm:text-xs text-neutral-500 mt-0.5">
                        {locVillas.length} {locVillas.length === 1 ? "Villa" : "Villas"} • Select BHK
                      </p>
                    ) : (
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#fff5eb] text-[#ff7000] text-[10px] font-bold uppercase tracking-wider">
                        Coming Soon
                      </span>
                    )}
                  </div>
                </button>

                {/* BHK Dropdown */}
                {isOpen && (
                  <div className="absolute left-0 right-0 mt-2 z-40 bg-white rounded-2xl border border-[#e6ddd3] shadow-xl p-1.5 space-y-0.5">
                    {BHK_OPTIONS.map((opt) => {
                      const href = opt.value
                        ? `/rooms?location=${place.slug}&bhk=${opt.value}`
                        : `/rooms?location=${place.slug}`;
                      const bhkCount = opt.value
                        ? locVillas.filter((v) => v.bedrooms === Number(opt.value)).length
                        : locVillas.length;

                      return (
                        <Link
                          key={opt.label}
                          href={href}
                          onClick={() => setOpenSlug(null)}
                          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-neutral-800 hover:bg-[#fff5eb] hover:text-[#ff7000] transition"
                        >
                          <span>
                            {opt.label === "ALL"
                              ? `ALL (${displayName})`
                              : `${opt.label} Villas`}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-neutral-400">
                            {bhkCount}
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
