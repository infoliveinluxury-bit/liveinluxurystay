"use client";

import { useState } from "react";
import { Calendar, Users, CheckCircle2, Minus, Plus } from "lucide-react";
import { CONTACT_INFO } from "@/data/seedData";
import WhatsAppIcon from "@/components/WhatsAppIcon";

interface BookingFormProps {
  villaSlug: string;
  villaName: string;
  pricePerNight: number;
  maxAdults: number;
  isModal?: boolean;
}

export default function BookingForm({
  villaSlug,
  villaName,
  pricePerNight,
  maxAdults,
  isModal = false,
}: BookingFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(4);
  const [kids, setKids] = useState(0);
  const [kidAges, setKidAges] = useState<number[]>([]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const updateKidsCount = (nextCount: number) => {
    const clamped = Math.max(0, Math.min(10, nextCount));
    setKids(clamped);
    setKidAges((prev) => {
      if (clamped > prev.length) {
        return [...prev, ...Array(clamped - prev.length).fill(6)];
      }
      return prev.slice(0, clamped);
    });
  };

  const totalGuests = adults + kids;
  const kidsSummary =
    kids > 0
      ? ` + ${kids} Kid${kids > 1 ? "s" : ""} (Ages: ${kidAges
          .map((a) => (a === 0 ? "<1" : `${a}y`))
          .join(", ")})`
      : "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const guestBreakdown = `Adults: ${adults}${kidsSummary}`;
      const combinedNotes = notes.trim()
        ? `${guestBreakdown} | ${notes.trim()}`
        : guestBreakdown;

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          villaSlug,
          villaName,
          name,
          phone,
          email,
          checkIn,
          checkOut,
          guests: totalGuests,
          notes: combinedNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ ok: false, msg: data.error || "Something went wrong." });
      } else {
        const waMsg = [
          `Hi Live In Luxury! New Villa Booking Request:`,
          `• Villa: ${villaName}`,
          `• Name: ${name}`,
          `• Phone: ${phone}`,
          `• Email: ${email}`,
          `• Check-In: ${checkIn}`,
          `• Check-Out: ${checkOut}`,
          `• Guests: ${adults} Adults${kidsSummary}`,
          notes.trim() ? `• Notes: ${notes.trim()}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        const waUrl = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(waMsg)}`;

        setStatus({
          ok: true,
          msg: "Booking request sent! Opening WhatsApp & sending email confirmation...",
        });
        setName("");
        setPhone("");
        setEmail("");
        setNotes("");

        const win = window.open(waUrl, "_blank");
        if (!win) {
          window.location.href = waUrl;
        }
      }
    } catch {
      setStatus({ ok: false, msg: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hi Live In Luxury! I would like to book ${villaName}${
      checkIn ? ` from ${checkIn}` : ""
    }${checkOut ? ` to ${checkOut}` : ""} for ${adults} Adults${kidsSummary}.`
  );

  return (
    <div
      className={
        isModal
          ? "bg-white p-5 sm:p-6"
          : "bg-white rounded-2xl shadow-xl border border-[#d7cfc8]/60 p-6 sticky top-24"
      }
    >
      <div className="flex items-baseline justify-between pb-4 border-b border-neutral-100">
        <div>
          <span className="text-2xl font-bold text-[#ff7000]">
            ₹{pricePerNight.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-neutral-500"> / night</span>
        </div>
        <span className="text-xs font-medium text-neutral-500">Max {maxAdults} Guests</span>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-neutral-600 mb-1">Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full h-10 px-3 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">Phone *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full h-10 px-3 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-10 px-3 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="min-w-0">
            <label className="flex items-center gap-1 text-xs font-semibold text-neutral-600 mb-1">
              <Calendar className="w-3.5 h-3.5 text-[#ff7000]" /> Check-In *
            </label>
            <input
              type="date"
              required
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="block w-full min-w-0 max-w-full box-border appearance-none bg-white h-10 px-2.5 rounded-lg border border-[#d7cfc8] text-xs focus:outline-none focus:border-[#ff7000] [&::-webkit-date-and-time-value]:text-left"
            />
          </div>
          <div className="min-w-0">
            <label className="flex items-center gap-1 text-xs font-semibold text-neutral-600 mb-1">
              <Calendar className="w-3.5 h-3.5 text-[#ff7000]" /> Check-Out *
            </label>
            <input
              type="date"
              required
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="block w-full min-w-0 max-w-full box-border appearance-none bg-white h-10 px-2.5 rounded-lg border border-[#d7cfc8] text-xs focus:outline-none focus:border-[#ff7000] [&::-webkit-date-and-time-value]:text-left"
            />
          </div>
        </div>

        {/* Adults & Kids Steppers + Kid Ages */}
        <div className="space-y-3 p-3.5 rounded-xl bg-[#f7f5f1] border border-[#d7cfc8]/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-neutral-900 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#ff7000]" />
                Adults
              </p>
              <p className="text-[11px] text-neutral-500">Above 10 yrs</p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAdults((a) => Math.max(1, a - 1))}
                aria-label="Decrease adults"
                className="w-7 h-7 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800 cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-bold w-5 text-center">{adults}</span>
              <button
                type="button"
                onClick={() => setAdults((a) => Math.min(maxAdults + 4, a + 1))}
                aria-label="Increase adults"
                className="w-7 h-7 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="border-t border-[#d7cfc8]/50 pt-2.5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-neutral-900">Kids</p>
              <p className="text-[11px] text-neutral-500">Between 6–10 yrs</p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => updateKidsCount(kids - 1)}
                aria-label="Decrease kids"
                className="w-7 h-7 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800 cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-bold w-5 text-center">{kids}</span>
              <button
                type="button"
                onClick={() => updateKidsCount(kids + 1)}
                aria-label="Increase kids"
                className="w-7 h-7 rounded-full bg-white border border-neutral-300 flex items-center justify-center text-neutral-800 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>

          {kids > 0 && (
            <div className="border-t border-[#d7cfc8]/50 pt-2.5 space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-600">
                Select Kid{kids > 1 ? "s" : ""} Age
              </p>
              <div className="grid grid-cols-2 gap-2">
                {kidAges.map((age, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 bg-white rounded-lg border border-[#d7cfc8] px-2.5 py-1.5"
                  >
                    <span className="text-[11px] font-semibold text-neutral-700 shrink-0">
                      Kid {idx + 1}
                    </span>
                    <select
                      value={age}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setKidAges((prev) =>
                          prev.map((a, i) => (i === idx ? val : a))
                        );
                      }}
                      className="text-xs font-bold text-[#ff7000] bg-transparent focus:outline-none cursor-pointer"
                    >
                      <option value={0}>&lt; 1 yr</option>
                      {Array.from({ length: 12 }, (_, y) => y + 1).map((yr) => (
                        <option key={yr} value={yr}>
                          {yr} {yr === 1 ? "yr" : "yrs"}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-neutral-600 mb-1">
            Special Requests
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any celebration setup, meals, or questions..."
            className="w-full p-3 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-full bg-[#ff7000] hover:bg-[#e66500] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
        >
          {loading ? "Sending Request..." : "Request Booking"}
        </button>

        <a
          href={`${CONTACT_INFO.whatsappUrl}?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 rounded-full border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition"
        >
          <WhatsAppIcon className="w-4 h-4" />
          Book via WhatsApp
        </a>

        {status && (
          <div
            className={`p-3 rounded-lg text-xs flex items-start gap-2 ${
              status.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
            }`}
          >
            {status.ok && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
            <span>{status.msg}</span>
          </div>
        )}
      </form>
    </div>
  );
}
