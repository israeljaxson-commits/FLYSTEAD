import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Script id="tpwl-main" strategy="afterInteractive">
          {`(function () {
window.TPWL_CONFIGURATION = {
...(window.TPWL_CONFIGURATION || {}),
};
var script = document.createElement("script");
script.async = true;
script.type = "module";
script.src = "https://tpwidg.com/wl_web/main.js?wl_id=26056";
document.head.appendChild(script);
})();`}
        </Script>
      </body>
    </html>
  );
}
