import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import PublicShell from "@/components/PublicShell";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://liveinluxurystay.vercel.app"
  ),
  title: "Live In Luxury | Handpicked Luxury Villas in Lonavala, Karjat, Alibaug & Pawna",
  description:
    "Live In Luxury offers handpicked aesthetic and luxury villas with private pools in Lonavala, Karjat, Alibaug, and Pawna.",
  openGraph: {
    title: "Live In Luxury | Private Pool Villas in Lonavala, Karjat, Alibaug & Pawna",
    description:
      "Not Just a Stay. An Experience Worth Remembering. Handpicked luxury private pool villas.",
    type: "website",
    images: [
      {
        url: "/storage/7a2751a0-50e5-494e-b3fb-cc196a377681.avif",
        width: 1200,
        height: 630,
        alt: "Live In Luxury Private Pool Villas",
      },
    ],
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
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
