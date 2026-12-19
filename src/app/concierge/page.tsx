"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plane } from "lucide-react";
import { useSearchParams } from "next/navigation";

function ConciergeForm() {
  const searchParams = useSearchParams();
  const [destination, setDestination] = useState(searchParams.get("destination") || "");
  const [checkin, setCheckin] = useState(searchParams.get("checkin") || "");
  const [checkout, setCheckout] = useState(searchParams.get("checkout") || "");
  const [guests, setGuests] = useState(searchParams.get("guests") || "");
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="concierge-page">
      <header className="header">
        <nav className="nav container" aria-label="Main navigation"><Link className="brand" href="/"><span className="brand-mark"><Plane size={16}/></span>Flystead Travel</Link><div className="nav-links"><Link href="/#top">Flights</Link><Link href="/hotels">Hotels</Link><Link className="nav-active" href="/concierge" aria-current="page">Concierge</Link><Link href="/trips">My Trips</Link></div><a className="call-pill" href="tel:+18885852727"><span className="live-dot"/><span><small>Call a Specialist · 24/7</small><strong>888-585-2727</strong></span></a></nav>
      </header>
      <section className="concierge-page-hero">
        <div className="container concierge-page-card">
          {submitted ? (
            <div className="quote-success"><h1>Hotel request received</h1><p>Our concierge team has your preferred destination and dates.</p></div>
          ) : (
            <>
              <p className="eyebrow">Live hotel quote</p>
              <h1>Tell us what would make the stay work.</h1>
              <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
                <label>Destination<input value={destination} onChange={(event) => setDestination(event.target.value)} required /></label>
                <div className="concierge-date-grid"><label>Check-in<input type="date" value={checkin} onChange={(event) => setCheckin(event.target.value)} required /></label><label>Check-out<input type="date" value={checkout} onChange={(event) => setCheckout(event.target.value)} required /></label></div>
                <label>Rooms & Guests<input value={guests} onChange={(event) => setGuests(event.target.value)} /></label>
                <label>Email<input type="email" required placeholder="you@example.com" /></label>
                <button type="submit">Request hotel quote <ArrowRight size={15}/></button>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default function ConciergePage() {
  return (
    <Suspense fallback={<main className="concierge-page"><section className="concierge-page-hero"><div className="container concierge-page-card">Loading concierge request...</div></section></main>}>
      <ConciergeForm />
    </Suspense>
  );
}
