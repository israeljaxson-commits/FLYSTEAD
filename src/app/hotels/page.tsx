"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, Headphones, MapPin, Plane, Users } from "lucide-react";

const hotelGuides = [
  {
    city: "Tokyo",
    first: "Shinjuku or Shibuya",
    business: "Marunouchi or Shinagawa",
    value: "Asakusa or Ueno",
    notes: "Typical nightly rates vary sharply by train station and season. Allow 60–90 minutes from Haneda or Narita depending on rail connection.",
  },
  {
    city: "London",
    first: "South Bank or Covent Garden",
    business: "The City or Canary Wharf",
    value: "Bloomsbury or King's Cross",
    notes: "Compare the room total including VAT and central London parking or transport fees. Heathrow transfers are often fastest by rail or pre-booked private car.",
  },
  {
    city: "Paris",
    first: "Saint-Germain or the 7th",
    business: "La Défense or Opera",
    value: "Montmartre or the 11th",
    notes: "Confirm room size and lift access; older boutique properties may be compact. Transit from CDG or Orly varies substantially by train arrival time.",
  },
  {
    city: "Dubai",
    first: "Downtown or Dubai Mall",
    business: "DIFC or Dubai Marina",
    value: "Al Barsha or Deira",
    notes: "Tourism fees and resort-style amenities can materially change the total. Metro access may reduce transfer costs, while resort beach areas usually need a taxi.",
  },
];

