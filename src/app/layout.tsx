import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Flystead Travel | International Flights and Human Support",
  description: "Flystead Travel helps travelers search transparent international fares with 24/7 live specialist support.",
  openGraph: {
    title: "Flystead Travel | International Flights and Human Support",
    description: "Flystead Travel helps travelers search transparent international fares with 24/7 live specialist support.",
    url: "https://flysteadtravel.com",
    siteName: "Flystead Travel",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
