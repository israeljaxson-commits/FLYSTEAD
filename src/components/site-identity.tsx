import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

/** Tells search engines the site's name and which social profiles belong to it. Homepage only. */
const identity = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Flystead Travel",
      alternateName: "Flystead",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/apple-icon.png`,
      description: "An independent flight search and travel guide website. Bookings are made on partner websites.",
      ...(CONTACT_EMAIL ? { email: CONTACT_EMAIL } : {}),
      sameAs: ["https://www.facebook.com/flysteadtravel", "https://www.instagram.com/flystead_travel/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Flystead Travel",
      alternateName: ["Flystead", "flysteadtravel.com"],
      url: `${SITE_URL}/`,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function SiteIdentity() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(identity).replace(/</g, "\\u003c") }} />;
}
