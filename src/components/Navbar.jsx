// ─────────────────────────────────────────────
// COMPONENT: Navbar
// ─────────────────────────────────────────────

import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Shop", href: "#products" },
    { label: "Why Us", href: "#why-us" },
    { label: "Occasions", href: "#occasions" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-md border-none" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className="text-2xl">🧶</span>
          <span
            className="font-display text-xl font-bold"
            style={{ color: "var(--primary-color)" }}
          >
            Knotted
            <span style={{ color: "var(--accent-color)" }}> with Love</span>
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
          <a
            href="#cta"
            className="btn-shimmer text-white font-sans text-sm font-medium px-5 py-2.5 rounded-full shadow-lg"
          >
            Order Custom Gift ✨
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-0.5 rounded"
            style={{ background: "var(--primary-color)" }}
          />
          <span
            className="block w-4 h-0.5 rounded"
            style={{ background: "var(--accent-color)" }}
          />
          <span
            className="block w-6 h-0.5 rounded"
            style={{ background: "var(--primary-color)" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden px-6 pb-4 glass overflow-hidden transition-all duration-300"
        style={{ maxHeight: menuOpen ? 400 : 0, opacity: menuOpen ? 1 : 0 }}
      >
        <div className="flex flex-col gap-4 pt-2">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#cta"
            className="btn-shimmer text-white font-sans text-sm font-medium px-5 py-2.5 rounded-full text-center shadow-lg"
            onClick={() => setMenuOpen(false)}
          >
            Order Custom Gift ✨
          </a>
        </div>
      </div>
    </nav>
  );
}
