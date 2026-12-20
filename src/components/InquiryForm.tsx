"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { CONTACT_INFO } from "@/data/seedData";

interface InquiryFormProps {
  type: "contact" | "partner";
  title: string;
  submitLabel: string;
}

export default function InquiryForm({ type, title, submitLabel }: InquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, name, email, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ ok: false, msg: data.error || "Failed to submit." });
      } else {
        const label = type === "partner" ? "List Your Property Inquiry" : "Contact Inquiry";
        const waMsg = [
          `Hi Live In Luxury! ${label}:`,
          `• Name: ${name}`,
          `• Email: ${email}`,
          phone ? `• Phone: ${phone}` : "",
          subject
            ? `• ${type === "partner" ? "Property Location" : "Subject"}: ${subject}`
            : "",
          `• Message: ${message}`,
        ]
          .filter(Boolean)
          .join("\n");
        const waUrl = `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(waMsg)}`;

        setStatus({
          ok: true,
          msg: "Submitted! Opening WhatsApp & sending email confirmation...",
        });
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");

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

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-lg border border-[#d7cfc8]/50 p-6 sm:p-8 space-y-5"
    >
      <h2 className="text-2xl font-bold text-neutral-900">{title}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-neutral-600 mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full h-11 px-3.5 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-neutral-600 mb-1.5">Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-neutral-600 mb-1.5">Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full h-11 px-3.5 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-neutral-600 mb-1.5">
            {type === "partner" ? "Property Location *" : "Subject"}
          </label>
          <input
            type="text"
            required={type === "partner"}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={type === "partner" ? "e.g., Lonavala 4BHK Villa" : "Booking / Shoot Inquiry"}
            className="w-full h-11 px-3.5 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-neutral-600 mb-1.5">Message *</label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            type === "partner"
              ? "Tell us about your villa (bedrooms, pool, amenities)..."
              : "How can we help you?"
          }
          className="w-full p-3.5 rounded-lg border border-[#d7cfc8] text-sm focus:outline-none focus:border-[#ff7000]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="px-8 py-3.5 rounded-full bg-[#ff7000] hover:bg-[#e66500] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
      >
        {loading ? "Sending..." : submitLabel}
      </button>

      {status && (
        <div
          className={`p-3.5 rounded-lg text-sm flex items-start gap-2 ${
            status.ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"
          }`}
        >
          {status.ok && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
          <span>{status.msg}</span>
        </div>
      )}
    </form>
  );
}
