import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DealSignup from "@/components/deal-signup";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { KIT_FORM_ID } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free Flight Deal Alerts from New York | Flystead Travel",
  description: "Get an email when we find a cheap flight from New York, with the price, the dates and the cost of a bag.",
  alternates: { canonical: "/alerts" },
  openGraph: {
    title: "Free flight deal alerts from New York",
    description: "Get an email when we find a cheap flight, with the price, the dates and the cost of a bag.",
    siteName: "Flystead Travel",
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Flystead Travel" }],
  },
};

export default function AlertsPage() {
  if (!KIT_FORM_ID) notFound();

  return (
    <>
      <SiteHeader />
      <main className="section deals-page">
        <div className="container">
          <DealSignup heading="h1" />
          <ul className="deals-facts">
            <li><strong>Prices with dates</strong>We tell you when we checked each fare. Prices can change or sell out.</li>
            <li><strong>The real cost</strong>We mention bags and long layovers, not just the lowest number.</li>
            <li><strong>You choose where to book</strong>We don&apos;t sell tickets. You book on the partner&apos;s website.</li>
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
