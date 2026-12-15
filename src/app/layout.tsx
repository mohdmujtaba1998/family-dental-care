import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#071013" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://familydentalcareherbertpur.in"),
  title: {
    default:
      "Family Dental Care | Implant & Orthodontic Center in Herbertpur",
    template: "%s | Family Dental Care Herbertpur",
  },
  description:
    "Advanced, gentle dental care for families in Herbertpur near Vikasnagar, Uttarakhand. Root canal (RCT), dental implants, braces, clear aligners, kids dentistry, and teeth cleaning.",
  keywords: [
    "Family Dental Care Herbertpur",
    "Dental Clinic in Herbertpur",
    "Dentist in Herbertpur",
    "Dentist near Vikasnagar",
    "Root Canal Treatment Herbertpur",
    "Dental Implants Herbertpur Uttarakhand",
    "Braces and Orthodontist Herbertpur",
    "Teeth Cleaning Herbertpur",
  ],
  authors: [{ name: "Family Dental Care" }],
  creator: "Family Dental Care",
  publisher: "Family Dental Care",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Family Dental Care | Implant & Orthodontic Center, Herbertpur",
    description:
      "Patient-focused dental care open all 7 days on Dehradun Road, Herbertpur, Uttarakhand.",
    url: "/",
    siteName: "Family Dental Care",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-clinic.jpg",
        width: 1200,
        height: 630,
        alt: "Family Dental Care Clinic in Herbertpur, Uttarakhand",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Family Dental Care | Implant & Orthodontic Center, Herbertpur",
    description:
      "Gentle, modern dental care for the whole family in Herbertpur, Uttarakhand.",
    images: ["/og-clinic.jpg"],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Family Dental Care – Implant & Orthodontic Center",
  url: "https://familydentalcareherbertpur.in",
  inLanguage: "en-IN",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth scroll-pt-24 antialiased`}
    >
      <body className="flex min-h-dvh flex-col overflow-x-clip bg-[#071013] font-sans text-[#f8fafc] selection:bg-[#22e5e5]/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#22e5e5] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#061317] focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Header />

        <main
          id="main-content"
          className="flex-1 pt-[88px] focus:outline-none lg:pt-[120px]"
          tabIndex={-1}
        >
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}