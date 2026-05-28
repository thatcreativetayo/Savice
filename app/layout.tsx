import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const siteUrl = "https://savice.vercel.app/";
const siteName = "Savice";
const siteDescription = "Built for players who take the game seriously. Book premium tennis courts, train with world-class coaches, and track your performance with advanced analytics. Join 2,400+ members at 32 courts with 40+ professional coaches.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#D8FB4C" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0F1E" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Savice - Premium Tennis Courts, World-Class Coaches & Performance Tracking",
    template: "%s | Savice",
  },
  description: siteDescription,
  keywords: [
    "tennis courts",
    "tennis coaching",
    "tennis lessons",
    "court booking",
    "tennis academy",
    "professional tennis coaches",
    "tennis training",
    "tennis performance tracking",
    "tennis club",
    "tennis programs",
    "beginner tennis",
    "advanced tennis training",
    "tennis court rental",
    "tennis facilities",
    "tennis membership",
  ],
  authors: [{ name: "Savice" }],
  creator: "Savice",
  publisher: "Savice",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: "Savice - Serve. Dominate. Repeat.",
    description: siteDescription,
    images: [
      {
        url: "/herobg.png",
        width: 1200,
        height: 630,
        alt: "Savice Tennis Courts - Premium Tennis Facilities",
        type: "image/png",
      },
      {
        url: "/about1.png",
        width: 1200,
        height: 630,
        alt: "Professional Tennis Courts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@letskrafft",
    creator: "@letskrafft",
    title: "Savice - Premium Tennis Courts & World-Class Coaching",
    description: siteDescription,
    images: ["/herobg.png"],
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
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/ball2.svg", sizes: "any" },
      { url: "/ball2.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/ball2.svg" },
    ],
  },
  manifest: "/manifest.json",
  category: "sports",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
