"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, ListChecks, Search } from "lucide-react";
import GuideCards from "@/components/guide-cards";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { AFFILIATE_DISCLOSURE } from "@/lib/site";

const regions = {
  Asia: [
    ["Tokyo","https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=82"],
    ["Singapore","https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=82"],
    ["Bangkok","https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=900&q=82"],
  ],
  Europe: [
    ["London","https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=900&q=82"],
    ["Paris","https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=82"],
    ["Rome","https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=900&q=82"],
  ],
  Africa: [
    ["Cape Town","https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=900&q=82"],
    ["Marrakech","https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=900&q=82"],
    ["Cairo","https://images.unsplash.com/photo-1541769740-098e80269166?auto=format&fit=crop&w=900&q=82"],
  ],
  "Latin America": [
    ["Buenos Aires","https://images.unsplash.com/photo-1589909202802-8f4aadce1849?auto=format&fit=crop&w=900&q=82"],
    ["Lima","https://images.unsplash.com/photo-1531968455001-5c5272a41129?auto=format&fit=crop&w=900&q=82"],
    ["Cancún","https://images.unsplash.com/photo-1630252421399-ddde79af47b3?auto=format&fit=crop&w=900&q=82"],
  ],
  "Middle East": [
    ["Dubai","https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=82"],
    ["Doha","https://images.unsplash.com/photo-1734764817310-b2d511c9d4ac?auto=format&fit=crop&w=900&q=82"],
    ["Tel Aviv","https://images.unsplash.com/photo-1500990702037-7620ccb6a60a?auto=format&fit=crop&w=900&q=82"],
  ],
  "India & ISC": [
    ["New Delhi","https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=900&q=82"],
    ["Mumbai","https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=900&q=82"],
    ["Colombo","https://images.unsplash.com/photo-1561212661-fc75694d58f9?auto=format&fit=crop&w=900&q=82"],
  ],
  Oceania: [
    ["Sydney","https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=82"],
    ["Melbourne","https://images.unsplash.com/photo-1545044846-351ba102b6d5?auto=format&fit=crop&w=900&q=82"],
    ["Auckland","https://images.unsplash.com/photo-1595125990323-885cec5217ff?auto=format&fit=crop&w=900&q=82"],
  ],
  "North America": [
    ["Miami","https://images.unsplash.com/photo-1774238357104-dbe2b5ad0209?auto=format&fit=crop&w=900&q=82"],
    ["Vancouver","https://images.unsplash.com/photo-1559511260-66a654ae982a?auto=format&fit=crop&w=900&q=82"],
    ["Honolulu","https://images.unsplash.com/photo-1507876466758-bc54f384809c?auto=format&fit=crop&w=900&q=82"],
  ],
} as const;

type Region = keyof typeof regions;

const steps = [
  { icon: <Search size={20}/>, title: "Search", copy: "Enter your route and dates." },
  { icon: <ListChecks size={20}/>, title: "Compare", copy: "Check the price, baggage and stops." },
  { icon: <ExternalLink size={20}/>, title: "Book", copy: "Complete your booking on the partner's website." },
];

const checks = [
  { title: "Total price", copy: "Compare the final price, including bags and seats, not just the first fare you see." },
  { title: "Baggage", copy: "Check the size and weight allowed on every flight in the trip. Airlines set different limits." },
  { title: "Connections", copy: "See whether all flights are on one booking. On separate tickets, a missed connection may be yours to fix." },
  { title: "Changes and refunds", copy: "Read the fare rules before you pay. The cheapest fares are often the hardest to change." },
];

export default function Home() {
  const [region, setRegion] = useState<Region>("Asia");

  return (
    <main>
      <SiteHeader active="flights" />

      <section className="hero" id="top">
        <div className="hero-photo" />
        <div className="hero-overlay" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Find your next flight.<br/><span>Plan the trip with less stress.</span></h1>
            <p>Search fares from our travel partners and use our simple guides to plan the rest.</p>
          </div>
          <div className="search-card">
            <div id="tpwl-search" className="tpwl-search" aria-label="Flight search" />
          </div>
        </div>
      </section>

      <section className="home-tickets-section">
        <div className="container">
          <div className="flight-tickets-card">
            <div id="tpwl-tickets" className="tpwl-tickets" aria-label="Flight results" />
            <p className="flight-search-note">You book on the partner&apos;s website, not with Flystead. {AFFILIATE_DISCLOSURE}</p>
          </div>
        </div>
      </section>

      <section className="section how" id="how">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">How it works</p><h2>Search, compare, book.</h2></div><p>Flystead helps you find options. The airline or travel site you choose handles your payment and ticket.</p></div>
          <div className="bento">
            {steps.map(({ icon, title, copy }) => <article className="bento-card" key={title}><span className="bento-icon">{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section deals" id="destinations">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">Trip ideas</p><h2>Explore by region.</h2></div><p>Not sure where to go? Pick a place, then search your dates to see current fares.</p></div>
          <div className="region-tabs" role="group" aria-label="Destination region">
            {(Object.keys(regions) as Region[]).map((name) => <button key={name} type="button" aria-pressed={region === name} className={region === name ? "active" : ""} onClick={() => setRegion(name)}>{name}</button>)}
          </div>
          <div className="deal-grid">
            {regions[region].map(([city, image]) => (
              <article className="deal-card" key={city}>
                <img src={image} alt="" loading="lazy" />
                <div className="deal-shade"/>
                <div className="deal-content deal-content-row"><h3>{city}</h3><Link href="/#top" aria-label={`Search flights to ${city}`}>Search flights <ArrowRight size={14}/></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section why">
        <div className="container fees-card">
          <div><p className="eyebrow">Before you book</p><h2>Four things to check</h2></div>
          <div className="fees-grid">
            {checks.map(({ title, copy }, index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section deals" id="guides">
        <div className="container">
          <div className="section-head"><div><p className="eyebrow">Travel guides</p><h2>Plan with fewer surprises.</h2></div><p>Short, practical advice on prices, connections, cancellations and bags.</p></div>
          <GuideCards />
        </div>
      </section>

      <section className="club section">
        <div className="container"><div className="club-card">
          <div><p className="eyebrow">Why Flystead?</p><h2>New, independent and upfront.</h2></div>
          <div><p>We&apos;re a new, independent travel site. We don&apos;t sell tickets or charge you a fee. We help you find options and understand the details before you pay.</p><Link className="why-link" href="/about">How we make money <ArrowRight size={15}/></Link></div>
        </div></div>
      </section>

      <SiteFooter />

      <div className="mobile-bar"><Link href="/guides"><BookOpen size={17}/>Travel guides</Link><Link href="/#top"><Search size={17}/>Search flights</Link></div>
    </main>
  );
}
