"use client";

import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  MapPin,
  Plane,
  Search,
  SlidersHorizontal,
  Star,
  Users,
} from "lucide-react";
import FlightSearchWidget from "@/components/flight-search-widget";

const hubs = [
  {
    code: "NYC",
    city: "New York",
    routes: [
      { destination: "LAX", place: "Los Angeles", price: 184, oldPrice: 318 },
      { destination: "SFO", place: "San Francisco", price: 207, oldPrice: 289 },
      { destination: "MIA", place: "Miami", price: 92, oldPrice: 166 },
    ],
  },
  {
    code: "LAX",
    city: "Los Angeles",
    routes: [
      { destination: "NRT", place: "Tokyo", price: 599, oldPrice: 912 },
      { destination: "JFK", place: "New York", price: 184, oldPrice: 318 },
      { destination: "MEX", place: "Mexico City", price: 241, oldPrice: 335 },
    ],
  },
  {
    code: "MIA",
    city: "Miami",
    routes: [
      { destination: "CUN", place: "Cancún", price: 159, oldPrice: 221 },
      { destination: "SJU", place: "San Juan", price: 126, oldPrice: 198 },
      { destination: "JFK", place: "New York", price: 92, oldPrice: 166 },
    ],
  },
  {
    code: "ORD",
    city: "Chicago",
    routes: [
      { destination: "LHR", place: "London", price: 511, oldPrice: 742 },
      { destination: "LAX", place: "Los Angeles", price: 178, oldPrice: 274 },
      { destination: "MIA", place: "Miami", price: 116, oldPrice: 189 },
    ],
  },
  {
    code: "DFW",
    city: "Dallas",
    routes: [
      { destination: "CDG", place: "Paris", price: 538, oldPrice: 790 },
      { destination: "LAX", place: "Los Angeles", price: 148, oldPrice: 236 },
      { destination: "SFO", place: "San Francisco", price: 161, oldPrice: 249 },
    ],
  },
] as const;

function fareUrl(origin: string, destination: string, trip: string) {
  const params = new URLSearchParams({
    origin,
    destination,
    trip,
  });
  return `https://yourdomain.com/search?${params.toString()}`;
}

export default function Home() {
  const [activeHub, setActiveHub] = useState("NYC");
  const [tripType, setTripType] = useState("Round trip");
  const hub = hubs.find((item) => item.code === activeHub) ?? hubs[0];
  const tripParam = tripType === "One way" ? "oneway" : tripType === "Multi-city" ? "multicity" : "roundtrip";

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <header className="nav-shell">
        <div className="page-container nav">
          <a href="#" className="brand" aria-label="Skylark home">
            <span className="brand-mark"><Plane size={18} strokeWidth={2.5} /></span>
            Skylark
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#deals">Deals</a>
            <a href="#search">Search</a>
            <a href="#how-it-works">How it works</a>
          </nav>
          <a href="#search" className="nav-cta">Find a flight</a>
        </div>
      </header>

      <section className="hero-section">
        <div className="page-container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">US FLIGHT DEALS</p>
            <h1>Good trips start with <span>great fares.</span></h1>
            <p className="hero-description">
              Handpicked routes, nonstop options, and prices worth packing for.
            </p>
          </div>

          <div className="search-card" id="search">
            <div className="trip-tabs" role="tablist" aria-label="Trip type">
              {["Round trip", "One way", "Multi-city"].map((type) => (
                <button
                  key={type}
                  className={tripType === type ? "active" : ""}
                  type="button"
                  role="tab"
                  aria-selected={tripType === type}
                  onClick={() => setTripType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
            <div className="search-fields">
              <button className="search-field" type="button">
                <MapPin size={18} />
                <span><small>From</small><strong>{activeHub} · {hub.city}</strong></span>
              </button>
              <button className="search-field" type="button">
                <MapPin size={18} />
                <span><small>To</small><strong>Anywhere</strong></span>
              </button>
              <button className="search-field" type="button">
                <CalendarDays size={18} />
                <span><small>Dates</small><strong>Add dates</strong></span>
              </button>
              <button className="search-field" type="button">
                <Users size={18} />
                <span><small>Travelers</small><strong>1 adult</strong></span>
                <ChevronDown size={16} />
              </button>
              <button className="search-button" type="button" aria-label="Search flights">
                <Search size={20} />
              </button>
            </div>
            <FlightSearchWidget />
          </div>
        </div>
      </section>

      <section className="deals-section" id="deals">
        <div className="page-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">DEPARTURE HUB</p>
              <h2>Where are you flying from?</h2>
            </div>
            <button className="filter-button" type="button">
              <SlidersHorizontal size={16} /> Filters
            </button>
          </div>

          <div className="hub-switcher" role="tablist" aria-label="US departure hub">
            {hubs.map((item) => (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={activeHub === item.code}
                className={activeHub === item.code ? "active" : ""}
                onClick={() => setActiveHub(item.code)}
              >
                <strong>{item.code}</strong>
                <span>{item.city}</span>
              </button>
            ))}
          </div>

          <div className="route-grid">
            {hub.routes.map((route) => (
              <a
                key={route.destination}
                className="route-card"
                href={fareUrl(activeHub, route.destination, tripParam)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="route-card-top">
                  <span className="route-label">{tripType}</span>
                  <span className="deal-label">Sample deal</span>
                </div>
                <div className="route-main">
                  <div>
                    <p>{hub.city}</p>
                    <strong>{activeHub}</strong>
                  </div>
                  <ArrowRight className="route-arrow" size={22} />
                  <div className="route-destination">
                    <p>{route.place}</p>
                    <strong>{route.destination}</strong>
                  </div>
                </div>
                <div className="route-card-footer">
                  <div>
                    <span className="old-price">${route.oldPrice}</span>
                    <span className="new-price">from ${route.price}</span>
                  </div>
                  <span className="view-link">View flight <ArrowRight size={15} /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="trust-section" id="how-it-works">
        <div className="page-container trust-grid">
          <div>
            <p className="eyebrow">WHY SKYLARK</p>
            <h2>Less searching.<br />More seeing the world.</h2>
          </div>
          <div className="trust-features">
            <article>
              <span><Star size={19} /></span>
              <h3>Worth checking</h3>
              <p>Routes selected for price, timing, and travel demand.</p>
            </article>
            <article>
              <span><CalendarDays size={19} /></span>
              <h3>Flexible dates</h3>
              <p>Compare nearby dates and discover smarter departures.</p>
            </article>
            <article>
              <span><Plane size={19} /></span>
              <h3>One simple search</h3>
              <p>Move from inspiration to booking in a few clear steps.</p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
