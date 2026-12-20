"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Menu, X, MessageCircle } from "lucide-react";
import Logo from "@/logo";

const NAV_LINKS = [
  { id: "casos", label: "Páginas que Hicimos", href: "#casos" },
  { id: "servicios", label: "Qué Hacemos", href: "#servicios" },
  { id: "proceso", label: "Cómo Trabajamos", href: "#proceso" },
  { id: "faq", label: "Preguntas", href: "#faq" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (window.scrollY < 160) {
        setActiveSection("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!("IntersectionObserver" in window) || sections.length === 0) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveSection("");
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-[#090D16]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          : "bg-[#090D16]/60 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Left: Logo + Brand */}
        <a
          href="#"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] rounded-lg"
          aria-label="Shurian Labs Inicio"
        >
          <div className="flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <Logo iconOnly className="w-9 h-9" priority />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold tracking-wider text-white text-base sm:text-lg">
              SHURIAN
            </span>
            <span className="font-mono font-bold text-sm sm:text-base bg-gradient-to-r from-[#00D2FF] to-[#00F5A0] bg-clip-text text-transparent">
              [LABS]
            </span>
          </div>
        </a>

        {/* Center: Clean Editorial Desktop Nav Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] rounded ${
                  isActive
                    ? "text-white"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-[#00D2FF] to-[#00F5A0]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Gradient CTA Button */}
        <div className="hidden md:flex items-center">
          <a
            href="#contacto"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#00F5A0] text-[#090D16] font-bold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(0,210,255,0.22)] hover:shadow-[0_0_26px_rgba(0,245,160,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Consultar</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2.5 rounded-xl bg-[#131B2E] border border-white/10 text-[#94A3B8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF]"
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer with strong surface separation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0C1221]/98 backdrop-blur-2xl border-t border-white/[0.08] border-b border-white/[0.1] px-4 py-5 space-y-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
          <nav className="flex flex-col space-y-1.5" aria-label="Menú móvil">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/[0.08] text-white"
                      : "text-[#94A3B8] hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <a
            href="#contacto"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#00D2FF] to-[#00F5A0] text-[#090D16] font-bold text-sm shadow-[0_0_20px_rgba(0,210,255,0.22)]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Consultar por WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