export default function HotelsPage() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("1 Room · 2 Guests");
  const [error, setError] = useState("");

  const submitRequest = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!destination.trim()) {
      setError("Please enter a destination.");
      return;
    }
    if (!checkin || !checkout) {
      setError("Please select both check-in and check-out dates.");
      return;
    }
    if (new Date(checkout) <= new Date(checkin)) {
      setError("Check-out must be after check-in.");
      return;
    }
    setError("");
    const params = new URLSearchParams({
      type: "hotel",
      destination: destination.trim(),
      checkin,
      checkout,
      guests,
    });
    router.push(`/concierge?${params.toString()}`);
  };

  const prefillCity = (city: string) => {
    setDestination(city);
    setError("");
    document.getElementById("hotel-search")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <main className="hotels-page">
      <header className="header">
        <nav className="nav container" aria-label="Main navigation">
          <Link className="brand" href="/" aria-label="Flystead Travel home"><span className="brand-mark"><Plane size={16}/></span>Flystead Travel</Link>
          <div className="nav-links">
            <Link href="/#top">Flights</Link>
            <Link className="nav-active" href="/hotels" aria-current="page">Hotels</Link>
            <Link href="/concierge">Concierge</Link>
            <Link href="/trips">My Trips</Link>
          </div>
          <a className="call-pill" href="tel:+18885852727"><span className="live-dot"/><span><small>Call a Specialist · 24/7</small><strong>888-585-2727</strong></span></a>
        </nav>
      </header>

      <section className="hotel-hero" id="top">
        <div className="hero-photo hotel-hero-photo" />
        <div className="hero-overlay" />
        <div className="container hotel-hero-inner">
          <div className="hero-copy">
            <h1>Handpicked stays.<br/><span>Booked by specialists.</span></h1>
            <p>Thoughtful hotels, clear totals, and support for complex or group trips.</p>
            <div className="trust-line"><span>Flexible cancellation</span><i/><span>Group-ready</span><i/><span>Human support 24/7</span></div>
          </div>

          {/* SWAP IN TRAVELPAYOUTS HOTEL WIDGET HERE ONCE BOOKING.COM / TRIP.COM UNLOCKS */}
          <div className="hotel-search-card" id="hotel-search">
            <form onSubmit={submitRequest}>
              <label className="hotel-field hotel-destination">
                <span>Destination</span>
                <div><MapPin size={17}/><input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="City or neighborhood" required /></div>
              </label>
              <label className="hotel-field">
                <span>Check-in</span>
                <div><CalendarDays size={17}/><input type="date" value={checkin} onChange={(event) => setCheckin(event.target.value)} required /></div>
              </label>
              <label className="hotel-field">
                <span>Check-out</span>
                <div><CalendarDays size={17}/><input type="date" value={checkout} onChange={(event) => setCheckout(event.target.value)} required /></div>
              </label>
              <label className="hotel-field">
                <span>Rooms & Guests</span>
                <div><Users size={17}/><select value={guests} onChange={(event) => setGuests(event.target.value)}>
                  <option>1 Room · 1 Guest</option>
                  <option>1 Room · 2 Guests</option>
                  <option>2 Rooms · 4 Guests</option>
                  <option>3 Rooms · 6 Guests</option>
                  <option>Group · 7+ Guests</option>
                </select></div>
              </label>
              <div className="hotel-actions">
                <button className="hotel-primary" type="submit">Request hotel rates <ArrowRight size={16}/></button>
                <button className="hotel-secondary" type="submit">Get a live quote <Headphones size={16}/></button>
              </div>
            </form>
            {error && <p className="hotel-error" role="alert">{error}</p>}
          </div>
          <p className="hotel-search-note">Tailored hotel quotes and group stays are handled directly by Flystead Travel specialists.</p>
        </div>
      </section>

      <section className="hotel-guides section">
        <div className="container">
          <div className="section-head">
            <div><p className="eyebrow">Neighborhood guidance</p><h2>Where to stay:<br/>City & neighborhood guides</h2></div>
            <p>Choose an area based on first-visit priorities, work needs, airport access, and how much you want to spend.</p>
          </div>
          <div className="hotel-guide-grid">
            {hotelGuides.map((guide) => (
              <article className="hotel-guide-card" key={guide.city}>
                <div className="hotel-guide-top"><p className="eyebrow">{guide.city}</p><button type="button" onClick={() => prefillCity(guide.city)}>Search {guide.city} <ArrowRight size={14}/></button></div>
                <div className="guide-row"><span>First-time visitor</span><strong>{guide.first}</strong></div>
                <div className="guide-row"><span>Business trip</span><strong>{guide.business}</strong></div>
                <div className="guide-row"><span>Value option</span><strong>{guide.value}</strong></div>
                <p>{guide.notes}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hotel-fees section">
        <div className="container fees-card">
          <div><p className="eyebrow">Before you book</p><h2>How to avoid hidden hotel fees</h2></div>
          <div className="fees-grid">
            <article><span>01</span><h3>Check mandatory extras</h3><p>Review resort, destination, facility, and housekeeping fees before comparing a nightly headline rate.</p></article>
            <article><span>02</span><h3>Clarify breakfast</h3><p>Confirm whether breakfast is included for every guest or only by a restricted check-in package.</p></article>
            <article><span>03</span><h3>Compare cancellation rules</h3><p>Flexible cancellation is usually clearer for changing plans; prepaid rates can be cheaper but less forgiving.</p></article>
            <article><span>04</span><h3>Plan after red-eyes</h3><p>If arriving early, request luggage storage or a confirmed early check-in instead of assuming a room is immediately available.</p></article>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand"><Link className="brand" href="/"><span className="brand-mark"><Plane size={16}/></span>Flystead Travel</Link><p>Thoughtful travel, made clear.</p></div>
          <div><h4>Explore</h4><Link href="/#top">Flights</Link><Link href="/hotels">Hotels</Link><Link href="/concierge">Concierge</Link></div>
          <div><h4>Support</h4><Link href="/trips">Manage trip</Link><a href="mailto:concierge@flysteadtravel.com">Contact us</a><Link href="/support/baggage">Baggage help</Link></div>
          <div><h4>Company & Legal</h4><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/accessibility">Accessibility</Link></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Flystead Travel. All rights reserved.</span><div><Link href="/privacy">Cookie Settings</Link><Link href="/privacy">Do Not Sell or Share</Link></div></div>
      </footer>
    </main>
  );
}
