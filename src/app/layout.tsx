import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ClientEffects from "@/components/ClientEffects";
import ChatWidget from "@/components/ChatWidget";
import { ADSENSE_CLIENT, SITE_DOMAIN, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Find hardshell cases and padded gig bags that actually fit your guitar or bass. Search by model or exact length, bout width, and depth—distinguishing Manufacturer-Confirmed Fits from Dimensional Matches.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: SITE_DOMAIN,
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Answer one buying question with precision: Does my guitar fit here? Compare molded hardshells, ATA flight cases, and hybrid gig bags by model or exact dimensions.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    description:
      "Manufacturer-confirmed guitar case fit charts, dimension lookup, and hardshell vs gig bag buying comparisons.",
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
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${mono.variable}`}>
      <head>
        <Script
          id="adsense-auto-ads"
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen bg-[#f8f7f4] text-[#111c26] antialiased">
        <SmoothScroll />
        <ClientEffects />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
