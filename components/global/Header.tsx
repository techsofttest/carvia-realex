"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { IconMenu, IconX, IconArrowRight } from "@/components/ui/Icons";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Products", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-40 h-10 transition-transform group-hover:scale-105">
              <Image
                src="/logo/logo.png"
                alt="Carvia Realex"
                fill
                sizes="(max-width: 768px) 160px, 160px"
                className="object-contain object-left transition-all duration-300"
                style={{ filter: scrolled ? "none" : "brightness(0) invert(1)" }}
              />
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-[#478FDD] cursor-pointer ${scrolled ? "text-[#031E3C]/70" : "text-white/80"}`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button onClick={() => scrollTo("#contact")} variant="primary" className="hidden lg:inline-flex">
              Get a Quote <IconArrowRight className="w-4 h-4" />
            </Button>
            <button onClick={() => setMenuOpen(!menuOpen)} className={`lg:hidden p-2 cursor-pointer ${scrolled ? "text-[#031E3C]" : "text-white"}`}>
              {menuOpen ? <IconX className="w-6 h-6" /> : <IconMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="text-left text-[#031E3C] font-medium uppercase tracking-wide py-2 border-b border-gray-100 cursor-pointer"
              >
                {l.label}
              </button>
            ))}
            <Button onClick={() => scrollTo("#contact")} variant="primary" className="mt-2 w-full">
              Get a Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
