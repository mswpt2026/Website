"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/data/brandData";

interface NavbarProps {
  onSelectCTA?: () => void;
}

export default function Navbar({ onSelectCTA }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background scroll when mobile menu drawer is open on phones/tablets
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close mobile drawer automatically if viewport resizes up to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileMenuOpen
          ? "bg-obsidian/95 backdrop-blur-md border-b border-gold/25 py-2.5 sm:py-3.5 shadow-[0_10px_40px_rgba(0,0,0,0.85)]"
          : "bg-gradient-to-b from-obsidian/95 via-obsidian/60 to-transparent py-3 sm:py-5 border-b border-white/5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 2xl:px-12 flex items-center justify-between gap-3 sm:gap-4">
        {/* LEFT: Official Gold W-Barbell Logo + TRAIN WITH WALID Typography */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="group flex items-center gap-2.5 sm:gap-3.5 focus:outline-none shrink-0"
          aria-label="Train With Walid — Home"
        >
          <div className="relative flex items-center justify-center shrink-0">
            <img
              src="/images/logo-gold.png"
              alt="Official Train With Walid Gold W-Barbell Emblem"
              className="h-8 xs:h-9 sm:h-10 2xl:h-12 w-auto object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-[0_2px_12px_rgba(201,154,59,0.35)]"
            />
          </div>
          <div className="flex flex-col shrink-0">
            <span className="font-display font-bold italic uppercase whitespace-nowrap tracking-[0.1em] sm:tracking-[0.13em] text-[13px] xs:text-sm sm:text-base md:text-[17px] 2xl:text-lg text-white leading-snug pr-1 group-hover:text-gold-champagne transition-colors">
              TRAIN WITH <span className="text-gold-gradient">WALID</span>
            </span>
            <span className="whitespace-nowrap text-[8px] sm:text-[9px] 2xl:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.24em] text-muted mt-0.5 font-medium">
              PERFORMANCE COACHING
            </span>
          </div>
        </a>

        {/* CENTER: Desktop Navigation */}
        <nav
          className="hidden xl:flex items-center gap-5 2xl:gap-8 shrink-0"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative py-2 whitespace-nowrap text-[11px] 2xl:text-xs uppercase tracking-[0.16em] 2xl:tracking-[0.2em] font-medium transition-colors duration-300 group ${
                  isActive
                    ? "text-gold-champagne"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-gold via-gold-highlight to-gold transition-all duration-300 ${
                    isActive
                      ? "w-full opacity-100"
                      : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* RIGHT (XL+ Desktop): Outlined Metallic Gold CTA */}
        <div className="hidden xl:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              handleNavClick(e, "#contact");
              if (onSelectCTA) onSelectCTA();
            }}
            className="relative inline-flex items-center gap-2.5 px-4 2xl:px-5 py-2.5 whitespace-nowrap text-[11px] font-montserrat font-bold uppercase tracking-[0.16em] 2xl:tracking-[0.18em] text-gold-champagne border border-gold/65 bg-obsidian/60 hover:bg-gold-luxury hover:text-obsidian hover:border-gold-highlight transition-all duration-300 shadow-gold hover:shadow-gold-lg group"
          >
            <span>START YOUR TRANSFORMATION</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* TABLET & MOBILE CONTROLS (< XL) */}
        <div className="flex xl:hidden items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              handleNavClick(e, "#contact");
              if (onSelectCTA) onSelectCTA();
            }}
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2.5 whitespace-nowrap text-[10px] font-montserrat font-bold uppercase tracking-[0.16em] text-gold-champagne border border-gold/60 bg-obsidian/70 hover:bg-gold-luxury hover:text-obsidian transition-all"
          >
            <span>START YOUR TRANSFORMATION</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center w-11 h-11 border border-gold/40 bg-richblack/90 text-gold-champagne hover:border-gold-highlight transition-colors"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE / TABLET MENU DRAWER */}
      <div
        className={`xl:hidden overflow-y-auto overscroll-contain transition-all duration-300 ease-in-out bg-obsidian/98 border-b border-gold/30 backdrop-blur-xl ${
          mobileMenuOpen
            ? "max-h-[calc(100svh-60px)] opacity-100"
            : "max-h-0 opacity-0 border-b-0 pointer-events-none"
        }`}
      >
        <div className="px-5 py-6 flex flex-col gap-1.5 max-w-2xl mx-auto">
          {NAV_LINKS.map((item, idx) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`flex items-center justify-between min-h-[46px] py-3 border-b border-white/10 text-xs sm:text-sm uppercase tracking-[0.22em] font-semibold transition-colors ${
                  isActive
                    ? "text-gold-champagne"
                    : "text-white/85 hover:text-gold-champagne"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[10px] font-mono text-gold/60">
                  0{idx + 1}
                </span>
              </a>
            );
          })}

          <div className="pt-4">
            <a
              href="#contact"
              onClick={(e) => {
                handleNavClick(e, "#contact");
                if (onSelectCTA) onSelectCTA();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 text-xs font-montserrat font-extrabold uppercase tracking-[0.18em] text-obsidian bg-gold-luxury shadow-gold-lg"
            >
              <span>START YOUR TRANSFORMATION</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
