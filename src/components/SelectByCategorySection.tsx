"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, MapPin, BedDouble, ArrowRight } from "lucide-react";
import { GALLERIES, PLACES, VILLAS } from "@/data/seedData";

const CATEGORY_CARDS = [
  {
    id: "corporate",
    title: "For Corporate Outing",
    image: "/storage/hero-sunset-terrace.jpg",
  },
  {
    id: "wedding",
    title: "For Wedding & Party",
    image: "/storage/galleries/whatsapp-image-2025-11-30-at-125043-fceedad9-550x660.webp",
  },
  {
    id: "brand-shoots",
    title: "For Brand Shoots",
    image: GALLERIES[0]?.image || "/storage/galleries/whatsapp-image-2025-11-30-at-123403-f4a239f2-550x660.webp",
  },
  {
    id: "pure-veg",
    title: "For Pure Veg & Jain",
    image: "/storage/cat-pure-veg.jpg",
  },
  {
    id: "family",
    title: "For Family Vacation",
    image: "/storage/general/dsc09587.jpg",
  },
  {
    id: "pets",
    title: "For Pets",
    image: "/storage/cat-pets.jpg",
  },
];

const BHK_OPTIONS = [
  { label: "ALL", value: "" },
  { label: "2 BHK", value: "2" },
  { label: "3 BHK", value: "3" },
  { label: "4 BHK", value: "4" },
  { label: "5 BHK", value: "5" },
  { label: "6 BHK", value: "6" },
  { label: "7 BHK", value: "7" },
];

export default function SelectByCategorySection() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [location, setLocation] = useState("");
  const [bhk, setBhk] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCategory]);

  const openModal = (categoryTitle: string) => {
    setSelectedCategory(categoryTitle);
    setLocation("");
    setBhk("");
  };

  const handleContinue = () => {
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (bhk) params.set("bhk", bhk);
    const qs = params.toString();
    setSelectedCategory(null);
    router.push(qs ? `/rooms?${qs}` : "/rooms");
  };

  const matchingCount = VILLAS.filter((v) => {
    const matchLoc = !location || v.location.toLowerCase() === location.toLowerCase();
    const matchBhk = !bhk || v.bedrooms === Number(bhk);
    return matchLoc && matchBhk;
  }).length;

  return (
    <section className="py-8 sm:py-12 bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-5 sm:mb-7">
          <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#ff7000]">
            Browse By Style
          </span>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-900 mt-1">
            Select By Category
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {CATEGORY_CARDS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => openModal(g.title)}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-[#e6ddd3] transition cursor-pointer text-left"
            >
              <img
                src={g.image}
                alt={g.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h3 className="text-xs sm:text-sm font-bold leading-snug">
                  {g.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Category Preference Popup Modal */}
      {mounted &&
        selectedCategory &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedCategory(null);
            }}
          >
            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="px-5 py-4 border-b border-neutral-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#ff7000]">
                    Find Your Ideal Stay
                  </span>
                  <h3 className="text-base font-bold text-neutral-900">
                    {selectedCategory}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  aria-label="Close"
                  className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Questions Body */}
              <div className="p-5 space-y-5">
                {/* Question 1: Select Location */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ff7000]" />
                    1. Select Location
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setLocation("")}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                        location === ""
                          ? "bg-[#ff7000] text-white border-[#ff7000]"
                          : "bg-white text-neutral-700 border-neutral-200 hover:border-[#ff7000]"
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
                          className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                            location === p.slug
                              ? "bg-[#ff7000] text-white border-[#ff7000]"
                              : "bg-white text-neutral-700 border-neutral-200 hover:border-[#ff7000]"
                          }`}
                        >
                          {p.name.charAt(0) + p.name.slice(1).toLowerCase()}{" "}
                          <span className="opacity-75">
                            ({count > 0 ? count : "Soon"})
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Question 2: Select BHK */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2.5">
                    <BedDouble className="w-3.5 h-3.5 text-[#ff7000]" />
                    2. Select BHK
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BHK_OPTIONS.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setBhk(opt.value)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                          bhk === opt.value
                            ? "bg-[#ff7000] text-white border-[#ff7000]"
                            : "bg-white text-neutral-700 border-neutral-200 hover:border-[#ff7000]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Continue Button */}
                <button
                  type="button"
                  onClick={handleContinue}
                  className="w-full h-11 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-md cursor-pointer"
                >
                  <span>
                    Continue ({matchingCount}{" "}
                    {matchingCount === 1 ? "Villa" : "Villas"})
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
