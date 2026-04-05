import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Leisure Travel Tourism | Explore the World Through Travel Vlogs",
  description:
    "Discover breathtaking destinations through cinematic travel vlogs, journey experiences, and adventure stories by Leisure Travel Tourism.",
  keywords: [
    "travel",
    "vlog",
    "tourism",
    "leisure travel",
    "YouTube",
    "adventure",
    "destinations",
  ],
  openGraph: {
    title: "Leisure Travel Tourism",
    description:
      "Real travel experiences, cinematic vlogs, and breathtaking journeys.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
