"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS, TestimonialItem } from "@/data/brandData";

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
}

export default function TestimonialsSection({
  testimonials = TESTIMONIALS,
}: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const list =
    testimonials && testimonials.length > 0 ? testimonials : TESTIMONIALS;
  const active = list[currentIndex % list.length];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? list.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % list.length);
  };

  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-24 lg:py-32 bg-richblack overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 relative z-10">
        {/* SECTION HEADER & NAVIGATION CONTROLS */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-16">
          <div className="space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-gold-luxury" />
              <span className="text-xs font-montserrat font-bold uppercase tracking-[0.28em] text-gold-champagne">
                TESTIMONIALS
              </span>
            </div>

            <h2 className="font-display font-bold italic uppercase tracking-[-0.01em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl">
              <span className="block text-white">CLIENT</span>
              <span className="block text-gold-gradient">FEEDBACK.</span>
            </h2>
          </div>

          {/* Previous & Next Navigation Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-11 h-11 sm:w-12 sm:h-12 border border-gold/40 bg-obsidian hover:bg-gold-luxury text-gold-champagne hover:text-obsidian flex items-center justify-center transition-all duration-300 shadow-gold"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-11 h-11 sm:w-12 sm:h-12 border border-gold/40 bg-obsidian hover:bg-gold-luxury text-gold-champagne hover:text-obsidian flex items-center justify-center transition-all duration-300 shadow-gold"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* EDITORIAL TESTIMONIAL SHOWCASE PANEL */}
        <div className="relative bg-obsidian border border-gold/35 shadow-gold overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* LEFT: Client Portrait */}
              <div className="lg:col-span-5 relative h-64 sm:min-h-[380px] lg:min-h-[420px] bg-charcoal overflow-hidden">
                <img
                  src={active.image}
                  alt={active.clientName}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-obsidian/20 lg:to-obsidian" />

                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 px-3 py-1 bg-obsidian/85 border border-gold/40 text-[10px] font-mono uppercase tracking-[0.22em] text-gold-champagne">
                  0{(currentIndex % list.length) + 1} / 0{list.length}
                </div>
              </div>

              {/* RIGHT: Quote, Gold Stars & Client Details */}
              <div className="lg:col-span-7 p-6 sm:p-12 lg:p-16 flex flex-col justify-between space-y-6 sm:space-y-8">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    {/* Gold 5-Star Rating */}
                    <div
                      className="flex items-center gap-1.5"
                      aria-label={`${active.rating} out of 5 stars`}
                    >
                      {Array.from({ length: active.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-gold-champagne text-gold-champagne"
                        />
                      ))}
                    </div>

                    <span className="px-2.5 py-1 bg-charcoal border border-gold/25 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.16em] text-muted">
                      {active.verificationBadge}
                    </span>
                  </div>

                  <div className="relative">
                    <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-gold/25 mb-2 sm:mb-3" />
                    <blockquote className="font-display italic uppercase text-xl sm:text-3xl lg:text-4xl text-white leading-[1.2] tracking-[0.02em]">
                      &ldquo;{active.quote}&rdquo;
                    </blockquote>
                  </div>
                </div>

                <div className="pt-5 sm:pt-6 border-t border-gold/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-montserrat font-bold uppercase tracking-[0.18em] text-xs sm:text-sm text-gold-champagne">
                      {active.clientName}
                    </p>
                    <p className="text-xs text-muted mt-1">
                      {active.programTrack}
                    </p>
                  </div>

                  {/* Pagination Indicators */}
                  <div className="flex items-center gap-2">
                    {list.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`Select testimonial ${idx + 1}`}
                        className={`h-1.5 transition-all duration-300 ${
                          currentIndex % list.length === idx
                            ? "w-8 bg-gold-luxury"
                            : "w-3 bg-white/20 hover:bg-gold/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Metallic Divider */}
      <div className="absolute bottom-0 left-0 right-0 gold-divider-line" />
    </section>
  );
}
