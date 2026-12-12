"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { serviceItems } from "../services/data";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="300 Spartans home" onClick={() => setMenuOpen(false)}>
        <Image src="/images/logo.jpg" alt="300 Spartans" width={74} height={74} priority />
      </Link>
      <button className="mobile-menu" type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
        <Menu size={24} />
      </button>
      <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
        <button className="close-menu" type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <X size={22} />
        </button>
        <Link href="/about-us" onClick={() => setMenuOpen(false)}>About us</Link>
        <div className="nav-item">
          <button type="button" onClick={() => setOpenDropdown((open) => !open)}>
            Our services <ChevronDown size={14} />
          </button>
          <div className={`dropdown ${openDropdown ? "is-open" : ""}`}>
            {serviceItems.map((service) => (
              <Link href={service.href} key={service.slug} onClick={() => setMenuOpen(false)}>
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <Link href="/deployments" onClick={() => setMenuOpen(false)}>Deployments</Link>
        <Link href="/corporate" onClick={() => setMenuOpen(false)}>Corporate contracts</Link>
        <Link href="/international" onClick={() => setMenuOpen(false)}>International clients</Link>
        <Link href="/resources" onClick={() => setMenuOpen(false)}>Insights</Link>
        <Link href="/#request" className="request-pill" onClick={() => setMenuOpen(false)}>
          Request a quotation
        </Link>
      </nav>
    </header>
  );
}
