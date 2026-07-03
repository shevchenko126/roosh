"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const links = [
  { href: "#fleet",        label: "Автопарк",        section: "fleet"        },
  { href: "#destinations", label: "Напрямки",        section: "destinations" },
  { href: "#contact",      label: "Контакти",        section: "contact"      },
];

export default function Header() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [activeSection, setActive]  = useState("");

  useEffect(() => {
    // Header shrink on scroll
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Track active section via IntersectionObserver
    const sectionIds = links.map((l) => l.section);
    const observers: IntersectionObserver[] = [];

    // Map section → ratio for picking the "most visible" one
    const ratioMap: Record<string, number> = {};

    const pick = () => {
      // prefer the section with highest intersection ratio
      let best = "";
      let bestRatio = 0;
      for (const [id, ratio] of Object.entries(ratioMap)) {
        if (ratio > bestRatio) { bestRatio = ratio; best = id; }
      }
      setActive(best);
    };

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          ratioMap[id] = entry.intersectionRatio;
          pick();
        },
        { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/8 ${
        scrolled ? "bg-black/92 backdrop-blur-xl" : "bg-black/70 backdrop-blur-lg"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center gap-8 h-[70px]">
        {/* Logo */}
        <a href="#" className="flex items-center shrink-0">
          <Image src="/roosh.png" alt="ROOSH" width={255} height={72} className="h-8 w-auto" priority />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-7 ml-auto h-full">
          {links.map((l) => {
            const isActive = activeSection === l.section;
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => scrollTo(e, l.href)}
                className={`relative flex items-center text-[11px] font-semibold uppercase tracking-widest transition-colors ${
                  isActive ? "text-white" : "text-white/50 hover:text-white/80"
                }`}
              >
                {l.label}
                {/* Active indicator line */}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-full transition-all duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <a
          href="#booking"
          onClick={(e) => scrollTo(e, "#booking")}
          className="hidden md:inline-flex items-center px-5 py-2 bg-accent text-black text-[12px] font-bold uppercase tracking-wider rounded hover:bg-accent-dim transition-colors"
        >
          Забронювати
        </a>

        {/* Burger */}
        <button
          className="ml-auto md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Меню"
        >
          <span className={`block w-6 h-[2px] bg-white transition-all ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-6 h-[2px] bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-[2px] bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-white/8 px-6 py-8 flex flex-col gap-6">
          {links.map((l) => {
            const isActive = activeSection === l.section;
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => scrollTo(e, l.href)}
                className={`text-lg font-semibold uppercase tracking-widest transition-colors ${
                  isActive ? "text-accent" : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            );
          })}
          <a
            href="#booking"
            onClick={(e) => scrollTo(e, "#booking")}
            className="mt-2 inline-flex justify-center px-6 py-3 bg-accent text-black text-[13px] font-bold uppercase tracking-wider rounded"
          >
            Забронювати
          </a>
        </div>
      )}
    </header>
  );
}
