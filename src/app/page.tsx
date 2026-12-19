"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, CalendarDays, ChevronDown,
  CircleDollarSign, Headphones, MapPin, Menu,
  Plane, Search, ShieldCheck, Star, Users, X,
} from "lucide-react";

const regions = {
  Asia: [
    ["Tokyo","$505","Japan Airlines","https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=82"],
    ["Singapore","$629","Singapore Airlines","https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=82"],
    ["Bangkok","$575","Thai Airways","https://images.unsplash.com/photo-1504214208698-ea1916a2195a?auto=format&fit=crop&w=900&q=82"],
  ],
  Europe: [
    ["London","$389","British Airways","https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=900&q=82"],
    ["Paris","$412","Air France","https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=82"],
    ["Rome","$447","ITA Airways","https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=900&q=82"],
  ],
  Africa: [
    ["Cape Town","$698","South African Airways","https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=900&q=82"],
    ["Marrakech","$592","Royal Air Maroc","https://images.unsplash.com/photo-1539020140936-7a2c28e7d0a3?auto=format&fit=crop&w=900&q=82"],
    ["Cairo","$611","EgyptAir","https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=900&q=82"],
  ],
  "Latin America": [
    ["Buenos Aires","$548","LATAM","https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=900&q=82"],
    ["Lima","$418","Avianca","https://images.unsplash.com/photo-1531968455001-5c5272a41129?auto=format&fit=crop&w=900&q=82"],
    ["Cancún","$259","American Airlines","https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=82"],
  ],
  "Middle East": [
    ["Dubai","$528","Emirates","https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=82"],
    ["Doha","$549","Qatar Airways","https://images.unsplash.com/photo-1548018560-c7196548e84d?auto=format&fit=crop&w=900&q=82"],
    ["Tel Aviv","$598","El Al","https://images.unsplash.com/photo-1533676802871-eca1ae998cd5?auto=format&fit=crop&w=900&q=82"],
  ],
  "India & ISC": [
    ["New Delhi","$602","Air India","https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=82"],
    ["Mumbai","$618","Air India","https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=82"],
    ["Colombo","$679","SriLankan Airlines","https://images.unsplash.com/photo-1586861258588-8c6d3c1dc3b4?auto=format&fit=crop&w=900&q=82"],
  ],
  Oceania: [
    ["Sydney","$788","Qantas","https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=82"],
    ["Melbourne","$812","Qantas","https://images.unsplash.com/photo-1545044846-351ba102b6d5?auto=format&fit=crop&w=900&q=82"],
    ["Auckland","$749","Air New Zealand","https://images.unsplash.com/photo-1507699622108-4be3abd6959a?auto=format&fit=crop&w=900&q=82"],
  ],
  "North America": [
    ["Miami","$189","American Airlines","https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=82"],
    ["Vancouver","$227","Air Canada","https://images.unsplash.com/photo-1559511260-66a654ae982a?auto=format&fit=crop&w=900&q=82"],
    ["Honolulu","$368","Hawaiian Airlines","https://images.unsplash.com/photo-1507876466758-bc0fbb7e7ae5?auto=format&fit=crop&w=900&q=82"],
  ],
} as const;

type Region = keyof typeof regions;

