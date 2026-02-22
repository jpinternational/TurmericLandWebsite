import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Geist, Geist_Mono } from "next/font/google";
import VisitorTracker from "@/components/VisitorTracker";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://turmericland.com'),
  title: "Turmericland | Premium Turmeric & Spice Export from India",
  description: "Turmericland is a leading global exporter of premium-grade Indian turmeric and spices. Sourced from the heartlands of India, we provide authentic, sustainable, and high-quality spices to partners across continents.",
  keywords: [
    "Turmeric Export India",
    "Indian Spice Exporter",
    "Turmeric Wholesaler",
    "Golden Spice Export",
    "Premium Turmeric Powder",
    "Global Spice Trade",
    "Bulk Spice Sourcing",
    "Sustainably Sourced Spices",
    "Pure Indian Turmeric"
  ],
  authors: [{ name: "Turmericland" }],
  openGraph: {
    title: "Turmericland | Premium Turmeric & Spice Export from India",
    description: "Exporting India's finest turmeric and spices to the world. Quality, purity, and trust in every shipment.",
    url: "https://turmericland.com",
    siteName: "Turmericland",
    images: [
      {
        url: "/Images/hero-image.png",
        width: 1200,
        height: 800,
        alt: "Turmericland Turmeric Export",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turmericland | Premium Turmeric & Spice Export from India",
    description: "Your trusted partner for bulk spice exports and premium turmeric from India.",
    images: ["/Images/hero-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased lenis-smooth`}
      >
        <SmoothScroll>
          <VisitorTracker />
          {children}
          <Toaster />
        </SmoothScroll>
      </body>
    </html>
  );
}
