import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Smile Craft Dental Studio | Painless Dentistry & Orthodontics",
  description:
    "Smile Craft Dental Studio led by Dr. Aarav Mehta, BDS, MDS (Orthodontics). Painless root canals, clear aligners, implants, and family dental care. Book on WhatsApp.",
  keywords: [
    "Smile Craft Dental Studio",
    "Dr. Aarav Mehta",
    "painless dentistry",
    "root canal treatment",
    "clear aligners",
    "dental implants",
    "orthodontist",
  ],
  openGraph: {
    title: "Smile Craft Dental Studio | Painless dentistry. Confident smiles.",
    description:
      "12+ years of orthodontic and restorative care by Dr. Aarav Mehta, BDS, MDS. 5,000+ happy patients and 4.9★ Google rating.",
    type: "website",
    locale: "en_IN",
    siteName: "Smile Craft Dental Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Smile Craft Dental Studio | Painless dentistry. Confident smiles.",
    description:
      "Modern, gentle dental care by Dr. Aarav Mehta, BDS, MDS (Orthodontics). Book your visit in seconds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="min-h-screen antialiased selection:bg-[var(--color-primary)] selection:text-white">
        {children}
      </body>
    </html>
  );
}
