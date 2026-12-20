import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import { CONTACT_INFO } from "@/data/seedData";

export const metadata: Metadata = {
  title: "Contact Us — Book Direct or Plan Group Celebrations",
  description:
    "Contact Live In Luxury at +91 77009 00819 or info.liveinluxury@gmail.com for villa bookings, availability, brand shoots, and group events.",
  alternates: {
    canonical: "/contact-us",
  },
};

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-[#f7f5f1]/60">
      <section className="bg-[#222222] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#ff7000]">
            Contact Us
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold mt-2">Get In Touch</h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto">
            Have questions about a villa, dates, or group celebration? Reach out to our team.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="space-y-5">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#d7cfc8]/40 flex items-start gap-4">
            <MapPin className="w-6 h-6 text-[#ff7000] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-neutral-900">Office Address</h3>
              <p className="text-sm text-neutral-600 mt-1">{CONTACT_INFO.address}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#d7cfc8]/40 flex items-start gap-4">
            <Phone className="w-6 h-6 text-[#ff7000] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-neutral-900">Call / WhatsApp</h3>
              <p className="text-sm text-neutral-600 mt-1">{CONTACT_INFO.phonePrimary}</p>
              <p className="text-sm text-neutral-600">{CONTACT_INFO.phoneSecondary}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#d7cfc8]/40 flex items-start gap-4">
            <Mail className="w-6 h-6 text-[#ff7000] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-neutral-900">Email Us</h3>
              <p className="text-sm text-neutral-600 mt-1">{CONTACT_INFO.email}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#d7cfc8]/40 flex items-start gap-4">
            <Clock className="w-6 h-6 text-[#ff7000] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-neutral-900">Working Hours</h3>
              <p className="text-sm text-neutral-600 mt-1">{CONTACT_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <InquiryForm
            type="contact"
            title="Send Us a Message"
            submitLabel="Send Message"
          />
        </div>
      </section>
    </div>
  );
}
