"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navBase = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-cream/95 backdrop-blur-sm shadow-sm"
          : isHome
          ? "bg-transparent"
          : "bg-cream/95 backdrop-blur-sm"
      }`}
    >
      <nav className="section-padding flex items-center justify-between h-18 md:h-22">
        {/* Logo */}
        <Link
          href="/"
          className={`font-serif text-xl tracking-wider transition-colors duration-300 ${
            navBase ? "text-white" : "text-charcoal"
          }`}
        >
          ASAID
          <span className={`text-xs ml-1 font-sans font-light tracking-widest ${navBase ? "text-white/70" : "text-warmgray"}`}>
            ARCHITECTS
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`text-xs tracking-widest uppercase transition-colors duration-300 relative group ${
                    navBase
                      ? "text-white/80 hover:text-white"
                      : active
                      ? "text-charcoal"
                      : "text-warmgray hover:text-charcoal"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                      active ? "w-full bg-clay" : "w-0 bg-clay group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className={`md:hidden flex flex-col gap-1.5 p-2 ${navBase ? "text-white" : "text-charcoal"}`}
        >
          <span
            className={`block h-px w-6 bg-current transition-transform duration-300 origin-center ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-current transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-current transition-transform duration-300 origin-center ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 bg-cream/98 ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="section-padding pb-8 flex flex-col gap-6">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`text-sm tracking-widest uppercase ${
                    active ? "text-charcoal" : "text-warmgray"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
