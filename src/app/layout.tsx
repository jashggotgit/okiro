import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Okiro Coffee Roasters — Specialty Coffee & Japanese-Inspired Brewing",
  description:
    "Okiro Coffee Roasters, Raipur: specialty coffee, roasting and experimental beverages, with Japanese-inspired brewing techniques. 8 AM – 11:30 PM daily.",
  keywords: [
    "Okiro Coffee Roasters",
    "specialty coffee",
    "coffee roasting",
    "Raipur",
    "Japanese-inspired brewing",
  ],
  openGraph: {
    title: "Okiro Coffee Roasters",
    description:
      "Specialty coffee, roasting and experimental beverages, with Japanese-inspired brewing techniques.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${dmSans.variable} ${dmMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
