import type { Metadata } from "next";
import "./globals.css";

/**
 * CyberGuard AI — Root Layout
 * Applies global fonts, metadata, and base styles to all routes.
 */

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
    <html lang="en" className="dark">
      <body className="bg-bg-base text-white antialiased">
        {children}
      </body>
    </html>
  );
}
