"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        <Link href="/" className="nav-logo">Stealth</Link>
        <ul className="nav-links">
          <li><Link href="/problem">Problem</Link></li>
          <li><Link href="/thesis">Thesis</Link></li>
        </ul>
      </div>
    </nav>
  );
}
