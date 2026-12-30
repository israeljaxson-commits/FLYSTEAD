import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Flystead Travel | Flight Search and Simple Travel Guides",
  description: "Search fares from our travel partners and use simple guides to plan the rest of your trip.",
  openGraph: {
    title: "Flystead Travel | Flight Search and Simple Travel Guides",
    description: "Search fares from our travel partners and use simple guides to plan the rest of your trip.",
    siteName: "Flystead Travel",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  // Proves to Pinterest that we own this site. Removing it can disconnect the account.
  other: { "p:domain_verify": "21abc1c5404ce8045e21b3e2e9074589" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
