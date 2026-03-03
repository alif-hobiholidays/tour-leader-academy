"use client";
import "./Navbar.css";
import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/home" },
  { label: "About", href: "/about" },
  { label: "Alumni", href: "/alumni" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      

      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          {/* Logo */}
          <Link href="/home" className="navbar-logo" onClick={closeMenu}>
            <img src="https://kelilingeropa.id/wp-content/uploads/2025/10/TLA.png" alt="Tour Leader Academy" />
          </Link>

          {/* Desktop Nav Links */}
          <ul className="navbar-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link href="#daftar" className="navbar-cta">
            Daftar Sekarang
          </Link>

          {/* Hamburger Button */}
          <button
            className={`hamburger ${isOpen ? "open" : ""}`}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
          <div className="mobile-menu-inner">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </Link>
            ))}
            <Link href="#regis-form" className="mobile-cta" onClick={closeMenu}>
              Daftar Sekarang 🚀
            </Link>
          </div>
        </div>
      </header>

      {/* Spacer biar konten tidak ketutupan navbar */}
      <div className="navbar-spacer" />
    </>
  );
}