import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
      <body className="min-h-full flex flex-col">
        {children}
        <Script id="tpwl-main" strategy="afterInteractive">
          {`(function () {
window.TPWL_CONFIGURATION = {
...(window.TPWL_CONFIGURATION || {}),
resultsURL: "https://flystead.vercel.app/flights",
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
