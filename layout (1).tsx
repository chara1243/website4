import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Environmental Review — Charan Bhattarai",
    template: "%s — The Environmental Review",
  },
  description:
    "The Environmental Review — Issue 01: the research portfolio of Charan Bhattarai, environmental-science researcher working on air quality, Himalayan water resources, and climate resilience in Nepal.",
  keywords: [
    "Charan Bhattarai",
    "environmental science",
    "air quality Nepal",
    "Phoksundo Lake",
    "hydrochemistry",
    "climate change research",
  ],
  authors: [{ name: "Charan Bhattarai" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "The Environmental Review — Charan Bhattarai",
    description:
      "A research portfolio: air quality, Himalayan water resources, and climate resilience.",
    url: siteUrl,
    siteName: "The Environmental Review",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Environmental Review — Charan Bhattarai",
    description: "Air quality, Himalayan water resources, and climate resilience.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${inter.variable}`}>
      <body className="font-serif antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
