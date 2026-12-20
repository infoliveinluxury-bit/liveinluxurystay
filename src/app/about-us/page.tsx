import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Handpicked Luxury Villa Stays",
  description:
    "Learn about Live In Luxury — curating aesthetic private pool villas with dedicated caretakers and warm hospitality across Maharashtra.",
  alternates: {
    canonical: "/about-us",
  },
};

export default function AboutUsPage() {
  const promises = [
    { label: "Quality & Hygiene", pct: 95 },
    { label: "Hospitality & Caretaker Support", pct: 98 },
    { label: "Aesthetic Interiors & Pool Maintenance", pct: 96 },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-[#222222] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ff7000]">
            About Us
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">About Live In Luxury</h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto">
            Handpicked aesthetic and luxury villas designed for comfort, style, and unforgettable stays.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <img
          src="/storage/general/dsc00460.jpg"
          alt="Live In Luxury Villa"
          className="rounded-2xl shadow-lg w-full h-96 object-cover"
        />
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff7000]">
            Our Story
          </span>
          <h2 className="text-3xl font-bold text-neutral-900 mt-2">
            Warm Hospitality & Aesthetic Stays
          </h2>
          <p className="mt-4 text-neutral-600 leading-relaxed">
            Live In Luxury is a premium villa stay brand offering handpicked aesthetic and luxury
            villas in prime locations like Lonavala, Karjat, Alibaug, and Pawna. We believe that a
            perfect vacation is a blend of comfort, style, and unforgettable experiences—and we are
            young hosts who believe in making every guest feel truly taken care of.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Beautiful, Aesthetic & Well-Designed Interiors",
              "Excellent Hospitality & Management",
              "Great Pool + Outdoor Vibe for Families & Groups",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-medium text-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-[#ff7000] shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/rooms"
            className="mt-8 inline-block px-7 py-3.5 rounded-full bg-[#ff7000] hover:bg-[#e66500] text-white text-xs font-bold uppercase tracking-wider transition"
          >
            Explore Our Villas
          </Link>
        </div>
      </section>

      <section className="bg-[#291D16] text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff7000]">
              Promise
            </span>
            <h2 className="text-3xl font-bold mt-2">The Promise We Deliver</h2>
            <p className="mt-3 text-sm text-neutral-300 max-w-2xl mx-auto">
              At Live In Luxury, your comfort, happiness, and satisfaction are our top priorities.
            </p>
          </div>
          <div className="space-y-5">
            {promises.map((p) => (
              <div key={p.label}>
                <div className="flex justify-between text-sm font-medium mb-1.5">
                  <span>{p.label}</span>
                  <span className="text-[#ff7000]">{p.pct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full bg-[#ff7000] rounded-full"
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
