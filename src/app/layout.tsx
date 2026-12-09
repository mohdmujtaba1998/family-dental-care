import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071013",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://familydentalcareherbertpur.in"),
  title: {
    default: "Family Dental Care | Modern Dental Clinic in Herbertpur, Uttarakhand",
    template: "%s | Family Dental Care",
  },
  description:
    "Advanced, gentle and personalized dental care for the whole family in Herbertpur, Uttarakhand. General dentistry, root canal, teeth cleaning, braces, crowns & bridges.",
  keywords: [
    "Family Dental Care",
    "Dental Clinic in Herbertpur",
    "Dentist in Herbertpur",
    "Dentist near Vikasnagar",
    "Root Canal Treatment Herbertpur",
    "Teeth Cleaning Herbertpur",
    "Braces and Orthodontics Herbertpur",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Family Dental Care | Healthy Smiles for Life",
    description:
      "Patient-focused modern dental care and personalized oral healthcare in Herbertpur, Uttarakhand.",
    url: "/",
    siteName: "Family Dental Care",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#071013] text-[#0c1b22] font-sans overflow-x-clip">
        {children}
      </body>
    </html>
  );
}