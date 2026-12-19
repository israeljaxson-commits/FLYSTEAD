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
      <header className="header">
        <nav className="nav container" aria-label="Main navigation">
          <Link className="brand" href="/" aria-label="Flystead Travel home"><span className="brand-mark"><span aria-hidden="true">✈</span></span>Flystead Travel</Link>
          <div className="nav-links">
            <Link className="nav-active" href="/flights" aria-current="page">Flights</Link>
            <Link href="/hotels">Hotels</Link>
            <Link href="/concierge">Concierge</Link>
            <Link href="/trips">My Trips</Link>
          </div>
          <div className="nav-actions">
            <a className="call-pill" href="tel:+18885852727"><span className="live-dot"/><span><small>Call a Specialist · 24/7</small><strong>888-585-2727</strong></span></a>
          </div>
        </nav>
      </header>

      <section className="hero flights-hero" id="top">
        <div className="hero-photo" />
        <div className="hero-overlay" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Unpublished international fares.<br/><span>Booked by humans.</span></h1>
            <p>Premium routes, flexible terms, and dedicated support from search to takeoff.</p>
            <div className="trust-line"><span>Save up to 50%</span><i/><span>Avg. $287+ off</span><i/><span>4.7/5 from 634K+ reviews</span></div>
          </div>
          <div className="search-card flights-search-card">
            <div id="tpwl-search" className="tpwl-search" aria-label="Flight search" />
            <Link className="search-secondary live-quote-button" href="/concierge">Get a live quote</Link>
          </div>
        </div>
      </section>

      <section className="flights-tickets-section">
        <div className="container">
          <div className="flight-tickets-card">
            <div id="tpwl-tickets" className="tpwl-tickets" aria-label="Flight results" />
            <p className="flight-search-note">
              Online fares are provided by travel partners, with checkout completed
              on the airline or agency site. Custom unpublished quotes are handled
              directly by Flystead Travel.
            </p>
          </div>
        </div>
      </section>

      <section className="flights-widget-section">
        <div className="container">
          <div className="flight-widget-card">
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
          </div>
        </div>
      </section>
    </main>
  );
}
