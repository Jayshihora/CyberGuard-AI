import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

/**
 * CyberGuard AI — Root Layout
 * Applies global fonts, metadata, and base styles to all routes.
 */

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CyberGuard AI — Cybersecurity Platform",
    template: "%s | CyberGuard AI",
  },
  description:
    "CyberGuard AI is a production-quality cybersecurity platform featuring network scanning, website analysis, AI-powered threat detection, and SOC dashboards.",
  keywords: [
    "cybersecurity",
    "SOC dashboard",
    "network scanner",
    "threat detection",
    "AI security",
  ],
  authors: [{ name: "CyberGuard AI Team" }],
  openGraph: {
    title: "CyberGuard AI",
    description: "Modern AI-powered cybersecurity platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className="bg-bg-base text-white antialiased">
        {children}
      </body>
    </html>
  );
}