export default function Home() {
  const [offerVisible, setOfferVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tripType, setTripType] = useState("Round-Trip");
  const [region, setRegion] = useState<Region>("Asia");
  const [localeOpen, setLocaleOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [currency, setCurrency] = useState("USD");
  const [origin, setOrigin] = useState("New York");
  const [destination, setDestination] = useState("");
  const [depart, setDepart] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [multiDestination, setMultiDestination] = useState("");
  const [cabin, setCabin] = useState("Economy · 1");
  const [formError, setFormError] = useState("");
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteName, setQuoteName] = useState("");
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quotePrice, setQuotePrice] = useState("");
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [clubEmail, setClubEmail] = useState("");
  const [clubMessage, setClubMessage] = useState("");
  const [legalModal, setLegalModal] = useState<{ title: string; copy: string } | null>(null);

  const openQuote = (prefillDestination = "", prefillPrice = "") => {
    setDestination(prefillDestination || destination);
    setQuotePrice(prefillPrice);
    setFormError("");
    setQuoteName("");
    setQuoteEmail("");
    setQuoteSubmitted(false);
    setQuoteOpen(true);
  };

  const validateAndQuote = () => {
    const locationLabel = tripType === "Hotels" ? "hotel destination" : "destination";
    if (!origin.trim()) {
      setFormError("Please enter your origin or hotel location.");
      return;
    }
    if (tripType !== "Hotels" && !destination.trim()) {
      setFormError(`Please enter a ${locationLabel}.`);
      return;
    }
    if (!depart) {
      setFormError(tripType === "Hotels" ? "Please select your check-in date." : "Please select your departure date.");
      return;
    }
    if (tripType === "Round-Trip" && !returnDate) {
      setFormError("Please select your return date.");
      return;
    }
    if (tripType === "Hotels" && !returnDate) {
      setFormError("Please select your check-out date.");
      return;
    }
    if (tripType === "Multi-City" && !multiDestination.trim()) {
      setFormError("Please enter your next destination.");
      return;
    }
    openQuote(destination);
  };

  const submitQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!quoteName.trim() || !quoteEmail.trim()) return;
    setQuoteSubmitted(true);
  };

  return (
    <main>
      {offerVisible && (
        <div className="offer-strip">
          <span><strong>New travelers save $30</strong> on their first flight quote</span>
          <Link href="/club">Claim offer</Link>
          <button aria-label="Dismiss offer" onClick={() => setOfferVisible(false)}><X size={16}/></button>
        </div>
      )}

      <header className="header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Flystead Travel home">
            <span className="brand-mark"><Plane size={16} /></span>
            Flystead Travel
          </a>
          <div className="nav-links">
            <Link href="/flights">Flights</Link><Link href="/hotels">Hotels</Link><Link href="/concierge">Concierge</Link><Link href="/trips">My Trips</Link>
          </div>
          <div className="nav-actions">
            <div className="locale-wrap">
              <button className="locale" type="button" aria-expanded={localeOpen} onClick={() => setLocaleOpen(!localeOpen)}>{language} <span>·</span> {currency} <ChevronDown size={14}/></button>
              {localeOpen && (
                <div className="locale-menu">
                  <label><span>Language</span><select value={language} onChange={(event) => setLanguage(event.target.value)}><option>EN</option><option>ES</option><option>FR</option></select></label>
                  <label><span>Currency</span><select value={currency} onChange={(event) => setCurrency(event.target.value)}><option>USD</option><option>EUR</option><option>GBP</option><option>CAD</option></select></label>
                  <button type="button" onClick={() => setLocaleOpen(false)}>Apply</button>
                </div>
              )}
            </div>
            <a className="call-pill" href="tel:+18885852727"><span className="live-dot"/><span><small>Call a Specialist · 24/7</small><strong>888-585-2727</strong></span></a>
            <button className="menu-button" type="button" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={20}/></button>
          </div>
        </nav>
        {menuOpen && <div className="mobile-menu"><Link href="/flights">Flights</Link><Link href="/hotels">Hotels</Link><Link href="/concierge">Concierge</Link><Link href="/trips">My Trips</Link></div>}
      </header>

      <section className="hero" id="top">
        <div className="hero-photo" />
        <div className="hero-overlay" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Unpublished international fares.<br/><span>Booked by humans.</span></h1>
            <p>Premium routes, flexible terms, and dedicated support from search to takeoff.</p>
            <div className="trust-line"><span>Save up to 50%</span><i/><span>Avg. $287+ off</span><i/><span><Star size={13} fill="currentColor"/> 4.7/5 from 634K+ reviews</span></div>
          </div>

          <div className="search-card">
            <div className="search-tabs" role="tablist" aria-label="Trip type">
              {["Round-Trip","One-Way","Multi-City","Hotels"].map((type) => (
                <button key={type} type="button" role="tab" aria-selected={tripType === type} className={tripType === type ? "active" : ""} onClick={() => { setTripType(type); setFormError(""); setDestination(""); if (type === "Hotels") setOrigin("New York"); }}>{type}</button>
              ))}
            </div>
            <div className="search-grid">
              <label className="search-field"><small>{tripType === "Hotels" ? "Location" : "From"}</small><div><MapPin size={17}/><input value={origin} onChange={(event) => setOrigin(event.target.value)} placeholder={tripType === "Hotels" ? "City or area" : "City or airport"} aria-label={tripType === "Hotels" ? "Hotel location" : "Origin"}/></div></label>
              <label className="search-field"><small>{tripType === "Hotels" ? "Property or area" : tripType === "Multi-City" ? "First destination" : "Where to?"}</small><div><MapPin size={17}/><input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder={tripType === "Hotels" ? "Hotel, neighborhood or city" : "City or airport"} aria-label="Destination"/></div></label>
              {tripType === "Multi-City" && <label className="search-field"><small>Next destination</small><div><MapPin size={17}/><input value={multiDestination} onChange={(event) => setMultiDestination(event.target.value)} placeholder="City or airport" aria-label="Next destination"/></div></label>}
              <label className="search-field"><small>{tripType === "Hotels" ? "Check in" : "Depart"}</small><div><CalendarDays size={17}/><input type="date" value={depart} onChange={(event) => setDepart(event.target.value)} aria-label="Departure date"/></div></label>
              {tripType !== "One-Way" && tripType !== "Hotels" ? <label className="search-field"><small>{tripType === "Multi-City" ? "Next leg" : "Return"}</small><div><CalendarDays size={17}/><input type="date" value={returnDate} onChange={(event) => setReturnDate(event.target.value)} aria-label="Return or next-leg date"/></div></label> : tripType === "Hotels" ? <label className="search-field"><small>Check out</small><div><CalendarDays size={17}/><input type="date" value={returnDate} onChange={(event) => setReturnDate(event.target.value)} aria-label="Check-out date"/></div></label> : null}
              <label className="search-field"><small>{tripType === "Hotels" ? "Guests & rooms" : "Cabin & travelers"}</small><div><Users size={17}/><select value={cabin} onChange={(event) => setCabin(event.target.value)} aria-label={tripType === "Hotels" ? "Guest and room count" : "Cabin and traveler count"}>{tripType === "Hotels" ? <><option>2 guests · 1 room</option><option>1 guest · 1 room</option><option>4 guests · 2 rooms</option></> : <><option>Economy · 1</option><option>Premium · 1</option><option>Business · 1</option></>}</select></div></label>
              <div className="search-actions">              <button type="button" className="search-primary" onClick={validateAndQuote}><Search size={17}/>Search fares</button><button type="button" className="search-secondary" onClick={validateAndQuote}><Headphones size={16}/>Get a live quote</button></div>
            </div>
            {formError && <p className="form-error" role="alert">{formError}</p>}
          </div>
        </div>
      </section>

      <section className="section how" id="how">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">The hybrid advantage</p><h2>Search with confidence.<br/>Book with a person.</h2></div><p>A boutique experience combining smart fare discovery with real airline expertise.</p></div>
          <div className="bento">
            {[
              { icon: <ArrowRight size={20}/>, title: "Share Your Route", copy: "Search online or call a live specialist. Tell us what matters and what can flex." },
              { icon: <CircleDollarSign size={20}/>, title: "Unlock Unpublished Fares", copy: "Receive 30+ custom quotes from private airline contracts and specialist-only inventory." },
              { icon: <ShieldCheck size={20}/>, title: "Book Flexibly & Securely", copy: "Pay through encrypted checkout with optional Book Now, Pay Later." },
            ].map(({ icon, title, copy }) => <article className="bento-card" key={title}><span className="bento-icon">{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section deals" id="deals">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">Curated departures</p><h2>Explore fares by region.</h2></div><p>Representative starting fares. Final availability and terms vary by date.</p></div>
          <div className="region-tabs" role="tablist" aria-label="Destination region">
            {(Object.keys(regions) as Region[]).map((name) => <button key={name} type="button" role="tab" aria-selected={region === name} className={region === name ? "active" : ""} onClick={() => setRegion(name)}>{name}</button>)}
          </div>
          <div className="deal-grid">
            {regions[region].map(([city,price,partner,image]) => (
              <article className="deal-card" key={city}>
                <img src={image} alt={`${city} destination`} />
                <div className="deal-shade"/>
                <div className="deal-content"><div className="deal-top"><h3>{city}</h3><span>Round trip from {price}</span></div><div className="deal-bottom"><small>{partner} · Flystead Travel partner</small><button type="button" onClick={() => openQuote(city, price)}>Request Fare <ArrowRight size={14}/></button></div></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section human">
        <div className="container human-grid">
          <div className="advisor-photo"><img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=85" alt="Travel advisor in a bright office"/><div><BadgeCheck size={17}/><span><strong>Flystead Travel specialist</strong><small>Available now · Concierge team</small></span></div></div>
          <div className="human-copy"><p className="eyebrow">Human expertise, 24/7</p><h2>Why talk to a real travel agent?</h2><p>Complex itineraries, missed connections, and changing plans deserve more than a search box. Specialists find options and explain the tradeoffs.</p><div className="kpis">{[["2,400+","Live agents"],["10M+","Travelers assisted"],["20+","Years of experience"],["97%","Would recommend"]].map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></div>
        </div>
      </section>

      <section className="section reviews">
        <div className="container"><div className="section-head"><div><p className="eyebrow">Traveler notes</p><h2>Support remembered after the trip.</h2></div></div><div className="review-grid">
          {[
            ["My specialist found a better routing and saved our family hours of travel.","LAX → DEL","Air India"],
            ["The quote was transparent, seats were confirmed, and the agent stayed available through a change.","JFK → LHR","British Airways"],
            ["Thoughtful options for a complicated multi-city trip, with one clear way to compare them.","SFO → NRT","ANA"],
          ].map(([copy,route,airline]) => <article className="review-card" key={route}><div className="stars">★★★★★</div><p>“{copy}”</p><div className="reviewer"><div><strong>Verified traveler</strong><small>Flystead Travel traveler</small></div><span>{route}<small>{airline}</small></span></div></article>)}
        </div><div className="accreditations"><span>BBB</span><span>ARC</span><span>IATAN</span><span>ASTA</span><span>CST</span></div></div>
      </section>

      <section className="club section" id="club"><div className="container"><div className="club-card"><div><p className="eyebrow">Private fare drops</p><h2>Private Fare Drops,<br/>Sent First</h2><p>Join 2.5M+ travelers receiving carefully selected fares and route ideas.</p></div><form noValidate onSubmit={(event) => { event.preventDefault(); const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clubEmail.trim()); setClubMessage(valid ? "You're in. Flystead Travel will send your first fare drop soon." : "Please enter a valid email address."); }}><div><input type="email" value={clubEmail} onChange={(event) => { setClubEmail(event.target.value); setClubMessage(""); }} placeholder="Email address" aria-label="Email address"/><button type="submit">Join the club <ArrowRight size={15}/></button></div><small>Consent is optional. Unsubscribe anytime.</small>{clubMessage && <p className={clubMessage.startsWith("You're") ? "club-success" : "club-error"} role="status">{clubMessage}</p>}</form></div></div></section>

      <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><Link className="brand" href="/"><span className="brand-mark"><Plane size={16}/></span>Flystead Travel</Link><p>Thoughtful travel, made clear.</p></div><div><h4>Top Destinations</h4><Link href="/destinations/tokyo">Tokyo</Link><Link href="/destinations/london">London</Link><Link href="/destinations/paris">Paris</Link><Link href="/destinations/mumbai">Mumbai</Link></div><div><h4>Airlines & Routes</h4><Link href="/airlines/international-flights">International flights</Link><Link href="/airlines/business-class">Business class</Link><Link href="/airlines/multi-city">Multi-city</Link><Link href="/deals/popular-routes">Popular routes</Link></div><div><h4>Support & Tools</h4><Link href="/support/flight-search">Flight search</Link><Link href="/trips">Manage trip</Link><Link href="/support/baggage">Baggage help</Link><a href="mailto:concierge@flysteadtravel.com">Contact us</a></div><div><h4>Company & Legal</h4><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/accessibility">Accessibility</Link></div></div><div className="container footer-bottom"><span>© 2026 Flystead Travel. All rights reserved.</span><div><button type="button" onClick={() => setLegalModal({ title: "Cookie Settings", copy: "Choose which optional cookies Flystead Travel may use. Essential cookies remain enabled to keep the site secure and functional." })}>Cookie Settings</button><button type="button" onClick={() => setLegalModal({ title: "Do Not Sell or Share", copy: "Your privacy choices are saved locally. Flystead Travel does not sell personal information without consent." })}>Do Not Sell or Share</button></div></div></footer>

      {quoteOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuoteOpen(false); }}>
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="quote-title">
            <button className="modal-close" type="button" aria-label="Close quote request" onClick={() => setQuoteOpen(false)}><X size={18}/></button>
            {quoteSubmitted ? (
              <div className="quote-success"><BadgeCheck size={34}/><h2 id="quote-title">Quote request received</h2><p>Our Flystead Travel concierge will follow up for <strong>{origin || "your location"} → {destination || "your destination"}</strong>{depart ? `, departing ${depart}` : ""}{returnDate ? ` and returning ${returnDate}` : ""}.</p><button type="button" onClick={() => setQuoteOpen(false)}>Done</button></div>
            ) : (
              <>
                <p className="eyebrow">Live concierge request</p>
                <h2 id="quote-title">Get your Flystead Travel quote</h2>
                <div className="quote-summary"><span>{tripType}</span><strong>{origin || "Origin"} → {destination || "Destination"}</strong><small>{quotePrice ? `Starting at ${quotePrice} · ` : ""}{depart || "Choose departure"}{returnDate ? ` — ${returnDate}` : ""}</small></div>
                <form onSubmit={submitQuote}>
                  <label><span>Name</span><input value={quoteName} onChange={(event) => setQuoteName(event.target.value)} required placeholder="Your name"/></label>
                  <label><span>Email</span><input type="email" value={quoteEmail} onChange={(event) => setQuoteEmail(event.target.value)} required placeholder="you@example.com"/></label>
                  <button type="submit">Request live quote <ArrowRight size={15}/></button>
                </form>
              </>
            )}
          </section>
        </div>
      )}

      {legalModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLegalModal(null); }}>
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="legal-title">
            <button className="modal-close" type="button" aria-label="Close" onClick={() => setLegalModal(null)}><X size={18}/></button>
            <p className="eyebrow">Flystead Travel preference</p>
            <h2 id="legal-title">{legalModal.title}</h2>
            <p>{legalModal.copy}</p>
            <button type="button" className="modal-save" onClick={() => setLegalModal(null)}>Save preference</button>
          </section>
        </div>
      )}

      <div className="mobile-bar"><Link href="/concierge"><Headphones size={17}/>Call Agent</Link><Link href="/flights"><Search size={17}/>Quick Search</Link></div>
    </main>
  );
}
