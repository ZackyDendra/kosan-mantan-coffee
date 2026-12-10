"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Coffee } from "lucide-react";

const LOGO_SRC = encodeURI("/images/Kosan logo.jpeg");

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 40);

      // Selalu munculkan navbar kalau di dekat bagian paling atas
      if (currentScrollY <= 80) {
        setHidden(false);
      } else if (currentScrollY > lastScrollY + 6) {
        // Scroll ke bawah -> sembunyikan navbar
        setHidden(true);
        setMobileMenuOpen(false);
      } else if (currentScrollY < lastScrollY - 6) {
        // Scroll ke atas -> munculkan kembali navbar
        setHidden(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Tentang Kami", href: "/tentang-kami" },
    { name: "Our Menu", href: "/our-menu" },
    { name: "Location", href: "/location" },
    { name: "Social Media", href: "/social-media" },
    { name: "Kontak", href: "/kontak" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transform transition-all duration-300 ease-in-out ${
        hidden ? "-translate-y-full pointer-events-none" : "translate-y-0"
      } ${
        scrolled
          ? "bg-espresso-950/95 backdrop-blur-md border-b border-gold-500/20 py-3 shadow-2xl"
          : "bg-gradient-to-b from-espresso-950/90 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3.5 group">
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-gold-500/70 bg-white p-0.5 shadow-lg transition-transform duration-300 group-hover:scale-105">
            <img
              src={LOGO_SRC}
              alt="Logo Kosan Mantan Coffee & Roastery"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div>
            <span className="block font-classic-emblem text-base md:text-lg font-bold text-latte-100 leading-tight">
              KOSAN MANTAN
            </span>
            <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.28em] text-gold-400 font-medium mt-0.5">
              <span className="inline-block w-2.5 h-[1px] bg-gold-500/60" />
              <span>COFFEE &amp; ROASTERY</span>
              <span className="inline-block w-2.5 h-[1px] bg-gold-500/60" />
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:bg-gold-400 after:transition-all after:duration-300 ${
                  isActive
                    ? "text-gold-400 after:w-full"
                    : "text-latte-200 hover:text-gold-400 after:w-0 hover:after:w-full"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="https://wa.me/6285183652040"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-amber-700 text-espresso-950 font-semibold text-sm tracking-wide hover:brightness-110 transition-all shadow-lg shadow-amber-950/50"
          >
            <Coffee className="w-4 h-4" />
            <span>Reservasi / Order</span>
          </a>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-latte-100 hover:text-gold-400 p-2"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-espresso-900 border-b border-gold-500/20 px-6 py-5 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-medium text-latte-100 hover:text-gold-400"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/6285183652040"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-500 text-espresso-950 font-semibold text-sm"
          >
            <Coffee className="w-4 h-4" />
            <span>Hubungi Kami</span>
          </a>
        </div>
      )}
    </header>
  );
}