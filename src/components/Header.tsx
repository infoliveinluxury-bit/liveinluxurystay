"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Phone,
  Menu,
  X,
  Home,
  Mountain,
  Trees,
  Waves,
  Compass,
  UserCircle2,
  ShoppingBag,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/seedData";
import { useWishlist } from "@/lib/wishlist";
import WishlistDrawer from "@/components/WishlistDrawer";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const CATEGORY_TABS = [
  { label: "All Villas", href: "/rooms", icon: Home },
  { label: "Lonavala", href: "/rooms?location=lonavala", icon: Mountain },
  { label: "Karjat", href: "/rooms?location=karjat", icon: Trees },
  { label: "Alibaug", href: "/rooms?location=alibaug", icon: Waves },
  { label: "Pawna", href: "/rooms?location=pawna", icon: Compass },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const { count: wishlistCount } = useWishlist();
  const isVillaDetail = pathname.startsWith("/rooms/");

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-orange-100 shadow-xs">
      {/* Signature Orange Announcement Bar (single slim line) */}
      <div className="bg-[#ff7000] text-white text-[10px] sm:text-xs font-semibold py-1 px-3 text-center whitespace-nowrap truncate tracking-wide">
        Not Just a Stay. An Experience Worth Remembering
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 relative">
        {/* Mobile Left: Burger Menu */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-full border border-neutral-200 text-neutral-800 hover:border-[#ff7000] transition cursor-pointer shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Brand (Centered on mobile, Left on desktop) */}
        <Link
          href="/"
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#ff7000] whitespace-nowrap md:static absolute left-1/2 -translate-x-1/2 md:translate-x-0"
        >
          Live In Luxury
        </Link>

        {/* Mobile Right: Call + Shopping-Bag Wishlist Icons */}
        <div className="md:hidden flex items-center gap-2 shrink-0">
          <a
            href={`tel:${CONTACT_INFO.phonePrimary.replace(/\s+/g, "")}`}
            aria-label="Call Us"
            title={`Call ${CONTACT_INFO.phonePrimary}`}
            className="p-2 rounded-full border border-neutral-200 text-[#ff7000] hover:border-[#ff7000] transition"
          >
            <Phone className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label="Open Wishlist"
            className="relative p-2 rounded-full border border-neutral-200 text-neutral-800 hover:border-[#ff7000] hover:text-[#ff7000] transition cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#ff7000] text-white text-[10px] font-bold flex items-center justify-center shadow-xs">
                {wishlistCount}
              </span>
            )}
          </button>
        </div>

        {/* Center Airbnb-style Icon Tabs */}
        <nav className="hidden lg:flex items-center gap-7">
          {CATEGORY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === "/" && tab.label === "All Villas";
            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={`group flex flex-col items-center gap-1 py-2 border-b-2 transition-all ${
                  isActive
                    ? "border-[#ff7000] text-[#ff7000]"
                    : "border-transparent text-neutral-500 hover:text-[#ff7000] hover:border-[#ff7000]/40"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-semibold whitespace-nowrap">{tab.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Host + Wishlist + Menu Pill */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label="Open Wishlist"
            title="Saved Villas Wishlist"
            className="relative p-2.5 rounded-full border border-[#ff7000]/40 bg-[#fff5eb] text-[#ff7000] hover:bg-[#ff7000] hover:text-white transition cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#ff7000] text-white text-[10px] font-bold flex items-center justify-center border border-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <Link
            href="/list-your-property"
            className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#ff7000] hover:bg-[#e66500] text-white transition whitespace-nowrap shadow-xs"
          >
            List your property
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Account and Contact Menu"
              className="flex items-center gap-2.5 pl-3 pr-2 py-1.5 rounded-full border border-[#ff7000]/40 bg-[#fff5eb] hover:shadow-md transition cursor-pointer"
            >
              <Menu className="w-4 h-4 text-neutral-700" />
              <UserCircle2 className="w-7 h-7 text-[#ff7000]" />
            </button>

            {menuOpen && (
              <div
                onMouseLeave={() => setMenuOpen(false)}
                className="absolute right-0 mt-2 w-60 rounded-2xl bg-white shadow-xl border border-neutral-100 py-2 z-50"
              >
                <a
                  href={`tel:${CONTACT_INFO.phonePrimary.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-neutral-800 hover:bg-orange-50 hover:text-[#ff7000] transition"
                >
                  <Phone className="w-4 h-4 text-[#ff7000]" />
                  {CONTACT_INFO.phonePrimary}
                </a>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-neutral-800 hover:bg-orange-50 hover:text-[#ff7000] transition"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  WhatsApp Concierge
                </a>
                <div className="my-1.5 border-t border-neutral-100" />
                <Link
                  href="/rooms"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                >
                  All Villas
                </Link>
                <Link
                  href="/about-us"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                >
                  About Us
                </Link>
                <Link
                  href="/contact-us"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                >
                  Contact Us
                </Link>
                <Link
                  href="/list-your-property"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-sm font-medium text-[#ff7000] hover:bg-orange-50"
                >
                  List Your Property
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Scrollable Icon + Label Tabs (hidden for now) */}
      {/* {!mobileOpen && !isVillaDetail && (
        <div className="lg:hidden border-t border-neutral-100 px-4 flex items-center gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = pathname === "/" && tab.label === "All Villas";
            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={`shrink-0 flex flex-col items-center gap-0.5 py-1.5 border-b-2 transition-all ${
                  isActive
                    ? "border-[#ff7000] text-[#ff7000]"
                    : "border-transparent text-neutral-500 hover:text-[#ff7000]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-semibold whitespace-nowrap">{tab.label}</span>
              </Link>
            );
          })}
        </div>
      )} */}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-neutral-100 px-5 py-4 space-y-3 shadow-lg">
          <div className="grid grid-cols-3 gap-2 pb-2">
            {CATEGORY_TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.label}
                  href={tab.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-col items-center gap-1 p-2 rounded-xl bg-neutral-50 text-xs font-medium text-neutral-700"
                >
                  <Icon className="w-4 h-4 text-[#ff7000]" />
                  {tab.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-2 border-t border-neutral-100 flex flex-col gap-2">
            <Link
              href="/about-us"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-sm font-medium text-neutral-700"
            >
              About Us
            </Link>
            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-sm font-medium text-neutral-700"
            >
              Contact Us
            </Link>
            <Link
              href="/list-your-property"
              onClick={() => setMobileOpen(false)}
              className="w-full py-2.5 rounded-full bg-[#ff7000] text-white text-center text-xs font-bold uppercase tracking-wider"
            >
              List Your Property
            </Link>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-full border border-[#ff7000] text-[#ff7000] text-center text-xs font-bold uppercase tracking-wider"
            >
              WhatsApp {CONTACT_INFO.phonePrimary}
            </a>
          </div>
        </div>
      )}

      <WishlistDrawer open={wishlistOpen} onClose={() => setWishlistOpen(false)} />
    </header>
  );
}
