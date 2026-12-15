"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Award, Flame } from "lucide-react";
import type { SiteSettings } from "@/app/api/cms/route";

interface HeroSectionProps {
  settings?: SiteSettings;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const line1 = settings?.heroTitleLine1 || "BUILD YOUR";
  const line2 = settings?.heroTitleLine2 || "STRONGEST";
  const line3 = settings?.heroTitleLine3 || "SELF.";
  const sub1 =
    settings?.heroSubtitle1 ||
    "Personalized training. Proven strategies. Real results.";
  const sub2 =
    settings?.heroSubtitle2 ||
    "Take control of your fitness journey with Walid.";
  const heroImg = settings?.heroImage || "/images/hero-walid.jpg";

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full flex flex-col lg:flex-row lg:items-center overflow-hidden bg-obsidian pt-0 pb-12 sm:pb-16 lg:pb-0"
    >
      {/* DESKTOP BACKGROUND PHOTOGRAPH OF WALID (RIGHT-ALIGNED) */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Coach Walid — Personal Training and Performance Coaching"
          className="w-full h-full object-cover object-right scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 xl:via-obsidian/70 to-obsidian/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/65" />
      </div>

      {/* MOBILE / TABLET DEDICATED HERO PHOTOGRAPH BANNER (Flush behind header with zero gap) */}
      <div className="lg:hidden relative w-full h-[350px] xs:h-[390px] sm:h-[470px] md:h-[530px] overflow-hidden shrink-0">
        <img
          src={heroImg}
          alt="Coach Walid — Personal Training and Performance Coaching"
          className="w-full h-full object-cover object-[76%_top]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/75 via-transparent to-obsidian" />
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 2xl:px-12 -mt-6 sm:-mt-10 lg:mt-0 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT SIDE: HEADLINE & CTAs */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-5 sm:space-y-7 lg:space-y-8">
            {/* Main Oversized Bold Italic Uppercase Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-display font-bold italic uppercase tracking-[-0.02em] leading-[0.92] text-[44px] xs:text-5xl sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl 2xl:text-[104px]"
            >
              <span className="block text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]">
                {line1}
              </span>
              <span className="block text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]">
                {line2}
              </span>
              <span className="block text-gold-gradient drop-shadow-[0_8px_35px_rgba(201,154,59,0.28)]">
                {line3}
              </span>
            </motion.h1>

            {/* Supporting Text */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              className="max-w-xl space-y-2 sm:space-y-3 border-l-2 border-gold/70 pl-4 sm:pl-5 py-1"
            >
              <p className="text-[15px] xs:text-base sm:text-xl text-white/95 font-medium leading-relaxed">
                {sub1}
              </p>
              <p className="text-sm sm:text-lg text-muted leading-relaxed">
                {sub2}
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2"
            >
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto min-h-[50px] group inline-flex items-center justify-center gap-3 px-6 sm:px-7 xl:px-8 py-4 sm:py-5 text-xs sm:text-sm font-montserrat font-extrabold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-obsidian bg-gold-luxury shadow-gold-lg hover:brightness-110 transition-all duration-300"
              >
                <span>START YOUR TRANSFORMATION</span>
                <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("about")}
                className="w-full sm:w-auto min-h-[50px] group inline-flex items-center justify-center gap-3 px-6 sm:px-7 xl:px-8 py-4 sm:py-5 text-xs sm:text-sm font-montserrat font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white border border-gold/50 bg-richblack/85 hover:bg-charcoal hover:border-gold-highlight hover:text-gold-champagne transition-all duration-300"
              >
                <span>EXPLORE MY APPROACH</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-gold-champagne transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </motion.div>

            {/* Brand Pillars Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="pt-5 sm:pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-xl"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-gold-champagne shrink-0" />
                <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.15em] text-white/85 font-medium">
                  1-ON-1 PRECISION
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Flame className="w-4 h-4 text-gold-champagne shrink-0" />
                <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.15em] text-white/85 font-medium">
                  PROVEN METHODS
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-gold-champagne shrink-0" />
                <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.15em] text-white/85 font-medium">
                  ELITE STANDARDS
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Metallic Gold Divider */}
      <div className="absolute bottom-0 left-0 right-0 gold-divider-line" />
    </section>
  );
}
