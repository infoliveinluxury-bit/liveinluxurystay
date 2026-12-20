"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Compass, Home, ShoppingBag } from "lucide-react";

function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { CONTACT_INFO } from "@/data/seedData";
import { useWishlist } from "@/lib/wishlist";
import WishlistDrawer from "@/components/WishlistDrawer";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { count: wishlistCount } = useWishlist();
  const [wishlistOpen, setWishlistOpen] = useState(false);

  if (pathname.startsWith("/rooms/")) {
    return null;
  }

  return (
    <>
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 px-2 py-1.5 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-semibold transition ${
            pathname === "/" ? "text-[#ff7000]" : "text-neutral-500"
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Explore</span>
        </Link>

        <Link
          href="/rooms"
          className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-semibold transition ${
            pathname === "/rooms" ? "text-[#ff7000]" : "text-neutral-500"
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Villas</span>
        </Link>

        <button
          type="button"
          onClick={() => setWishlistOpen(true)}
          className="relative flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-semibold text-neutral-500 hover:text-[#ff7000] transition cursor-pointer"
        >
          <span className="relative">
            <ShoppingBag className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#ff7000] text-white text-[9px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </span>
          <span>Wishlist</span>
        </button>

        <a
          href={CONTACT_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-semibold text-[#E4405F] transition"
        >
          <InstagramIcon className="w-5 h-5" />
          <span>Instagram</span>
        </a>

        <a
          href={CONTACT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-semibold text-[#25D366]"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>WhatsApp</span>
        </a>
      </nav>

      <WishlistDrawer open={wishlistOpen} onClose={() => setWishlistOpen(false)} />
    </>
  );
}
