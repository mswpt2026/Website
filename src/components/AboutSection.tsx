"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Target,
  Dumbbell,
  ShieldCheck,
  X,
  CheckCircle2,
} from "lucide-react";
import { COACHING_BENEFITS } from "@/data/brandData";
import type { SiteSettings } from "@/app/api/cms/route";

interface AboutSectionProps {
  settings?: SiteSettings;
}

export default function AboutSection({ settings }: AboutSectionProps) {
  const [philosophyOpen, setPhilosophyOpen] = useState(false);

  const label = settings?.aboutLabel || "ABOUT WALID";
  const line1 = settings?.aboutTitleLine1 || "MORE THAN";
  const line2 = settings?.aboutTitleLine2 || "JUST TRAINING.";
  const p1 =
    settings?.aboutParagraph1 ||
    "I'm Walid — a personal trainer and fitness coach dedicated to helping you build a stronger, healthier, and more confident version of yourself.";
  const p2 =
    settings?.aboutParagraph2 ||
    "My approach is simple: hard work, smart training, and consistency. No shortcuts. Just results.";
  const aboutImg = settings?.aboutImage || "/images/about-walid.jpg";

  const renderBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case "target":
        return <Target className="w-5 h-5 text-gold-champagne stroke-[1.5]" />;
      case "barbell":
        return (
          <Dumbbell className="w-5 h-5 text-gold-champagne stroke-[1.5]" />
        );
      case "shield":
      default:
        return (
          <ShieldCheck className="w-5 h-5 text-gold-champagne stroke-[1.5]" />
        );
    }
  };

  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 lg:py-32 bg-richblack overflow-hidden"
    >
      {/* Subtle Background Watermark Emblem */}
      <div className="absolute -right-24 top-12 opacity-[0.03] pointer-events-none select-none">
        <img
          src="/images/logo-gold.png"
          alt=""
          className="w-[420px] sm:w-[620px] h-auto object-contain"
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 relative z-10">
        {/* MULTI-DEVICE RESPONSIVE ARCHITECTURE: 1-col Mobile -> 2-col Tablet -> 3-col Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 xl:gap-12 items-stretch">
          {/* LEFT: Large Cinematic Photograph of Walid in a Professional Gym */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="md:col-span-1 lg:col-span-4 relative group"
          >
            <div className="relative h-full min-h-[340px] xs:min-h-[400px] sm:min-h-[460px] lg:min-h-[500px] w-full overflow-hidden border border-gold/35 bg-charcoal shadow-gold">
              <img
                src={aboutImg}
                alt="Coach Walid training in a professional gym"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

              {/* Corner Gold Architectural Accents */}
              <div className="absolute top-3 left-3 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-l-2 border-gold-highlight/80 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-r-2 border-gold-highlight/80 pointer-events-none" />

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between border-t border-gold/30 pt-3.5 sm:pt-4">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.28em] text-gold-champagne">
                    FOUNDER &amp; HEAD COACH
                  </p>
                  <p className="font-display italic uppercase text-xl sm:text-2xl tracking-[0.08em] text-white mt-0.5">
                    WALID
                  </p>
                </div>
                <img
                  src="/images/logo-gold.png"
                  alt="Train With Walid Logo"
                  className="h-7 sm:h-8 w-auto object-contain opacity-90"
                />
              </div>
            </div>
          </motion.div>

          {/* CENTER: Section Label, Headline, Description, LEARN MORE CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-1 lg:col-span-4 flex flex-col justify-center bg-charcoal/55 border border-gold/20 p-6 sm:p-8 xl:p-12 space-y-5 sm:space-y-7"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="w-8 h-[1.5px] bg-gold-luxury" />
              <span className="text-xs font-montserrat font-bold uppercase tracking-[0.28em] text-gold-champagne">
                {label}
              </span>
            </div>

            <h2 className="font-display font-bold italic uppercase tracking-[-0.01em] leading-[0.94] text-4xl sm:text-5xl lg:text-[44px] xl:text-6xl">
              <span className="block text-white">{line1}</span>
              <span className="block text-gold-gradient mt-1">{line2}</span>
            </h2>

            <div className="space-y-3.5 sm:space-y-4 text-white/85 text-sm sm:text-base xl:text-[17px] leading-relaxed font-normal">
              <p>{p1}</p>
              <p className="text-muted">{p2}</p>
            </div>

            <div className="pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => setPhilosophyOpen(true)}
                className="w-full sm:w-auto min-h-[48px] group inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-montserrat font-bold uppercase tracking-[0.22em] text-obsidian bg-gold-luxury shadow-gold hover:shadow-gold-lg transition-all duration-300"
              >
                <span>LEARN MORE</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </div>
          </motion.div>

          {/* RIGHT: Three Premium Coaching Benefits (Horizontal 3-up on Tablet, Vertical Stack on Mobile & Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-2 lg:col-span-4 flex flex-col md:grid md:grid-cols-3 lg:flex lg:flex-col justify-between bg-obsidian border border-gold/25 p-6 sm:p-8 xl:p-10 divide-y md:divide-y-0 md:divide-x lg:divide-x-0 lg:divide-y divide-gold/25"
          >
            {COACHING_BENEFITS.map((item, idx) => (
              <div
                key={item.number}
                className={`group transition-all duration-300 ${
                  idx === 0
                    ? "pb-5 md:pb-0 md:pr-6 lg:pr-0 lg:pb-7"
                    : idx === 1
                    ? "py-5 md:py-0 md:px-6 lg:px-0 lg:py-7"
                    : "pt-5 md:pt-0 md:pl-6 lg:pl-0 lg:pt-7"
                }`}
              >
                <div className="flex items-start justify-between gap-3.5">
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display italic font-bold text-base sm:text-lg text-gold-gradient tracking-wider">
                        {item.number}
                      </span>
                      <span className="w-4 h-[1px] bg-gold/50" />
                      <h3 className="font-montserrat font-bold uppercase tracking-[0.11em] text-xs sm:text-sm xl:text-base text-white group-hover:text-gold-champagne transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="font-display italic uppercase tracking-[0.08em] text-sm sm:text-base xl:text-lg text-gold-champagne">
                      {item.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed pt-0.5">
                      {item.detail}
                    </p>
                  </div>

                  <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 border border-gold/35 bg-charcoal flex items-center justify-center group-hover:border-gold-highlight group-hover:bg-gold/15 transition-all duration-300">
                    {renderBenefitIcon(item.icon)}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* INTERACTIVE MODAL: WALID'S COACHING PHILOSOPHY & METHODOLOGY */}
      <AnimatePresence>
        {philosophyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/90 backdrop-blur-md"
            onClick={() => setPhilosophyOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-richblack border border-gold/50 p-5 sm:p-10 shadow-gold-lg space-y-5 sm:space-y-6 max-h-[88svh] overflow-y-auto overscroll-contain"
            >
              <button
                type="button"
                onClick={() => setPhilosophyOpen(false)}
                className="absolute top-3.5 right-3.5 w-10 h-10 flex items-center justify-center border border-gold/30 text-muted hover:text-gold-champagne hover:border-gold transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 pr-10">
                <img
                  src="/images/logo-gold.png"
                  alt="Train With Walid"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
                <span className="text-xs font-montserrat font-bold uppercase tracking-[0.22em] sm:tracking-[0.25em] text-gold-champagne">
                  THE COACHING STANDARD
                </span>
              </div>

              <h3 className="font-display font-bold italic uppercase text-2xl sm:text-4xl text-white">
                HARD WORK. SMART TRAINING.{" "}
                <span className="text-gold-gradient">CONSISTENCY.</span>
              </h3>

              <p className="text-xs sm:text-base text-white/85 leading-relaxed">
                Coaching with Walid is designed as a comprehensive partnership.
                Rather than handing you a generic workout sheet, every variable
                of your physical development is engineered around your starting
                point, anatomy, and performance targets.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 pt-1">
                {[
                  {
                    title: "Biomechanical Precision",
                    desc: "Mastering exercise execution so every rep stimulates the target muscle safely and effectively.",
                  },
                  {
                    title: "Structured Overload",
                    desc: "Measurable progression across training blocks so strength and physique improve week after week.",
                  },
                  {
                    title: "Sustainable Nutrition",
                    desc: "Practical, results-driven nutritional targets that fuel high performance without extreme fads.",
                  },
                  {
                    title: "Uncompromising Accountability",
                    desc: "Direct guidance and regular check-ins to ensure discipline stays high when motivation fluctuates.",
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-4 bg-charcoal border border-gold/25 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-gold-champagne font-montserrat font-bold text-xs uppercase tracking-[0.14em]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{pillar.title}</span>
                    </div>
                    <p className="text-xs text-muted leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-end gap-3 sm:gap-4 border-t border-gold/20">
                <button
                  type="button"
                  onClick={() => {
                    setPhilosophyOpen(false);
                    document
                      .getElementById("programs")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto min-h-[46px] px-6 py-3.5 text-xs font-montserrat font-bold uppercase tracking-[0.2em] text-gold-champagne border border-gold/50 hover:bg-charcoal transition-colors"
                >
                  EXPLORE PROGRAMS
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPhilosophyOpen(false);
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-montserrat font-extrabold uppercase tracking-[0.2em] text-obsidian bg-gold-luxury shadow-gold"
                >
                  <span>START YOUR TRANSFORMATION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Metallic Divider */}
      <div className="absolute bottom-0 left-0 right-0 gold-divider-line" />
    </section>
  );
}
