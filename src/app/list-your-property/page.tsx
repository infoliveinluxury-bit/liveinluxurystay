import type { Metadata } from "next";
import InquiryForm from "@/components/InquiryForm";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "List Your Property — Partner With Live In Luxury",
  description:
    "Own a luxury villa in Lonavala, Karjat, Alibaug, or Pawna? Partner with Live In Luxury for end-to-end management, marketing & higher occupancy.",
  alternates: {
    canonical: "/list-your-property",
  },
};

export default function ListYourPropertyPage() {
  return (
    <div className="min-h-screen bg-[#f7f5f1]/60">
      <section className="bg-[#222222] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ff7000]">
            Partner With Us
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">List Your Property</h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto">
            Own a luxury villa in Lonavala, Karjat, Alibaug, or Pawna? Partner with Live In Luxury
            for end-to-end management and higher occupancy.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-2 space-y-5">
          <h2 className="text-2xl font-bold text-neutral-900">Why Partner With Us?</h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            We handle marketing, guest screening, housekeeping, and on-ground hospitality so your
            villa earns consistently while staying well maintained.
          </p>
          <ul className="space-y-3">
            {[
              "Professional photography & social media promotion",
              "Verified guests & transparent booking payouts",
              "Dedicated caretaker training & regular maintenance",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-[#ff7000] shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <InquiryForm
            type="partner"
            title="Partner With Us"
            submitLabel="Submit Property Details"
          />
        </div>
      </section>
    </div>
  );
}
