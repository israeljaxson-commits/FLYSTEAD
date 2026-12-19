import Link from "next/link";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

export const instant = false;

export function generateStaticParams() {
  return [
    ["flights"], ["hotels"], ["concierge"], ["trips"], ["club"], ["about"], ["privacy"], ["terms"], ["accessibility"],
    ["destinations", "tokyo"], ["destinations", "london"], ["destinations", "paris"], ["destinations", "mumbai"],
    ["airlines", "international-flights"], ["airlines", "business-class"], ["airlines", "multi-city"],
    ["deals", "popular-routes"], ["support", "flight-search"], ["support", "baggage"],
  ].map((slug) => ({ slug }));
}

const pages: Record<string, { eyebrow: string; title: string; copy: string }> = {
  "flights": { eyebrow: "Flight search", title: "International flights", copy: "Search flexible routes, premium cabins, and specialist-only fare options with Flystead Travel." },
  "hotels": { eyebrow: "Hotel stays", title: "Hotels made simple", copy: "Compare thoughtful hotel stays and ask a Flystead Travel specialist for a tailored recommendation." },
  "concierge": { eyebrow: "Human expertise", title: "Talk to a travel concierge", copy: "Share a route or complex itinerary with our team for clear options and 24/7 support." },
  "trips": { eyebrow: "Your travel", title: "Manage your trips", copy: "Find upcoming reservations, review itinerary changes, or contact the Flystead Travel concierge." },
  "club": { eyebrow: "Private fare drops", title: "Claim your $30 offer", copy: "Join Private Fare Drops and receive personalized fare ideas from Flystead Travel." },
  "about": { eyebrow: "Flystead Travel", title: "Travel decisions, made clear", copy: "Flystead Travel combines transparent fare discovery with real human travel expertise." },
  "privacy": { eyebrow: "Legal", title: "Privacy", copy: "Review how Flystead Travel handles personal information and your privacy choices." },
  "terms": { eyebrow: "Legal", title: "Terms", copy: "Review the booking, quote, and travel service terms used by Flystead Travel." },
  "accessibility": { eyebrow: "Legal", title: "Accessibility", copy: "Flystead Travel is committed to a usable experience for travelers of every ability." },
};

function titleForSlug(slug: string[]) {
  const path = slug.join("/");
  const known = pages[path];
  if (known) return known;

  const label = slug[slug.length - 1]
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const section = slug[0] === "destinations" ? "Destination guide" : slug[0] === "airlines" || slug[0] === "deals" ? "Routes and airlines" : "Flystead Travel support";
  return { eyebrow: section, title: label, copy: `Explore ${label.toLowerCase()} options and request a personalized quote from a Flystead Travel specialist.` };
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const page = titleForSlug(slug);
  return {
    title: `${page.title} | Flystead Travel`,
    description: page.copy,
  };
}

export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;
  const page = titleForSlug(slug);

  return (
    <main className="info-page">
      <section className="container info-card">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p>{page.copy}</p>
        <div className="info-actions">
          <Link href="/#top">Search travel</Link>
          <a href="mailto:concierge@flysteadtravel.com">Contact concierge</a>
        </div>
      </section>
    </main>
  );
}
