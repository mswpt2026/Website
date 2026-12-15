"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, X, Sparkles, Clock, MapPin } from "lucide-react";
import { TRAINING_PROGRAMS, ProgramItem } from "@/data/brandData";

interface ProgramsSectionProps {
  programs?: ProgramItem[];
  onSelectProgramForConsultation: (programTitle: string) => void;
}

export default function ProgramsSection({
  programs = TRAINING_PROGRAMS,
  onSelectProgramForConsultation,
}: ProgramsSectionProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(
    null
  );
  const [compareAllOpen, setCompareAllOpen] = useState(false);

  const displayPrograms =
    programs && programs.length > 0 ? programs : TRAINING_PROGRAMS;

  const handleApplyProgram = (title: string) => {
    setSelectedProgram(null);
    setCompareAllOpen(false);
    onSelectProgramForConsultation(title);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="programs"
      className="relative py-16 sm:py-24 lg:py-32 bg-obsidian overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-16">
          <div className="space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-gold-luxury" />
              <span className="text-xs font-montserrat font-bold uppercase tracking-[0.28em] text-gold-champagne">
                TRAINING PROGRAMS
              </span>
            </div>

            <h2 className="font-display font-bold italic uppercase tracking-[-0.01em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl">
              <span className="block text-white">TRAINING</span>
              <span className="block text-gold-gradient">PROGRAMS.</span>
            </h2>
          </div>

          <div className="max-w-md space-y-4 sm:space-y-5">
            <p className="text-sm sm:text-lg text-muted leading-relaxed">
              A range of coaching options designed to help you reach your goals.
            </p>
            <button
              type="button"
              onClick={() => setCompareAllOpen(true)}
              className="group inline-flex items-center gap-3 text-xs font-montserrat font-bold uppercase tracking-[0.22em] text-gold-champagne hover:text-gold-highlight transition-colors"
            >
              <span>VIEW ALL PROGRAMS</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>
        </div>

        {/* FOUR PREMIUM PROGRAM CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
          {displayPrograms.map((program, idx) => (
            <motion.article
              key={program.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative flex flex-col bg-richblack border border-gold/30 hover:border-gold-highlight transition-all duration-500 shadow-[0_15px_40px_rgba(0,0,0,0.75)] hover:shadow-gold overflow-hidden"
            >
              {/* Cinematic Image Container with Hover Zoom */}
              <div className="relative h-60 sm:h-72 lg:h-80 w-full overflow-hidden bg-charcoal">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-richblack via-richblack/35 to-transparent" />

                {/* Top Numbered Program Label Badge */}
                <div className="absolute top-3.5 left-3.5 right-3.5 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center px-3 py-1 bg-obsidian/90 border border-gold/45 font-display italic font-bold text-sm tracking-[0.18em] text-gold-gradient">
                    {program.number}
                  </span>
                  <span className="px-2.5 py-1 bg-obsidian/80 backdrop-blur-sm border border-white/10 text-[9px] font-montserrat uppercase tracking-[0.18em] text-white/80 truncate">
                    {program.tag}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 p-5 sm:p-7 flex flex-col justify-between space-y-5 sm:space-y-6">
                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.24em] text-gold/80">
                    <span>PROGRAM {program.number}</span>
                    <span className="w-6 h-[1px] bg-gold/40" />
                  </div>

                  <h3 className="font-display font-bold italic uppercase tracking-[0.04em] text-2xl sm:text-3xl text-white group-hover:text-gold-champagne transition-colors">
                    {program.title}
                  </h3>

                  <p className="text-xs sm:text-base text-muted leading-relaxed">
                    {program.shortDescription}
                  </p>
                </div>

                {/* Bottom LEARN MORE Link */}
                <div className="pt-4 border-t border-gold/20 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(program)}
                    className="inline-flex items-center gap-2 text-xs font-montserrat font-bold uppercase tracking-[0.2em] text-gold-champagne group-hover:text-gold-highlight transition-colors py-1"
                  >
                    <span>LEARN MORE</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleApplyProgram(program.title)}
                    className="text-[10px] font-montserrat uppercase tracking-[0.18em] text-white/65 hover:text-white underline underline-offset-4 transition-colors py-1"
                  >
                    Apply Now
                  </button>
                </div>
              </div>

              {/* Bottom Gold Highlight Bar on Hover */}
              <div className="h-[2px] w-0 bg-gold-luxury transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </div>

        {/* BOTTOM VIEW ALL PROGRAMS CTA BAR */}
        <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-gold/20 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <img
              src="/images/logo-gold.png"
              alt="Train With Walid"
              className="hidden sm:block h-8 w-auto object-contain"
            />
            <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-white/80 font-medium">
              NOT SURE WHICH TRACK FITS YOUR GOALS? COMPARE ALL COACHING TIERS
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCompareAllOpen(true)}
            className="w-full sm:w-auto group inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-montserrat font-bold uppercase tracking-[0.22em] text-gold-champagne border border-gold/60 bg-richblack hover:bg-gold-luxury hover:text-obsidian transition-all duration-300 shadow-gold"
          >
            <span>VIEW ALL PROGRAMS</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </div>
      </div>

      {/* SINGLE PROGRAM DETAIL MODAL */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/90 backdrop-blur-md"
            onClick={() => setSelectedProgram(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-richblack border border-gold/55 shadow-gold-lg overflow-hidden max-h-[88svh] flex flex-col"
            >
              <div className="relative h-48 sm:h-64 w-full shrink-0 overflow-hidden">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-richblack via-richblack/50 to-obsidian/40" />
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="absolute top-3.5 right-3.5 w-10 h-10 flex items-center justify-center bg-obsidian/85 border border-gold/40 text-gold-champagne hover:border-gold-highlight transition-colors"
                  aria-label="Close program details"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-5 right-5 sm:bottom-5 sm:left-6 sm:right-6">
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.22em] text-gold-champagne">
                    PROGRAM {selectedProgram.number} — {selectedProgram.tag}
                  </span>
                  <h3 className="font-display font-bold italic uppercase text-2xl sm:text-5xl text-white mt-1">
                    {selectedProgram.title}
                  </h3>
                </div>
              </div>

              <div className="p-5 sm:p-8 overflow-y-auto space-y-5 sm:space-y-6">
                <div className="flex flex-wrap gap-3 pb-4 border-b border-gold/20">
                  <div className="inline-flex items-center gap-2 text-xs text-white/80 bg-charcoal px-3 py-1.5 border border-gold/25">
                    <Clock className="w-3.5 h-3.5 text-gold-champagne" />
                    <span>{selectedProgram.duration}</span>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs text-white/80 bg-charcoal px-3 py-1.5 border border-gold/25">
                    <MapPin className="w-3.5 h-3.5 text-gold-champagne" />
                    <span>{selectedProgram.environment}</span>
                  </div>
                </div>

                {selectedProgram.idealFor && (
                  <div>
                    <h4 className="text-xs font-montserrat font-bold uppercase tracking-[0.2em] text-gold-champagne mb-2">
                      WHO THIS IS FOR
                    </h4>
                    <p className="text-xs sm:text-base text-white/85 leading-relaxed">
                      {selectedProgram.idealFor}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-montserrat font-bold uppercase tracking-[0.2em] text-gold-champagne">
                      CORE TRAINING PILLARS
                    </h4>
                    <ul className="space-y-2">
                      {(selectedProgram.pillars || []).map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85"
                        >
                          <Check className="w-4 h-4 text-gold-champagne shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <h4 className="text-xs font-montserrat font-bold uppercase tracking-[0.2em] text-gold-champagne">
                      WHAT&apos;S INCLUDED
                    </h4>
                    <ul className="space-y-2">
                      {(selectedProgram.deliverables || []).map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85"
                        >
                          <Sparkles className="w-4 h-4 text-gold-champagne shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-gold/25 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-muted">
                    Select this program to pre-fill your consultation inquiry
                    with Coach Walid.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleApplyProgram(selectedProgram.title)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-montserrat font-extrabold uppercase tracking-[0.2em] text-obsidian bg-gold-luxury shadow-gold-lg"
                  >
                    <span>APPLY FOR {selectedProgram.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* COMPARE ALL PROGRAMS MODAL */}
      <AnimatePresence>
        {compareAllOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/90 backdrop-blur-md"
            onClick={() => setCompareAllOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-richblack border border-gold/55 p-5 sm:p-10 shadow-gold-lg max-h-[88svh] overflow-y-auto overscroll-contain space-y-6 sm:space-y-8"
            >
              <button
                type="button"
                onClick={() => setCompareAllOpen(false)}
                className="absolute top-3.5 right-3.5 w-10 h-10 flex items-center justify-center border border-gold/40 text-gold-champagne hover:border-gold-highlight"
                aria-label="Close all programs comparison"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2 pr-10">
                <span className="text-xs font-montserrat font-bold uppercase tracking-[0.26em] text-gold-champagne">
                  COMPLETE COACHING DIRECTORY
                </span>
                <h3 className="font-display font-bold italic uppercase text-2xl sm:text-5xl text-white">
                  CHOOSE YOUR{" "}
                  <span className="text-gold-gradient">TRAINING TRACK.</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {displayPrograms.map((prog) => (
                  <div
                    key={prog.id}
                    className="p-5 sm:p-6 bg-charcoal border border-gold/30 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display italic font-bold text-lg sm:text-xl text-gold-gradient">
                          {prog.number} — {prog.title}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-muted">
                          {prog.environment}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                        {prog.idealFor || prog.shortDescription}
                      </p>
                      <ul className="space-y-1.5 pt-1">
                        {(prog.deliverables || []).map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-xs text-muted"
                          >
                            <Check className="w-3.5 h-3.5 text-gold-champagne shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleApplyProgram(prog.title)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-montserrat font-bold uppercase tracking-[0.2em] text-obsidian bg-gold-luxury"
                    >
                      <span>SELECT {prog.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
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
