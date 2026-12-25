import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="info-page">
        <section className="container info-card">
          <p className="eyebrow">Page not found</p>
          <h1>This page has moved or never existed</h1>
          <p>Try a flight search, or browse our travel guides.</p>
          <div className="info-actions"><Link href="/#top">Search flights</Link><Link href="/guides">Travel guides</Link></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
