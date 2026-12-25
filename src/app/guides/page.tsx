import type { Metadata } from "next";
import GuideCards from "@/components/guide-cards";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata: Metadata = {
  title: "Travel Guides | Flystead Travel",
  description: "Simple guides to comparing flight prices, connections, cancellations and baggage.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <SiteHeader active="guides" />
      <main className="section guides-page">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">Travel guides</p><h1>Know the details before you pay.</h1></div><p>Short, practical advice with links to official sources where rules apply.</p></div>
          <GuideCards />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
