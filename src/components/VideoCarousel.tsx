"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import AutoHorizontalSlider from "@/components/AutoHorizontalSlider";
import { REEL_VIDEOS } from "@/data/seedData";

export default function VideoCarousel() {
  const [activeVideo, setActiveVideo] = useState<{
    id: number;
    title: string;
    src: string;
  } | null>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (activeVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeVideo]);

  return (
    <div ref={sectionRef}>
      <AutoHorizontalSlider
        eyebrow="Villa Walkthroughs"
        title="Experience The Vibe"
        bgClass="bg-[#f7f5f1]"
      >
        {REEL_VIDEOS.map((vid) => (
          <button
            key={vid.id}
            type="button"
            onClick={() => setActiveVideo(vid)}
            className="shrink-0 w-[68%] sm:w-[38%] lg:w-[23.5%] snap-start rounded-2xl overflow-hidden bg-neutral-900 shadow-md relative aspect-[9/15] group cursor-pointer text-left"
          >
            {inView ? (
              <video
                src={vid.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover pointer-events-none"
              />
            ) : (
              <div className="w-full h-full bg-neutral-900" />
            )}
          </button>
        ))}
      </AutoHorizontalSlider>

      {/* Video Popup Modal */}
      {mounted &&
        activeVideo &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveVideo(null);
            }}
          >
            <div className="relative w-full max-w-sm sm:max-w-md bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/15">
              <div className="absolute top-3 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-black/65 text-white text-xs font-semibold backdrop-blur-sm">
                  {activeVideo.title}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close Video"
                  className="pointer-events-auto w-9 h-9 rounded-full bg-white/90 hover:bg-[#ff7000] text-neutral-900 hover:text-white flex items-center justify-center shadow-md transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <video
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[82vh] object-contain bg-black"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
