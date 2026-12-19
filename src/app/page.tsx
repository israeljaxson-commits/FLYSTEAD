"use client";

import { useState } from "react";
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

  return (
    <main>
      {offerVisible && (
        <div className="offer-strip">
          <span><strong>New travelers save $30</strong> on their first flight quote</span>
          <a href="#club">Claim offer</a>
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
            <a href="#deals">Flights</a><a href="#deals">Hotels</a><a href="#how">Concierge</a><a href="#club">My Trips</a>
          </div>
          <div className="nav-actions">
            <button className="locale" type="button">EN <span>·</span> USD <ChevronDown size={14}/></button>
            <a className="call-pill" href="tel:+18885852727"><span className="live-dot"/><span><small>Call a Specialist · 24/7</small><strong>888-585-2727</strong></span></a>
            <button className="menu-button" type="button" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={20}/></button>
          </div>
        </nav>
        {menuOpen && <div className="mobile-menu"><a href="#deals">Flights</a><a href="#deals">Hotels</a><a href="#how">Concierge</a><a href="#club">My Trips</a></div>}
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
                <button key={type} type="button" role="tab" aria-selected={tripType === type} className={tripType === type ? "active" : ""} onClick={() => setTripType(type)}>{type}</button>
              ))}
            </div>
            <div className="search-grid">
              <label className="search-field"><small>From</small><div><MapPin size={17}/><input defaultValue="New York" aria-label="Origin"/></div></label>
              <label className="search-field"><small>Where to?</small><div><MapPin size={17}/><input placeholder="City or airport" aria-label="Destination"/></div></label>
              <label className="search-field"><small>Depart</small><div><CalendarDays size={17}/><input type="date" aria-label="Departure date"/></div></label>
              <label className="search-field"><small>Return</small><div><CalendarDays size={17}/><input type="date" aria-label="Return date"/></div></label>
              <label className="search-field"><small>Cabin & travelers</small><div><Users size={17}/><select aria-label="Cabin and traveler count"><option>Economy · 1</option><option>Premium · 1</option><option>Business · 1</option></select></div></label>
              <div className="search-actions"><button className="search-primary"><Search size={17}/>Search fares</button><a className="search-secondary" href="tel:+18885852727"><Headphones size={16}/>Get a live quote</a></div>
            </div>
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
                <div className="deal-content"><div className="deal-top"><h3>{city}</h3><span>Round trip from {price}</span></div><div className="deal-bottom"><small>{partner} · Flystead Travel partner</small><button type="button">Request Fare <ArrowRight size={14}/></button></div></div>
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

      <section className="club section" id="club"><div className="container"><div className="club-card"><div><p className="eyebrow">Private fare drops</p><h2>Private Fare Drops,<br/>Sent First</h2><p>Join 2.5M+ travelers receiving carefully selected fares and route ideas.</p></div><form onSubmit={(event) => event.preventDefault()}><div><input type="email" placeholder="Email or mobile" aria-label="Email or mobile"/><button>Join the club <ArrowRight size={15}/></button></div><small>Consent is optional. Unsubscribe anytime.</small></form></div></div></section>

      <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark"><Plane size={16}/></span>Flystead Travel</a><p>Thoughtful travel, made clear.</p></div><div><h4>Top Destinations</h4><a>Tokyo</a><a>London</a><a>Paris</a><a>Mumbai</a></div><div><h4>Airlines & Routes</h4><a>International flights</a><a>Business class</a><a>Multi-city</a><a>Popular routes</a></div><div><h4>Support & Tools</h4><a>Flight search</a><a>Manage trip</a><a>Baggage help</a><a href="mailto:concierge@flysteadtravel.com">Contact us</a></div><div><h4>Company & Legal</h4><a>About</a><a>Privacy</a><a>Terms</a><a>Accessibility</a></div></div><div className="container footer-bottom"><span>© 2026 Flystead Travel. All rights reserved.</span><div><button>Cookie Settings</button><button>Do Not Sell or Share</button></div></div></footer>

      <div className="mobile-bar"><a href="tel:+18885852727"><Headphones size={17}/>Call Agent</a><a href="#top"><Search size={17}/>Quick Search</a></div>
    </main>
  );
}
