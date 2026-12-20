import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  BedDouble,
  Users,
  MapPin,
  Images,
} from "lucide-react";
import { VILLAS, getVillaTourSections } from "@/data/seedData";
import { getVillaBySlug } from "@/lib/adminStore";
import { getAmenityEmoji } from "@/lib/amenityEmoji";
import BookingForm from "@/components/BookingForm";
import {
  VillaActionBar,
  VillaAboutText,
  VillaFaqAccordion,
  VillaFloatingIcons,
  VillaBackButton,
  VillaPolicyTabs,
} from "@/components/VillaExtrasClient";

interface RoomDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return VILLAS.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: RoomDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const villa = await getVillaBySlug(slug);
  if (!villa) {
    return { title: "Villa Not Found" };
  }

  const title = `${villa.name} — ${villa.bedrooms} BHK Luxury Pool Villa in ${villa.location}`;
  const description = `${villa.description} Up to ${villa.maxAdults} guests · Private swimming pool · Starting ₹${villa.price.toLocaleString(
    "en-IN"
  )}/night in ${villa.location}.`;
  const coverImage =
    villa.images.find((img) => /\.(jpe?g|png)$/i.test(img)) ||
    villa.images[0] ||
    "/storage/og-logo.jpg";

  return {
    title,
    description,
    keywords: [
      villa.name,
      `${villa.bedrooms} bhk villa in ${villa.location}`,
      `private pool villa in ${villa.location}`,
      `luxury villa ${villa.location}`,
      "Live In Luxury",
    ],
    alternates: {
      canonical: `/rooms/${villa.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `/rooms/${villa.slug}`,
      images: [{ url: coverImage, width: 1200, height: 630, alt: villa.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [coverImage],
    },
  };
}

async function RoomContent({ params }: RoomDetailProps) {
  const { slug } = await params;
  const villa = await getVillaBySlug(slug);

  if (!villa) {
    notFound();
  }

  const sections = getVillaTourSections(villa);
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://liveinluxurystay.vercel.app";

  const villaJsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: villa.name,
    description: villa.description,
    url: `${siteUrl}/rooms/${villa.slug}`,
    image: villa.images.slice(0, 5).map((img) =>
      img.startsWith("http") ? img : `${siteUrl}${img}`
    ),
    address: {
      "@type": "PostalAddress",
      addressLocality: villa.location,
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    priceRange: `₹${villa.price.toLocaleString("en-IN")} / night`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "120",
    },
  };

  return (
    <div className="bg-white min-h-screen py-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(villaJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Image Gallery with Villa Tour Trigger */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-6">
          <div className="relative md:col-span-2 rounded-2xl overflow-hidden aspect-[16/10] bg-neutral-100 group">
            <Link href={`/rooms/${villa.slug}/tour`} className="block w-full h-full">
              <img
                src={villa.images[0]}
                alt={villa.name}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-500"
              />
            </Link>
            <VillaBackButton />
            <VillaFloatingIcons villaName={villa.name} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-3 sm:gap-4">
            {villa.images.slice(1, 3).map((img, i) => (
              <Link
                key={i}
                href={`/rooms/${villa.slug}/tour`}
                className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-neutral-100 group"
              >
                <img
                  src={img}
                  alt={`${villa.name} ${i + 2}`}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-500"
                />
                {i === 1 && villa.images.length > 3 && (
                  <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center text-white">
                    <span className="text-xl sm:text-2xl font-bold">
                      +{villa.images.length - 3}
                    </span>
                    <span className="text-xs sm:text-sm font-medium">More</span>
                  </div>
                )}
              </Link>
            ))}
          </div>

          <Link
            href={`/rooms/${villa.slug}/tour`}
            className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white text-neutral-900 text-xs font-bold shadow-lg border border-neutral-200 inline-flex items-center gap-2 transition"
          >
            <Images className="w-4 h-4 text-[#ff7000]" />
            Villa Tour ({villa.images.length})
          </Link>
        </div>

        {/* 2. Title, Location & Compact Specs Line */}
        <div className="mb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#ff7000]">
            <MapPin className="w-3.5 h-3.5" /> {villa.location}
          </span>
          <h1 className="text-xl sm:text-3xl font-bold text-neutral-900 mt-1">
            {villa.name}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-neutral-600 font-medium">
            <span className="inline-flex items-center gap-1">
              <BedDouble className="w-3.5 h-3.5 text-[#ff7000]" />
              {villa.bedrooms} BHK
            </span>
            <span className="text-neutral-300">•</span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-[#ff7000]" />
              Up to {villa.maxAdults} Guests
            </span>
          </div>
        </div>

        {/* 3. Action Buttons */}
        <div className="mb-6">
          <VillaActionBar
            slug={villa.slug}
            name={villa.name}
            pdfFile={villa.pdfFile}
            video={villa.video}
            photoCount={villa.images.length}
          />
        </div>

        {/* Main Content + Booking Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">

            {/* About This Villa */}
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-3">About this villa</h2>
              <VillaAboutText text={villa.content} />
            </div>

            {/* Real Amenities */}
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                Amenities ({villa.amenities.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {villa.amenities.map((amenity) => {
                  const emoji = getAmenityEmoji(amenity);
                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#e6ddd3]/80 shadow-2xs text-sm font-medium text-neutral-800"
                    >
                      {emoji && (
                        <span className="w-8 h-8 rounded-lg bg-[#fff5eb] flex items-center justify-center text-base shrink-0">
                          {emoji}
                        </span>
                      )}
                      <span>{amenity}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Rooms & Beds (Spaces Preview) */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-neutral-900">Rooms &amp; Beds</h2>
                <Link
                  href={`/rooms/${villa.slug}/tour`}
                  className="text-xs font-bold text-[#ff7000] hover:underline"
                >
                  Open Full Villa Tour →
                </Link>
              </div>
              <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {sections.map((sec, idx) => (
                  <Link
                    key={idx}
                    href={`/rooms/${villa.slug}/tour`}
                    className="shrink-0 w-[82%] sm:w-[46%] md:w-auto snap-start rounded-2xl overflow-hidden border border-neutral-200 bg-[#f6f7f6] hover:shadow-md transition flex flex-col"
                  >
                    <div className="relative h-44">
                      <img
                        src={sec.images[0]}
                        alt={sec.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <h3 className="absolute bottom-3 left-3 text-white font-bold text-sm">
                        {sec.title}
                      </h3>
                    </div>
                    {sec.subtitle && (
                      <p className="p-3.5 text-xs text-neutral-600 line-clamp-2">{sec.subtitle}</p>
                    )}
                  </Link>
                ))}
              </div>
            </div>

            {/* Interactive Policy Tabs: Check-In, Villa Rules, Cancellation, Meals */}
            <VillaPolicyTabs />

            {/* FAQs */}
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                Frequently Asked Questions
              </h2>
              <VillaFaqAccordion />
            </div>
          </div>

          {/* Booking Form */}
          <div id="book-villa" className="scroll-mt-24">
            <BookingForm
              villaSlug={villa.slug}
              villaName={villa.name}
              pricePerNight={villa.price}
              maxAdults={villa.maxAdults}
            />
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Price & Check Availability Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div>
          <p className="text-base font-extrabold text-neutral-900 leading-tight">
            ₹{villa.price.toLocaleString("en-IN")}{" "}
            <span className="text-xs font-normal text-neutral-500">/ night</span>
          </p>
          <p className="text-[11px] text-neutral-500">Max {villa.maxAdults} guests</p>
        </div>
        <a
          href="#book-villa"
          className="px-6 py-3 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white text-xs font-bold uppercase tracking-wider shadow-md transition whitespace-nowrap"
        >
          Check availability
        </a>
      </div>
    </div>
  );
}

export default function RoomDetailPage({ params }: RoomDetailProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-sm text-neutral-500">
          Loading villa details...
        </div>
      }
    >
      <RoomContent params={params} />
    </Suspense>
  );
}
