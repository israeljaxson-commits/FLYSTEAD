import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { CONTACT_EMAIL } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

export const instant = false;

type Page = { eyebrow: string; title: string; copy: string[]; nav?: string };

const pages: Record<string, Page> = {
  "about": {
    eyebrow: "About",
    title: "A new, independent travel site",
    nav: "about",
    copy: [
      "Flystead helps you search flights and understand the details before you pay. We are not an airline or a travel agency, and we don't sell tickets.",
      "How we make money: when you book through some of our links, the partner may pay us a commission.",
    ],
  },
  "trips": {
    eyebrow: "Help",
    title: "Help with a booking",
    copy: [
      "Flystead doesn't take bookings or payments, so we can't see, change or cancel your trip.",
      "Contact the airline or travel site you booked with. Its name and contact details should be in your confirmation email.",
    ],
  },
  "support/baggage": {
    eyebrow: "Travel tips",
    title: "Baggage: check before you pay",
    nav: "baggage",
    copy: [
      "Baggage rules depend on the airline, the route and the fare you buy. Always confirm them on the airline's own website.",
      "Check the size and weight limits for your cabin bag, and measure it with the wheels and handles included.",
      "If your trip uses more than one airline, check the rules for each flight. The strictest limit is the safest one to pack for.",
      "If you need a checked bag, compare the price of adding it when you book with the price at the airport.",
    ],
  },
  "privacy": {
    eyebrow: "Legal",
    title: "Privacy",
    copy: [
      "Flystead has no accounts, sign-up forms or payment forms.",
      "Our flight search is provided by Travelpayouts. Travelpayouts, and the partner sites you open from it, may use cookies or similar technology to run the search and record referrals. Their own privacy policies apply.",
      "Our hosting and image providers may receive standard technical data, such as your IP address, when a page loads.",
    ],
  },
  "terms": {
    eyebrow: "Legal",
    title: "Terms",
    copy: [
      "Flystead provides travel information and links to other companies. We don't sell tickets or hotel stays.",
      "Prices and availability come from travel partners and can change. Check the final price and conditions on the partner's website before you pay.",
      "Your booking is an agreement between you and the company you book with, under that company's terms.",
    ],
  },
  "accessibility": {
    eyebrow: "Legal",
    title: "Accessibility",
    copy: ["We want Flystead to be usable by every traveler, and we are working to improve it. Some parts of the flight search are provided by a partner."],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((path) => ({ slug: path.split("/") }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const page = pages[slug.join("/")];
  if (!page) return { title: "Page not found | Flystead Travel" };
  return { title: `${page.title} | Flystead Travel`, description: page.copy[0] };
}

export default async function ContentPage({ params }: PageProps) {
  const { slug } = await params;
  const page = pages[slug.join("/")];
  if (!page) notFound();

  return (
    <>
      <SiteHeader active={page.nav} />
      <main className="info-page">
        <section className="container info-card">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          {page.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="info-actions">
            <Link href="/#top">Search flights</Link>
            {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`}>Contact us</a>}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
