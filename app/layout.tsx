import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Geist_Mono } from "next/font/google";
import "./globals.css";

/**
 * Display font — high-contrast editorial serif for major headings.
 * DM Serif Display: strong personality, great for large text.
 */
const dmSerifDisplay = DM_Serif_Display({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Mono font — clean technical mono for UI, metadata, and builder IDs.
 * Geist Mono: readable, modern, good character support.
 */
const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HH Goa '26 — Builder Pass",
  description:
    "Build your HH Goa 2026 Builder Pass. Create your identity, crew frame, and #FrameInGoa post.",
  keywords: [
    "HH Goa",
    "Hacker House Goa",
    "Builder Pass",
    "FrameInGoa",
    "hackathon",
    "developer identity",
  ],
  openGraph: {
    title: "HH Goa '26 — Builder Pass",
    description:
      "Not just a frame. Your builder identity. Create your HH Goa 2026 Builder Pass.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HH Goa '26 — Builder Pass",
    description: "Not just a frame. Your builder identity. #FrameInGoa",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Use dvh-safe approach on mobile
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSerifDisplay.variable} ${geistMono.variable} h-full`}
    >
      <body className="hhg-body min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
