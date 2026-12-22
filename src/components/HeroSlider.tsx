"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import { HERO_SLIDES } from "@/data/seedData";

const TORAN_POLAROIDS = [
  { src: "/storage/img-4047.png", tilt: "-rotate-6", drop: "translate-y-0", hideMobile: false },
  { src: "/storage/general/dsc09587.jpg", tilt: "rotate-3", drop: "translate-y-1.5 sm:translate-y-2", hideMobile: false },
  { src: "/storage/hero-poolside-evening.jpg", tilt: "-rotate-3", drop: "translate-y-2.5 sm:translate-y-3", hideMobile: true },
  { src: "/storage/general/dsc00460.jpg", tilt: "rotate-6", drop: "translate-y-3 sm:translate-y-3.5", hideMobile: false },
  { src: "/storage/hero-sunset-terrace.jpg", tilt: "-rotate-6", drop: "translate-y-2.5 sm:translate-y-3", hideMobile: true },
  { src: "/storage/banners/dsc00577-scaled.webp", tilt: "rotate-3", drop: "translate-y-1.5 sm:translate-y-2", hideMobile: false },
  { src: "/storage/img-4046.png", tilt: "-rotate-3", drop: "translate-y-0", hideMobile: false },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = HERO_SLIDES[current];

  return (
    <section className="bg-[#faf7f2] pt-3 pb-4 sm:pt-3 sm:pb-3 lg:pt-2.5 lg:pb-3">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Rounded Hero Banner Card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="relative w-full h-[310px] sm:h-[320px] lg:h-[335px] rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-lg bg-neutral-900"
        >
          {HERO_SLIDES.map((item, idx) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-700 ${idx === current ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={idx === 0 ? "high" : "low"}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Pinterest Polaroid Toran / Garland across the top edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-0 left-0 right-0 z-20 px-3 sm:px-8"
          >
            {/* Curved Toran String + Corner Hooks */}
            <svg
              viewBox="0 0 1200 44"
              preserveAspectRatio="none"
              className="w-full h-5 sm:h-7 overflow-visible"
            >
              <path
                d="M 14,8 Q 600,44 1186,8"
                fill="none"
                stroke="rgba(255,245,235,0.9)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Left Corner Hook */}
              <g transform="translate(8, 2)">
                <circle cx="6" cy="6" r="5" fill="#ff7000" stroke="#fff5eb" strokeWidth="2" />
                <path
                  d="M 6,11 C 6,16 12,16 12,11"
                  fill="none"
                  stroke="#fff5eb"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
              {/* Right Corner Hook */}
              <g transform="translate(1180, 2)">
                <circle cx="6" cy="6" r="5" fill="#ff7000" stroke="#fff5eb" strokeWidth="2" />
                <path
                  d="M 6,11 C 6,16 0,16 0,11"
                  fill="none"
                  stroke="#fff5eb"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            </svg>

            {/* Hanging Mini Polaroids */}
            <div className="-mt-4 sm:-mt-5 flex items-start justify-around gap-1.5 sm:gap-4">
              {TORAN_POLAROIDS.map((p, idx) => (
                <div
                  key={idx}
                  className={`${p.hideMobile ? "hidden sm:block" : "block"} ${p.drop} ${p.tilt} transition-transform`}
                >
                  {/* Tiny Clothespin / Clip */}
                  <span className="block w-1.5 h-2.5 sm:w-2 sm:h-3 bg-[#ff7000] rounded-xs mx-auto -mb-1 relative z-10 shadow-xs" />
                  <div className="bg-white p-0.5 pb-1.5 sm:p-1 sm:pb-2.5 rounded-md sm:rounded-lg shadow-lg border border-white/90 w-10 sm:w-14 lg:w-16">
                    <img
                      src={p.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-7 sm:h-10 lg:h-11 object-cover rounded-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom-Center Explore Villas CTA only */}
          <div className="relative z-10 h-full flex flex-col justify-end items-center p-5 sm:p-6">
            <Link
              href={slide.ctaHref}
              className="inline-flex items-center gap-2 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white text-xs sm:text-sm font-bold shadow-lg transition active:scale-95"
            >
              <span>Explore Villas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="mt-3 lg:mt-2 flex items-center justify-center gap-2">
          {HERO_SLIDES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${idx === current
                  ? "w-5 bg-[#ff7000]"
                  : "w-2 bg-neutral-300 hover:bg-neutral-400"
                }`}
            />
          ))}
        </div>

        {/* 3-Column Analytics Strip */}
        <div className="mt-3 lg:mt-2.5 grid grid-cols-3 divide-x divide-[#e5ddd3] text-center max-w-xl lg:max-w-2xl mx-auto">
          <div className="px-2 sm:px-4 py-1 lg:py-0.5">
            <p className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#ff7000] tracking-tight leading-none">
              20,000+
            </p>
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-neutral-600 mt-1 leading-tight">
              Happy Customers
            </p>
          </div>
          <div className="px-2 sm:px-4 py-1 lg:py-0.5">
            <p className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#ff7000] tracking-tight leading-none">
              20
            </p>
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-neutral-600 mt-1 leading-tight">
              Luxury Handpicked Villa
            </p>
          </div>
          <div className="px-2 sm:px-4 py-1 lg:py-0.5">
            <p className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-[#ff7000] tracking-tight leading-none inline-flex items-center justify-center gap-1">
              4.9
              <Star className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 fill-[#ff7000] text-[#ff7000]" />
            </p>
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wide text-neutral-600 mt-1 leading-tight">
              Avg. Rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
