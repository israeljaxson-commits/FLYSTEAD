import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { partnerLink } from "@/lib/partner-links";
import { AFFILIATE_DISCLOSURE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Where to Stay: City and Neighborhood Guides | Flystead Travel",
  alternates: { canonical: "/hotels" },
  description: "Choose the right neighborhood in Tokyo, London, Paris and Dubai, and learn how to avoid hidden hotel fees.",
};

const hotelGuides = [
  {
    city: "Tokyo",
    links: { hotels: "https://www.klook.com/en-US/destination/c28-tokyo/3-hotel/", country: "Japan", esim: "https://saily.com/esim-japan/", pickup: "https://www.welcomepickups.com/tokyo/" },
    first: "Shinjuku or Shibuya",
    business: "Marunouchi or Shinagawa",
    value: "Asakusa or Ueno",
    notes: "Nightly rates vary by station and season. Haneda Airport is much closer to central Tokyo than Narita, so check which one your flight uses.",
  },
  {
    city: "London",
    links: { hotels: "https://www.klook.com/en-US/destination/c106-london/3-hotel/", country: "the UK", esim: "https://saily.com/esim-united-kingdom/", pickup: "https://www.welcomepickups.com/london/" },
    first: "South Bank or Covent Garden",
    business: "The City or Canary Wharf",
    value: "Bloomsbury or King's Cross",
    notes: "Compare the room total including VAT and central London parking or transport fees. Heathrow transfers are often fastest by rail or pre-booked private car.",
  },
  {
    city: "Paris",
    links: { hotels: "https://www.klook.com/en-US/destination/c107-paris/3-hotel/", country: "France", esim: "https://saily.com/esim-france/", pickup: "https://www.welcomepickups.com/paris/" },
    first: "Saint-Germain or the 7th",
    business: "La Défense or Opera",
    value: "Montmartre or the 11th",
    notes: "Confirm room size and lift access; older boutique properties may be compact. Transit from CDG or Orly varies substantially by train arrival time.",
  },
  {
    city: "Dubai",
    links: { hotels: "https://www.klook.com/en-US/destination/c78-dubai/3-hotel/", country: "the UAE", esim: "https://saily.com/esim-united-arab-emirates/", pickup: "https://www.welcomepickups.com/dubai/" },
    first: "Downtown or Dubai Mall",
    business: "DIFC or Dubai Marina",
    value: "Al Barsha or Deira",
    notes: "Tourism fees and resort-style amenities can materially change the total. Metro access may reduce transfer costs, while resort beach areas usually need a taxi.",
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
          <p className="partner-note"><strong>Partner links:</strong> {AFFILIATE_DISCLOSURE} Each link opens in a new tab.</p>
          <div className="hotel-guide-grid">
            {hotelGuides.map((guide) => (
              <article className="hotel-guide-card" key={guide.city}>
                <div className="hotel-guide-top"><p className="eyebrow">{guide.city}</p></div>
                <div className="guide-row"><span>First-time visitor</span><strong>{guide.first}</strong></div>
                <div className="guide-row"><span>Business trip</span><strong>{guide.business}</strong></div>
                <div className="guide-row"><span>Value option</span><strong>{guide.value}</strong></div>
                <p>{guide.notes}</p>
                <div className="partner-links">
                  <a className="partner-main" href={partnerLink("klook", guide.links.hotels, `stay_${guide.city.toLowerCase()}`)} target="_blank" rel="sponsored noopener">See {guide.city} hotels on Klook</a>
                  <a href={partnerLink("welcome", guide.links.pickup, `stay_${guide.city.toLowerCase()}`)} target="_blank" rel="sponsored noopener">Airport pickup with Welcome Pickups</a>
                  <a href={partnerLink("saily", guide.links.esim, `stay_${guide.city.toLowerCase()}`)} target="_blank" rel="sponsored noopener">Phone data for {guide.links.country} with Saily</a>
                  {guide.city === "Dubai" && <small>Buy the Saily plan before you land. It can&apos;t be bought inside the UAE.</small>}
                </div>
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
