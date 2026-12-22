"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import AutoHorizontalSlider from "@/components/AutoHorizontalSlider";
import { CLIENT_DIARIES } from "@/data/seedData";

export default function ClientMemoriesSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIdx]);

  const total = CLIENT_DIARIES.length;

  return (
    <>
      <AutoHorizontalSlider
        eyebrow="Memories"
        title="Client Memories"
        bgClass="bg-[#fff5eb]"
      >
        {CLIENT_DIARIES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            aria-label={`View memory ${idx + 1}`}
            className="shrink-0 w-[82%] sm:w-[48%] lg:w-[34%] snap-start relative rounded-2xl overflow-hidden aspect-[4/5] group bg-white p-1.5 sm:p-2 shadow-md border border-[#e6ddd3]/80 cursor-pointer text-left"
          >
            <div className="relative w-full h-full rounded-xl overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <p className="text-sm font-bold">{item.name}</p>
                <p className="text-xs text-[#ff7000] font-semibold">{item.tag}</p>
              </div>
            </div>
          </button>
        ))}
      </AutoHorizontalSlider>

      {/* Lightbox Modal on Click */}
      {activeIdx !== null && (
        <div
          className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIdx(null);
          }}
        >
          <button
            type="button"
            onClick={() => setActiveIdx(null)}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition"
          >
            <X className="w-5 h-5" />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx - 1 + total) % total)}
                aria-label="Previous memory"
                className="absolute left-3 sm:left-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx + 1) % total)}
                aria-label="Next memory"
                className="absolute right-3 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="max-w-2xl w-full max-h-[85vh] flex flex-col items-center">
            <img
              src={CLIENT_DIARIES[activeIdx].image}
              alt={`Client Memory ${activeIdx + 1}`}
              className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <span className="mt-3 text-xs font-semibold text-white/75">
              {activeIdx + 1} / {total}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
