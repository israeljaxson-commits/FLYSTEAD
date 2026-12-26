import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { CONTACT_EMAIL, KIT_FORM_ID } from "@/lib/site";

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
  "privacy": {
    eyebrow: "Legal",
    title: "Privacy",
    copy: [
      KIT_FORM_ID
        ? "Flystead has no accounts or payment forms. If you join our deal alerts, we collect your email address and use it to send you flight deals and travel tips. Our email provider, Kit, stores it for us and may record opens and clicks. You can unsubscribe from any email."
        : "Flystead has no accounts, sign-up forms or payment forms.",
      "Our flight search is provided by Travelpayouts. Travelpayouts, and the partner sites you open from our links, may use cookies or similar technology to run the search and record that you came from us. Their own privacy policies apply.",
      "We use Vercel Web Analytics to count visits and see which pages are popular. It works without third-party cookies. It records details such as the page, the site you came from, your approximate location, and your device and browser type.",
      "Our hosting provider (Vercel) and image provider (Unsplash) may receive standard technical data, such as your IP address and browser type, when a page loads.",
      "We don't sell personal information. You can block or delete cookies in your browser settings, but some parts of the flight search may stop working.",
      "Last updated December 26, 2026.",
    ],
  },
  "terms": {
    eyebrow: "Legal",
    title: "Terms",
    copy: [
      "Flystead provides travel information and links to other companies. We don't sell tickets or hotel stays.",
      "Prices and availability come from travel partners and can change. Check the final price and conditions on the partner's website before you pay.",
      "Your booking is an agreement between you and the company you book with, under that company's terms. Contact them about payments, changes, cancellations and refunds.",
      "Our guides give general information and may not cover your situation. Check visa, health, baggage and refund rules with the official source before you travel.",
      "Last updated December 26, 2026.",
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
  return { title: `${page.title} | Flystead Travel`, description: page.copy[0], alternates: { canonical: `/${slug.join("/")}` } };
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
