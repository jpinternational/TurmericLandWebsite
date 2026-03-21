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
  metadataBase: new URL('https://www.turmericland.com'),
  title: "Turmericland | Premium Turmeric & Spice Export from India",
  description: "India's FSSAI & ISO certified turmeric exporter. Bulk turmeric powder & whole spices sourced from Erode — shipped worldwide with full compliance documentation.",
  keywords: [
    "Turmeric Export India",
    "Indian Spice Exporter",
    "Turmeric Wholesaler",
    "Golden Spice Export",
    "Premium Turmeric Powder",
    "Global Spice Trade",
    "Bulk Spice Sourcing",
    "Sustainably Sourced Spices",
    "Pure Indian Turmeric",
    "Turmeric Powder Bulk",
    "Curcumin Rich Turmeric",
    "Erode Turmeric Exporter",
    "Turmeric City India",
    "Whole Turmeric Export",
    "Organic Turmeric Supplier",
    "Spice Export Company India",
    "FSSAI Certified Spices",
    "ISO Certified Turmeric",
    "Turmeric Manufacturer India",
    "Buy Turmeric Wholesale"
  ],
  authors: [{ name: "Turmericland", url: "https://turmericland.com" }],
  creator: "Turmericland",
  publisher: "Turmericland",
  category: "Food & Spice Export",
  alternates: {
    canonical: "https://www.turmericland.com",
  },
  openGraph: {
    title: "Turmericland | Premium Turmeric & Spice Export from India",
    description: "Exporting India's finest turmeric and spices to the world. FSSAI, GMP & ISO certified. Quality, purity, and trust in every shipment.",
    url: "https://www.turmericland.com",
    siteName: "Turmericland",
    images: [
      {
        url: "https://www.turmericland.com/Images/hero-image.png",
        secureUrl: "https://www.turmericland.com/Images/hero-image.png",
        width: 1200,
        height: 800,
        alt: "Turmericland — Premium Indian Turmeric & Spice Exporter from Erode, India",
        type: "image/png",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Turmericland | Premium Turmeric & Spice Export from India",
    description: "Your trusted partner for bulk turmeric & spice exports from India. FSSAI, GMP & ISO certified.",
    images: ["https://www.turmericland.com/Images/hero-image.png"],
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
  icons: {
    icon: "/favicon.ico",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://turmericland.com/#organization",
                  "name": "Turmericland",
                  "url": "https://www.turmericland.com",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://www.turmericland.com/Images/Turmericland Logo.png",
                    "width": 400,
                    "height": 120
                  },
                  "description": "Turmericland is a premier exporter of high-quality Indian turmeric and spices. Established in 2015, we operate from Erode — India's Turmeric City — and supply certified, premium-grade turmeric to partners across North America, Europe, the Middle East, and Southeast Asia.",
                  "foundingDate": "2015",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "457/1 Muthampalayam",
                    "addressLocality": "Erode",
                    "addressRegion": "Tamilnadu",
                    "postalCode": "638009",
                    "addressCountry": "IN"
                  },
                  "contactPoint": [
                    {
                      "@type": "ContactPoint",
                      "telephone": "+91-99408-35333",
                      "contactType": "sales",
                      "availableLanguage": ["English", "Tamil"],
                      "areaServed": "Worldwide"
                    },
                    {
                      "@type": "ContactPoint",
                      "email": "sales@turmericland.com",
                      "contactType": "sales"
                    }
                  ],
                  "sameAs": [
                    "https://wa.me/919940835333"
                  ],
                  "hasOfferCatalog": {
                    "@type": "OfferCatalog",
                    "name": "Turmericland Product Catalog",
                    "itemListElement": [
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Product",
                          "name": "Premium Turmeric Powder",
                          "description": "High-curcumin turmeric powder sourced from certified farms in Erode, India. Available for bulk export.",
                          "brand": { "@type": "Brand", "name": "Turmericland" }
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Product",
                          "name": "Whole Turmeric (Finger & Bulb)",
                          "description": "Unprocessed whole turmeric rhizomes, carefully dried and graded for international export.",
                          "brand": { "@type": "Brand", "name": "Turmericland" }
                        }
                      },
                      {
                        "@type": "Offer",
                        "itemOffered": {
                          "@type": "Product",
                          "name": "Custom Spice Blends",
                          "description": "Expertly curated spice solutions tailored for international food and wellness sectors.",
                          "brand": { "@type": "Brand", "name": "Turmericland" }
                        }
                      }
                    ]
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.turmericland.com/#website",
                  "url": "https://www.turmericland.com",
                  "name": "Turmericland",
                  "description": "Official website of Turmericland — India's premium turmeric and spice exporter.",
                  "publisher": { "@id": "https://turmericland.com/#organization" },
                  "inLanguage": "en-US"
                },
                {
                  "@type": "WebPage",
                  "@id": "https://www.turmericland.com/#webpage",
                  "url": "https://www.turmericland.com",
                  "name": "Turmericland | Premium Turmeric & Spice Export from India",
                  "isPartOf": { "@id": "https://turmericland.com/#website" },
                  "about": { "@id": "https://turmericland.com/#organization" },
                  "description": "Turmericland exports premium-grade Indian turmeric and spices globally. FSSAI, GMP, and ISO certified. Trusted by partners in North America, Europe, Middle East, and Southeast Asia.",
                  "inLanguage": "en-US"
                }
              ]
            })
          }}
        />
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
