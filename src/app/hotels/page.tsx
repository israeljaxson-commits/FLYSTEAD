import type { Metadata } from "next";
import { BedDouble, Car, Smartphone } from "lucide-react";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { partnerLink } from "@/lib/partner-links";
import { AFFILIATE_DISCLOSURE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Where to Stay: City and Neighborhood Guides | Flystead Travel",
  alternates: { canonical: "/hotels" },
  description: "Choose the right neighborhood in Tokyo, London, Paris and Madrid, and learn how to avoid hidden hotel fees.",
};

const hotelGuides = [
  {
    city: "Tokyo",
    photo: "photo-1540959733332-eab4deabeeaf",
    focus: ".5",
    links: { hotels: "https://www.klook.com/en-US/destination/c28-tokyo/3-hotel/", country: "Japan", esim: "https://saily.com/esim-japan/", pickup: "https://www.welcomepickups.com/tokyo/" },
    first: "Shinjuku or Shibuya",
    business: "Marunouchi or Shinagawa",
    value: "Asakusa or Ueno",
    notes: "Nightly rates vary by station and season. Haneda Airport is much closer to central Tokyo than Narita, so check which one your flight uses.",
  },
  {
    city: "London",
    photo: "photo-1486299267070-83823f5448dd",
    focus: ".72",
    links: { hotels: "https://www.klook.com/en-US/destination/c106-london/3-hotel/", country: "the UK", esim: "https://saily.com/esim-united-kingdom/", pickup: "https://www.welcomepickups.com/london/" },
    first: "South Bank or Covent Garden",
    business: "The City or Canary Wharf",
    value: "Bloomsbury or King's Cross",
    notes: "Compare the room total including VAT and central London parking or transport fees. Heathrow transfers are often fastest by rail or pre-booked private car.",
  },
  {
    city: "Paris",
    photo: "photo-1502602898657-3e91760cbb34",
    focus: ".62",
    links: { hotels: "https://www.klook.com/en-US/destination/c107-paris/3-hotel/", country: "France", esim: "https://saily.com/esim-france/", pickup: "https://www.welcomepickups.com/paris/" },
    first: "Saint-Germain or the 7th",
    business: "La Défense or Opera",
    value: "Montmartre or the 11th",
    notes: "Confirm room size and lift access; older boutique properties may be compact. Transit from CDG or Orly varies substantially by train arrival time.",
  },
  {
    city: "Madrid",
    photo: "photo-1725112675082-5fc786ea4269",
    focus: ".36",
    links: { hotels: "https://www.klook.com/en-US/destination/c109-madrid/3-hotel/", country: "Spain", esim: "https://saily.com/esim-spain/", pickup: "https://www.welcomepickups.com/madrid/" },
    first: "Sol or Barrio de las Letras",
    business: "Salamanca or Chamartín",
    value: "Lavapiés or La Latina",
    notes: "The airport metro line stops at Nuevos Ministerios, so most central areas need one change. Streets around Sol can be noisy at night, so ask for a quiet room.",
  },
];

export default function HotelsPage() {
  return (
    <main className="hotels-page">
      <SiteHeader active="hotels" />

      <section className="hotel-hero hotel-hero-guide" id="top">
        <div className="hero-photo hotel-hero-photo" />
        <div className="hero-overlay" />
        <div className="container hotel-hero-inner">
          <div className="hero-copy">
            <h1>Pick the right area.<br/><span>Then pick the hotel.</span></h1>
            <p>Short neighborhood guides, plus the fees and rules to check before you book.</p>
          </div>
        </div>
      </section>

      <section className="hotel-guides section">
        <div className="container">
          <div className="section-head">
            <div><p className="eyebrow">Neighborhood guidance</p><h2>Where to stay:<br/>City & neighborhood guides</h2></div>
            <p>Choose an area based on first-visit priorities, work needs, airport access, and how much you want to spend.</p>
          </div>
          <p className="partner-note">Paid partner links. {AFFILIATE_DISCLOSURE}</p>
          <div className="stay-grid">
            {hotelGuides.map((guide) => {
              const label = `stay_${guide.city.toLowerCase()}`;
              return (
                <article className="stay-card" key={guide.city}>
                  <img src={`https://images.unsplash.com/${guide.photo}?auto=format&fit=crop&crop=focalpoint&fp-x=${guide.focus}&fp-y=.5&w=720&h=1280&q=80`} alt="" width={720} height={1280} loading="lazy" />
                  <div className="stay-body">
                    <h3>{guide.city}</h3>
                    <dl>
                      <div><dt>First visit</dt><dd>{guide.first}</dd></div>
                      <div><dt>Business</dt><dd>{guide.business}</dd></div>
                      <div><dt>Value</dt><dd>{guide.value}</dd></div>
                    </dl>
                    <details><summary>Good to know</summary><p>{guide.notes}</p></details>
                    <a className="stay-main" href={partnerLink("klook", guide.links.hotels, label)} target="_blank" rel="sponsored noopener"><BedDouble size={18} aria-hidden="true" />See hotels on Klook</a>
                    <div className="stay-extras">
                      <a href={partnerLink("welcome", guide.links.pickup, label)} target="_blank" rel="sponsored noopener"><Car size={18} aria-hidden="true" /><strong>Airport ride</strong><span>Welcome Pickups</span></a>
                      <a href={partnerLink("saily", guide.links.esim, label)} target="_blank" rel="sponsored noopener"><Smartphone size={18} aria-hidden="true" /><strong>Phone data</strong><span>Saily, {guide.links.country}</span></a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="hotel-fees section">
        <div className="container fees-card">
          <div><p className="eyebrow">Before you book</p><h2>How to avoid hidden hotel fees</h2></div>
          <div className="fees-grid">
            <article><span>01</span><h3>Check mandatory extras</h3><p>Review resort, destination, facility, and housekeeping fees before comparing a nightly headline rate.</p></article>
            <article><span>02</span><h3>Clarify breakfast</h3><p>Confirm whether breakfast is included for every guest or only with certain room rates.</p></article>
            <article><span>03</span><h3>Compare cancellation rules</h3><p>Flexible cancellation is usually clearer for changing plans; prepaid rates can be cheaper but less forgiving.</p></article>
            <article><span>04</span><h3>Plan after red-eyes</h3><p>If arriving early, request luggage storage or a confirmed early check-in instead of assuming a room is immediately available.</p></article>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
