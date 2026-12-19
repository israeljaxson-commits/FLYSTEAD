import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "International Flights | Flystead Travel",
  description:
    "Search international flights with Flystead Travel and connect with a live travel concierge for custom unpublished fares.",
  openGraph: {
    title: "International Flights | Flystead Travel",
    description:
      "Search international flights and talk with a Flystead Travel concierge.",
    url: "https://flysteadtravel.com/flights",
    siteName: "Flystead Travel",
    type: "website",
  },
};

export default function FlightsPage() {
  return (
    <main className="flights-page">
      <section className="flights-hero">
        <div className="container flights-heading">
          <p className="eyebrow">Flystead Travel flight search</p>
          <h1>Find your next flight.</h1>
          <p>
            Search flexible routes and compare options instantly, or work with
            a Flystead Travel specialist for a tailored unpublished fare.
          </p>
        </div>
      </section>

      <section className="flights-widget-section">
        <div className="container">
          <div className="flight-widget-card">
            <div id="tpwl-search" className="tpwl-search" aria-label="Flight search" />
            <div id="tpwl-tickets" className="tpwl-tickets" aria-label="Flight results" />

            <div className="flight-concierge-row">
              <div>
                <p className="eyebrow">Prefer a human touch?</p>
                <h2>Ask a Flystead Travel concierge</h2>
                <p>
                  For complex itineraries, premium cabins, or unpublished fares,
                  speak with a travel specialist.
                </p>
              </div>
              <Link className="flight-concierge-cta" href="/concierge">
                Get a live quote
              </Link>
            </div>

            <p className="flight-search-note">
              Online fares are provided by travel partners, with checkout completed
              on the airline or agency site. Custom unpublished quotes are handled
              directly by Flystead Travel.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
