import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import PublicShell from "@/components/PublicShell";
import { CONTACT_INFO } from "@/data/seedData";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://liveinluxurystay.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Live In Luxury | Handpicked Luxury Villas in Lonavala, Karjat, Alibaug & Pawna",
    template: "%s | Live In Luxury",
  },
  description:
    "Book handpicked luxury private pool villas in Lonavala, Karjat, Alibaug & Pawna. Perfect for family getaways, pool parties, pre-wedding shoots & weekend retreats.",
  keywords: [
    "luxury villas in lonavala",
    "private pool villa lonavala",
    "villa on rent in lonavala",
    "5bhk villa in lonavala",
    "4bhk villa in lonavala",
    "luxury staycation maharashtra",
    "karjat pool villas",
    "alibaug luxury villas",
    "pawna lake villas",
    "Live In Luxury",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Live In Luxury | Private Pool Villas in Lonavala, Karjat, Alibaug & Pawna",
    description:
      "Not Just a Stay. An Experience Worth Remembering. Handpicked luxury private pool villas.",
    url: SITE_URL,
    siteName: "Live In Luxury",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/storage/og-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Live In Luxury Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Live In Luxury | Private Pool Villas",
    description:
      "Handpicked luxury private pool villas in Lonavala, Karjat, Alibaug & Pawna.",
    images: ["/storage/og-logo.jpg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: CONTACT_INFO.brand,
  url: SITE_URL,
  telephone: CONTACT_INFO.phonePrimary,
  email: CONTACT_INFO.email,
  priceRange: "₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No 27, Shreeji Arcade, Opera House, Charni Road",
    addressLocality: "Mumbai",
    addressRegion: "MH",
    postalCode: "400004",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 09:00-21:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "20000",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-[#222222]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
