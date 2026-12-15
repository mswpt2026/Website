"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  SlidersHorizontal,
  Columns,
  CheckCircle2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { TRANSFORMATION_CASES, TransformationCase } from "@/data/brandData";

interface TransformationSectionProps {
  transformations?: TransformationCase[];
}

export default function TransformationSection({
  transformations = TRANSFORMATION_CASES,
}: TransformationSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"split" | "slider">("split");
  const [sliderPos, setSliderPos] = useState(50);

  const cases =
    transformations && transformations.length > 0
      ? transformations
      : TRANSFORMATION_CASES;
  const safeIndex = activeIndex % cases.length;
  const currentCase = cases[safeIndex];

  const handlePrevTransformation = () => {
    setActiveIndex((prev) => (prev === 0 ? cases.length - 1 : prev - 1));
  };

  const handleNextTransformation = () => {
    setActiveIndex((prev) => (prev + 1) % cases.length);
  };

  return (
    <section
      id="results"
      className="relative py-16 sm:py-24 lg:py-32 bg-richblack overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 relative z-10">
        {/* THREE-COLUMN TRANSFORMATION SHOWCASE (1-col Mobile -> 2-col Tablet -> 3-col Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 xl:gap-10 items-stretch">
          {/* LEFT: Authentic Before-and-After Transformation Photography Comparison */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7 lg:col-span-5 flex flex-col justify-between bg-obsidian border border-gold/35 p-4 sm:p-6 shadow-gold"
          >
            {/* Top Bar: Client Selector Pills, Prev/Next Controls & Split/Slider Mode Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3.5 sm:pb-4 border-b border-gold/20">
              <div className="flex items-center gap-1.5 flex-wrap">
                {cases.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View client transformation ${idx + 1}`}
                    className={`min-w-[32px] min-h-[32px] px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.16em] border transition-all ${
                      safeIndex === idx
                        ? "bg-gold-luxury text-obsidian font-bold border-gold-highlight shadow-gold"
                        : "bg-charcoal text-muted border-gold/25 hover:text-white hover:border-gold/50"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </button>
                ))}

                <div className="inline-flex items-center gap-1 ml-0.5">
                  <button
                    type="button"
                    onClick={handlePrevTransformation}
                    aria-label="Previous transformation"
                    className="w-8 h-8 border border-gold/30 bg-charcoal hover:border-gold-highlight text-gold-champagne flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTransformation}
                    aria-label="Next transformation"
                    className="w-8 h-8 border border-gold/30 bg-charcoal hover:border-gold-highlight text-gold-champagne flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="inline-flex items-center border border-gold/30 bg-charcoal p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("split")}
                  className={`inline-flex items-center gap-1.5 min-h-[30px] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    viewMode === "split"
                      ? "bg-gold/25 text-gold-highlight font-semibold"
                      : "text-muted hover:text-white"
                  }`}
                >
                  <Columns className="w-3 h-3" />
                  <span>Split</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("slider")}
                  className={`inline-flex items-center gap-1.5 min-h-[30px] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    viewMode === "slider"
                      ? "bg-gold/25 text-gold-highlight font-semibold"
                      : "text-muted hover:text-white"
                  }`}
                >
                  <SlidersHorizontal className="w-3 h-3" />
                  <span>Slider</span>
                </button>
              </div>
            </div>

            {/* Comparison Visual Area — True 3:4 Portrait Framing for Full-Body Authenticity */}
            <div className="my-3.5 sm:my-4 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentCase.id}-${viewMode}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {viewMode === "split" ? (
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                      {/* BEFORE / STAGE 1 */}
                      <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/15 bg-charcoal group">
                        <img
                          src={currentCase.stage1Image}
                          alt={currentCase.stage1Label}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/95 via-obsidian/45 to-transparent pointer-events-none" />
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-obsidian/90 border border-white/25 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-white/90">
                          BEFORE
                        </span>
                        <div className="absolute bottom-2.5 left-2.5 right-2.5">
                          <p className="text-[9px] sm:text-[10px] font-montserrat font-bold uppercase tracking-[0.14em] text-white/90 truncate">
                            {currentCase.stage1Label}
                          </p>
                        </div>
                      </div>

                      {/* AFTER / STAGE 2 */}
                      <div className="relative aspect-[3/4] w-full overflow-hidden border border-gold/55 bg-charcoal group shadow-gold">
                        <img
                          src={currentCase.stage2Image}
                          alt={currentCase.stage2Label}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/95 via-obsidian/45 to-transparent pointer-events-none" />
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-gold-luxury text-obsidian text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-[0.18em]">
                          AFTER
                        </span>
                        <div className="absolute bottom-2.5 left-2.5 right-2.5">
                          <p className="text-[9px] sm:text-[10px] font-montserrat font-bold uppercase tracking-[0.14em] text-gold-champagne truncate">
                            {currentCase.stage2Label}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Centered 3:4 Portrait Interactive Slider for Exact Head-to-Toe Alignment */
                    <div className="w-full bg-charcoal/50 border border-gold/30 py-2 px-2 flex justify-center">
                      <div className="relative aspect-[3/4] w-full max-w-[330px] sm:max-w-[360px] overflow-hidden border border-gold/45 select-none shadow-gold">
                        <img
                          src={currentCase.stage2Image}
                          alt={currentCase.stage2Label}
                          className="absolute inset-0 w-full h-full object-cover object-top"
                        />
                        <img
                          src={currentCase.stage1Image}
                          alt={currentCase.stage1Label}
                          className="absolute inset-0 w-full h-full object-cover object-top"
                          style={{
                            clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                          }}
                        />

                        {/* Divider Line */}
                        <div
                          className="absolute inset-y-0 w-0.5 bg-gold-highlight shadow-gold pointer-events-none"
                          style={{ left: `${sliderPos}%` }}
                        >
                          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gold-luxury text-obsidian flex items-center justify-center font-bold text-xs shadow-gold-lg">
                            ↔
                          </div>
                        </div>

                        <input
                          type="range"
                          min={5}
                          max={95}
                          value={sliderPos}
                          onChange={(e) => setSliderPos(Number(e.target.value))}
                          aria-label="Before and After comparison slider"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                        />

                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-obsidian/90 border border-white/25 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-white pointer-events-none">
                          BEFORE
                        </span>
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-gold-luxury text-obsidian text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-[0.18em] pointer-events-none">
                          AFTER
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Quick Thumbnail Filmstrip for All 5 Client Transformations */}
              <div className="grid grid-cols-5 gap-2 mt-3">
                {cases.map((item, idx) => {
                  const isSelected = safeIndex === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`group relative aspect-[4/3] overflow-hidden border transition-all ${
                        isSelected
                          ? "border-gold-highlight ring-1 ring-gold-highlight/60 opacity-100"
                          : "border-white/15 opacity-55 hover:opacity-90 hover:border-gold/50"
                      }`}
                      aria-label={`Select ${item.code}`}
                    >
                      <div className="grid grid-cols-2 w-full h-full">
                        <img
                          src={item.stage1Image}
                          alt=""
                          className="w-full h-full object-cover object-top"
                        />
                        <img
                          src={item.stage2Image}
                          alt=""
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <span className="absolute bottom-0.5 right-1 text-[8px] font-mono font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Transformation Protocol Summary & Verified Status */}
            <div className="space-y-2.5 sm:space-y-3 pt-2.5 border-t border-gold/20">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] sm:text-xs font-montserrat font-bold uppercase tracking-[0.16em] text-gold-champagne">
                  {currentCase.category}
                </span>
                <span className="text-[10px] sm:text-[11px] font-mono text-muted">
                  {currentCase.code} • {safeIndex + 1}/{cases.length}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                {currentCase.summary}
              </p>
              <div className="flex items-center gap-2 px-3 py-2 bg-charcoal/90 border border-gold/25 text-[10px] sm:text-[11px] text-gold-champagne/90">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-champagne shrink-0" />
                <span>{currentCase.statusNote}</span>
              </div>
            </div>
          </motion.div>

          {/* CENTER: TRANSFORMATION Headline, Description & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="md:col-span-5 lg:col-span-3 flex flex-col justify-center bg-charcoal/55 border border-gold/25 p-6 sm:p-8 xl:p-9 space-y-5 sm:space-y-6"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="w-7 h-[1.5px] bg-gold-luxury" />
              <span className="text-xs font-montserrat font-bold uppercase tracking-[0.28em] text-gold-champagne">
                TRANSFORMATION
              </span>
            </div>

            <h2 className="font-display font-bold italic uppercase tracking-[-0.01em] leading-[0.94] text-4xl sm:text-5xl">
              <span className="block text-white">REAL PEOPLE.</span>
              <span className="block text-gold-gradient mt-1">
                REAL RESULTS.
              </span>
            </h2>

            <p className="text-xs sm:text-base text-muted leading-relaxed">
              See the difference that dedicated training and expert coaching can
              make.
            </p>

            {/* Key Protocol Checkpoints */}
            <ul className="space-y-2.5 pt-2 border-t border-gold/20">
              {(currentCase.protocolHighlights || []).map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-xs text-white/85"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-champagne shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={handleNextTransformation}
                className="w-full group inline-flex items-center justify-center gap-2.5 px-5 py-4 text-xs font-montserrat font-bold uppercase tracking-[0.18em] text-obsidian bg-gold-luxury shadow-gold hover:shadow-gold-lg transition-all duration-300"
              >
                <span>
                  NEXT TRANSFORMATION ({((safeIndex + 1) % cases.length) + 1}/
                  {cases.length})
                </span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href="#contact"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[11px] font-montserrat font-semibold uppercase tracking-[0.18em] text-gold-champagne border border-gold/40 hover:bg-obsidian transition-colors"
              >
                <span>START YOUR OWN JOURNEY</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Cinematic Photographic Panel — NO SHORTCUTS. JUST WORK. */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-12 lg:col-span-4 relative min-h-[340px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden border border-gold/40 bg-obsidian group shadow-gold"
          >
            <img
              src="/images/just-work-panel.jpg"
              alt="Dedicated athlete performing strength training"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-obsidian/25" />

            {/* Top Gold Emblem Watermark */}
            <div className="absolute top-5 left-5 right-5 sm:top-6 sm:left-6 sm:right-6 flex items-center justify-between">
              <span className="px-3 py-1 bg-obsidian/85 border border-gold/40 text-[10px] font-mono uppercase tracking-[0.24em] text-gold-champagne">
                THE ETHOS
              </span>
              <img
                src="/images/logo-gold.png"
                alt="Train With Walid"
                className="h-6 sm:h-7 w-auto object-contain opacity-90"
              />
            </div>

            {/* Bottom Overlay Headline & Supporting Text */}
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-7 sm:right-7 space-y-3 sm:space-y-4">
              <div className="w-12 h-[2px] bg-gold-luxury" />
              <h3 className="font-display font-bold italic uppercase leading-[0.92] text-3xl sm:text-5xl">
                <span className="block text-white">NO SHORTCUTS.</span>
                <span className="block text-gold-gradient mt-1">
                  JUST WORK.
                </span>
              </h3>
              <p className="text-[11px] sm:text-sm font-montserrat uppercase tracking-[0.2em] sm:tracking-[0.24em] text-white/90 font-semibold pt-1">
                Discipline. Consistency. Effort. Progress.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Metallic Divider */}
      <div className="absolute bottom-0 left-0 right-0 gold-divider-line" />
    </section>
  );
}
