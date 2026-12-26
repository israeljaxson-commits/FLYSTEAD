import Link from "next/link";
import { Plane } from "lucide-react";
import { AFFILIATE_DISCLOSURE, CONTACT_EMAIL, KIT_FORM_ID } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand" href="/"><span className="brand-mark"><Plane size={16} /></span>Flystead Travel</Link>
          <p>Thoughtful travel, made clear.</p>
        </div>
        <div><h4>Plan</h4><Link href="/#top">Flight search</Link>{KIT_FORM_ID && <Link href="/alerts">Free deal alerts</Link>}<Link href="/hotels">Where to stay</Link><Link href="/guides">Travel guides</Link><Link href="/guides/baggage">Baggage checklist</Link></div>
        <div><h4>Help</h4><Link href="/trips">Help with a booking</Link>{CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`}>Contact us</a>}</div>
        <div><h4>Company & Legal</h4><Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/accessibility">Accessibility</Link></div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Flystead Travel. All rights reserved.</span>
        <span className="footer-disclosure">{AFFILIATE_DISCLOSURE}</span>
      </div>
    </footer>
  );
}
