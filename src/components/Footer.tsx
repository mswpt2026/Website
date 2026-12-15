"use client";

import React from "react";
import { Instagram, ArrowUp, Mail } from "lucide-react";
import { NAV_LINKS } from "@/data/brandData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-obsidian text-white pt-10 sm:pt-16 pb-[max(2rem,env(safe-area-inset-bottom))] sm:pb-12 mb-0 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        {/* Top Row: Logo, Navigation Links, Social & Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-8 sm:pb-14 border-b border-gold/25">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-4 sm:space-y-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3.5 sm:gap-4 group"
              aria-label="Train With Walid Home"
            >
              <img
                src="/images/logo-gold.png"
                alt="Official Train With Walid Gold Logo"
                className="h-10 sm:h-12 w-auto object-contain"
              />
              <div>
                <span className="block font-display font-bold italic uppercase whitespace-nowrap tracking-[0.12em] sm:tracking-[0.14em] text-lg sm:text-xl text-white pr-1">
                  TRAIN WITH <span className="text-gold-gradient">WALID</span>
                </span>
                <span className="block text-[9px] sm:text-[10px] font-montserrat uppercase tracking-[0.22em] sm:tracking-[0.24em] text-gold-champagne mt-0.5">
                  STRONGER. DISCIPLINED. BETTER.
                </span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-muted max-w-sm leading-relaxed">
              Build your strongest self through personalized coaching, proven
              training strategies, and uncompromising consistency. No shortcuts.
              Just work.
            </p>
          </div>

          {/* Navigation Links Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-montserrat font-bold uppercase tracking-[0.24em] text-gold-champagne">
              NAVIGATION
            </h4>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-0.5 text-xs uppercase tracking-[0.18em] text-white/75 hover:text-gold-champagne transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Instagram & Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-montserrat font-bold uppercase tracking-[0.24em] text-gold-champagne">
              INSTAGRAM &amp; CONTACT
            </h4>
            <div className="space-y-3 text-xs text-white/80">
              <a
                href="https://www.instagram.com/trainwithwalid/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-0.5 text-white hover:text-gold-champagne transition-colors"
              >
                <Instagram className="w-4 h-4 text-gold-champagne shrink-0" />
                <span className="font-mono">@trainwithwalid</span>
              </a>

              <a
                href="mailto:coaching@trainwithwalid.com"
                className="flex items-center gap-2.5 py-0.5 text-white/80 hover:text-gold-champagne transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-gold-champagne shrink-0" />
                <span>coaching@trainwithwalid.com</span>
              </a>

              <p className="text-muted pt-1 leading-relaxed">
                In-Person Personal Training &amp; Worldwide Online Coaching
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Row: Copyright & Back to Top */}
        <div className="pt-5 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3.5 sm:gap-4">
          <p className="text-xs text-muted tracking-[0.12em] text-center sm:text-left">
            © 2026 Train With Walid. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2.5 min-h-[44px] text-xs font-montserrat font-semibold uppercase tracking-[0.2em] text-gold-champagne hover:text-gold-highlight transition-colors"
          >
            <span>BACK TO TOP</span>
            <span className="w-9 h-9 border border-gold/40 bg-richblack flex items-center justify-center group-hover:border-gold-highlight transition-colors">
              <ArrowUp className="w-4 h-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
