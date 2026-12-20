import { Suspense } from "react";
import type { Metadata } from "next";
import CheckAvailabilityBar from "@/components/CheckAvailabilityBar";
import RoomsCatalogClient from "@/components/RoomsCatalogClient";

export const metadata: Metadata = {
  title: "All Luxury Pool Villas in Lonavala, Karjat, Alibaug & Pawna",
  description:
    "Browse 2 BHK, 3 BHK, 4 BHK, 5 BHK, 6 BHK & 7 BHK private pool villas across Lonavala, Karjat, Alibaug & Pawna. Filter by location, guests & budget and book directly.",
  alternates: {
    canonical: "/rooms",
  },
  openGraph: {
    title: "Our Luxury Pool Villas | Live In Luxury",
    description:
      "Handpicked 3 BHK, 4 BHK & 5 BHK private pool villas in Lonavala, Karjat, Alibaug & Pawna.",
    url: "/rooms",
    images: [
      {
        url: "/storage/og-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Live In Luxury",
      },
    ],
  },
};

interface RoomsPageProps {
  searchParams: Promise<{
    location?: string;
    guests?: string;
    bhk?: string;
  }>;
}

async function RoomsContent({ searchParams }: RoomsPageProps) {
  const params = await searchParams;
  const locationFilter = params.location?.toLowerCase() || "";
  const guestsFilter = Number(params.guests || 0);
  const bhkFilter = Number(params.bhk || 0);

  return (
    <RoomsCatalogClient
      initialLocation={locationFilter}
      initialBhk={bhkFilter}
      initialGuests={guestsFilter}
    />
  );
}

export default function RoomsPage({ searchParams }: RoomsPageProps) {
  return (
    <div className="bg-[#faf7f2] min-h-screen">
      {/* Luxury Image Hero Banner + Search Bar */}
      <section className="pt-3 sm:pt-5 pb-2">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden h-[200px] sm:h-[260px] shadow-md bg-neutral-900">
            <img
              src="/storage/d2e29654-d24b-43e9-bed3-79f76f260573.avif"
              alt="Our Handpicked Luxury Villas"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8 text-white">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#ff7000]">
                Handpicked Stays
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
                Our Luxury Villas
              </h1>
              <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-xl">
                Private pool villas crafted for family vacations, weekend getaways, and celebrations.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <CheckAvailabilityBar />
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-neutral-500">
            Loading villas...
          </div>
        }
      >
        <RoomsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
