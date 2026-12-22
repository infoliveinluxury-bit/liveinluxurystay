import Link from "next/link";
import { CheckCircle2, Quote, ArrowRight } from "lucide-react";
import CheckAvailabilityBar from "@/components/CheckAvailabilityBar";
import HeroSlider from "@/components/HeroSlider";
import DiscoverLocationsSection from "@/components/DiscoverLocationsSection";
import LovedHomesCarousel from "@/components/LovedHomesCarousel";
import VillaLocationSlider from "@/components/VillaLocationSlider";
import VideoCarousel from "@/components/VideoCarousel";
import SelectByCategorySection from "@/components/SelectByCategorySection";
import AutoHorizontalSlider from "@/components/AutoHorizontalSlider";
import ClientMemoriesSection from "@/components/ClientMemoriesSection";
import PolaroidSticker from "@/components/PolaroidSticker";
import {
  PLACES,
  VILLAS,
  TESTIMONIALS,
  GALLERIES,
} from "@/data/seedData";

export default function HomePage() {
  const locationsWithVillas = PLACES.map((place) => ({
    place,
    villas: VILLAS.filter(
      (v) => v.location.toLowerCase() === place.slug.toLowerCase()
    ),
  })).filter((group) => group.villas.length > 0);

  return (
    <div>
      {/* Search Bar (below Navbar, above Hero on both Mobile & Desktop) */}
      <div className="bg-[#faf7f2] pt-3 lg:pt-2.5 px-2.5 sm:px-4">
        <CheckAvailabilityBar />
      </div>

      {/* 1. Rounded Auto-Sliding Hero Section + Analytics */}
      <HeroSlider />

      {/* 2. Discover The Locations (with BHK Dropdown) */}
      <div className="relative z-20">
        <PolaroidSticker
          src="/storage/7a2751a0-50e5-494e-b3fb-cc196a377681.avif"
          className="absolute top-3 right-2 sm:top-5 sm:right-6 rotate-6 z-10"
          tapeClass="bg-[#ff7000]/35 -rotate-2"
        />
        <DiscoverLocationsSection />
      </div>

      {/* 3. Discover Our Villas — Per-Location Single-Row Sliders */}
      <section className="relative overflow-hidden py-7 sm:py-10 bg-[#faf7f2]">
        <PolaroidSticker
          src="/storage/general/dsc09587.jpg"
          className="absolute top-3 left-2 sm:top-8 sm:left-5 -rotate-6 z-10"
          tapeClass="bg-[#ff7000]/35 rotate-2"
        />
        <PolaroidSticker
          src="/storage/d2e29654-d24b-43e9-bed3-79f76f260573.avif"
          className="absolute bottom-3 right-2 sm:bottom-10 sm:right-6 rotate-6 z-10"
          tapeClass="bg-amber-300/60 -rotate-3"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5 sm:mb-7">
            <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#ff7000]">
              Handpicked Stays
            </span>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-900 mt-1 sm:mt-1.5">
              Discover Our Villas
            </h2>
          </div>

          {locationsWithVillas.map(({ place, villas }) => (
            <VillaLocationSlider
              key={place.slug}
              locationName={
                place.name.charAt(0) + place.name.slice(1).toLowerCase()
              }
              locationSlug={place.slug}
              villas={villas}
            />
          ))}

          <div className="mt-6 flex justify-center">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-xs sm:text-sm font-bold text-white transition shadow-sm"
            >
              View All ({VILLAS.length}) Villas <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Most Booked Villas (Airbnb-style Slider) */}
      <div className="relative overflow-hidden">
        <PolaroidSticker
          src="/storage/banners/dsc00577-scaled.webp"
          className="hidden sm:block absolute top-5 right-6 rotate-3 z-10"
          tapeClass="bg-[#ff7000]/30 -rotate-2"
        />
        <LovedHomesCarousel />
      </div>

      {/* 5. Video Gallery */}
      <div className="relative overflow-hidden">
        <PolaroidSticker
          src="/storage/whatsapp-image-2026-08-03-at-53557-pm-1-1.jpeg"
          className="absolute top-3 left-2 sm:top-6 sm:left-6 -rotate-6 z-10"
          tapeClass="bg-amber-300/60 rotate-3"
        />
        <VideoCarousel />
      </div>

      {/* 6. Select By Category */}
      <div className="relative overflow-hidden">
        <PolaroidSticker
          src="/storage/general/dsc00460.jpg"
          className="absolute top-3 right-2 sm:top-6 sm:right-8 rotate-6 z-10"
          tapeClass="bg-amber-300/60 -rotate-3"
        />
        <PolaroidSticker
          src="/storage/hero-poolside-evening.jpg"
          className="hidden sm:block absolute bottom-5 left-6 -rotate-3 z-10"
          tapeClass="bg-[#ff7000]/35 rotate-2"
        />
        <SelectByCategorySection />
      </div>

      {/* 7. Client Memories (Warm Cream Theme — No Black Background) */}
      <div className="relative overflow-hidden">
        <PolaroidSticker
          src="/storage/hero-sunset-terrace.jpg"
          className="absolute top-3 left-2 sm:top-6 sm:left-6 -rotate-6 z-10"
          tapeClass="bg-[#ff7000]/35 rotate-2"
        />
        <PolaroidSticker
          src="/storage/img-4047.png"
          className="absolute top-3 right-2 sm:top-6 sm:right-6 rotate-6 z-10"
          tapeClass="bg-amber-300/60 -rotate-2"
        />
        <ClientMemoriesSection />
      </div>

      <AutoHorizontalSlider
        eyebrow="Testimonials"
        title="What Our Clients Say"
        bgClass="bg-white"
      >
        {TESTIMONIALS.map((t) => (
          <div
            key={t.id}
            className="shrink-0 w-[82%] sm:w-[48%] lg:w-[31.5%] snap-start bg-[#f7f5f1] rounded-2xl p-6 border border-[#d7cfc8]/40 flex flex-col justify-between"
          >
            <div>
              <Quote className="w-7 h-7 text-[#ff7000]/40 mb-3" />
              <p className="text-sm text-neutral-700 leading-relaxed">{t.quote}</p>
            </div>
            <div className="mt-6 pt-3 border-t border-[#d7cfc8]/40">
              <h4 className="text-sm font-bold text-neutral-900">{t.name}</h4>
              <p className="text-xs text-neutral-500">{t.role}</p>
            </div>
          </div>
        ))}
      </AutoHorizontalSlider>

      {/* 8. Galleries (Hidden for now) */}
      {/* <AutoHorizontalSlider
        eyebrow="Curated Experiences"
        title="Our Gallery"
        bgClass="bg-white"
      >
        {GALLERIES.map((g) => (
          <div
            key={g.id}
            className="shrink-0 w-[80%] sm:w-[46%] lg:w-[31.5%] snap-start group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md"
          >
            <img
              src={g.image}
              alt={g.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <h3 className="text-lg font-bold">{g.title}</h3>
              <p className="text-xs text-neutral-200 mt-1 line-clamp-2">{g.description}</p>
            </div>
          </div>
        ))}
      </AutoHorizontalSlider> */}

      {/* 9. About Us */}
      <section className="relative overflow-hidden py-10 sm:py-16 bg-[#fff5eb]">
        <PolaroidSticker
          src="/storage/img-4046.png"
          className="absolute top-3 right-2 sm:top-6 sm:right-8 rotate-6 z-10"
          tapeClass="bg-[#ff7000]/35 -rotate-2"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Layered Photos + Floating Trust Badge */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <img
                src="/storage/general/dsc09587.jpg"
                alt="Live In Luxury Villa"
                loading="lazy"
                decoding="async"
                className="rounded-2xl sm:rounded-3xl object-cover w-full h-56 sm:h-80 shadow-lg border-2 border-white"
              />
              <img
                src="/storage/general/dsc00460.jpg"
                alt="Luxury Poolside"
                loading="lazy"
                decoding="async"
                className="rounded-2xl sm:rounded-3xl object-cover w-full h-56 sm:h-80 shadow-lg border-2 border-white mt-6 sm:mt-10"
              />
            </div>

            <div className="absolute -bottom-3 left-3 sm:bottom-4 sm:left-4 bg-white rounded-2xl shadow-xl border border-[#e6ddd3] px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#ff7000] text-white font-extrabold flex items-center justify-center text-sm shrink-0">
                4.9★
              </div>
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-neutral-900 leading-tight">
                  20,000+ Happy Guests
                </p>
                <p className="text-[11px] text-neutral-500">
                  20 Handpicked Luxury Villas
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Content + Feature Cards */}
          <div className="lg:col-span-6 pt-3 lg:pt-0">
            <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#ff7000]/25 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#ff7000]">
              About Live In Luxury
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 mt-3 leading-tight">
              Not Just a Stay. An Experience Worth Remembering.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
              Live In Luxury curates Maharashtra’s finest private pool villas across Lonavala, Karjat, Alibaug &amp; Pawna—blending resort-grade comfort, aesthetic interiors, and warm personal hospitality.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { title: "Private Pool Estates", desc: "Exclusive pools & lush lawns" },
                { title: "Dedicated Caretakers", desc: "On-site 24×7 hospitality" },
                { title: "Curated Dining", desc: "Home-style & chef-crafted meals" },
                { title: "Celebration Ready", desc: "Ideal for birthdays & reunions" },
              ].map((feat) => (
                <div
                  key={feat.title}
                  className="bg-white rounded-2xl p-3.5 border border-[#e6ddd3]/80 shadow-xs flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#ff7000] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-neutral-900">
                      {feat.title}
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white text-xs font-bold uppercase tracking-wider transition shadow-md"
              >
                <span>Discover More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#ff7000]/40 hover:border-[#ff7000] text-[#ff7000] text-xs font-bold uppercase tracking-wider transition"
              >
                Plan Your Stay
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
