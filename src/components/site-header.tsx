"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Plane } from "lucide-react";

const links = [
  { href: "/#top", label: "Flights", key: "flights" },
  { href: "/hotels", label: "Where to stay", key: "hotels" },
  { href: "/support/baggage", label: "Baggage tips", key: "baggage" },
  { href: "/about", label: "About", key: "about" },
];

export default function SiteHeader({ active }: { active?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const items = links.map(({ href, label, key }) => (
    <Link
      key={key}
      href={href}
      className={active === key ? "nav-active" : undefined}
      aria-current={active === key ? "page" : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {label}
    </Link>
  ));

  return (
    <header className="header">
      <nav className="nav container" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Flystead Travel home">
          <span className="brand-mark"><Plane size={16} /></span>
          Flystead Travel
        </Link>
        <div className="nav-links">{items}</div>
        <div className="nav-actions">
          <Link className="nav-cta" href="/#top">Search flights</Link>
          <button className="menu-button" type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Menu size={20} /></button>
        </div>
      </nav>
      {menuOpen && <div className="mobile-menu">{items}</div>}
    </header>
  );
}
