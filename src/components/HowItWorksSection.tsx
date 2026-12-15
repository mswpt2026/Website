"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/brandData";

export default function HowItWorksSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-16 sm:py-24 lg:py-32 bg-obsidian overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 relative z-10">
        {/* SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="w-8 h-[1.5px] bg-gold-luxury" />
            <span className="text-xs font-montserrat font-bold uppercase tracking-[0.28em] text-gold-champagne">
              HOW IT WORKS
            </span>
            <span className="w-8 h-[1.5px] bg-gold-luxury" />
          </div>

          <h2 className="font-display font-bold italic uppercase tracking-[-0.01em] leading-[0.94] text-4xl sm:text-6xl lg:text-7xl">
            <span className="text-white">SIMPLE. </span>
            <span className="text-gold-gradient">EFFECTIVE.</span>
          </h2>
        </div>

        {/* HORIZONTAL 3-STEP PROCESS ON TABLET/DESKTOP / VERTICAL ON MOBILE */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 lg:gap-10 items-stretch">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <React.Fragment key={step.number}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.14 }}
                className="relative group bg-richblack border border-gold/30 hover:border-gold-highlight p-6 sm:p-8 xl:p-10 transition-all duration-500 shadow-[0_12px_35px_rgba(0,0,0,0.75)] hover:shadow-gold flex flex-col justify-between"
              >
                {/* Top Step Number & Connecting Line Indicator */}
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display italic font-bold text-4xl sm:text-5xl xl:text-6xl text-gold-gradient leading-none">
                      {step.number}
                    </span>
                    <span className="px-3 py-1 bg-charcoal border border-gold/25 text-[10px] font-mono uppercase tracking-[0.22em] text-gold-champagne">
                      STEP {step.number}
                    </span>
                  </div>

                  <div className="h-[1px] w-full bg-gradient-to-r from-gold/60 via-gold/20 to-transparent" />

                  <h3 className="font-display font-bold italic uppercase tracking-[0.06em] text-2xl xl:text-3xl text-white group-hover:text-gold-champagne transition-colors">
                    {step.number} — {step.title}
                  </h3>

                  <p className="text-sm sm:text-base xl:text-lg text-white/95 font-medium leading-relaxed">
                    &ldquo;{step.description}&rdquo;
                  </p>

                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {step.detail}
                  </p>
                </div>

                {/* Connecting Gold Arrow Badges Between Cards */}
                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <>
                    {/* Tablet & Desktop Right Arrow Connector */}
                    <div className="hidden md:flex absolute top-1/2 -right-4 lg:-right-7 -translate-y-1/2 z-20 w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-obsidian border border-gold/60 items-center justify-center text-gold-highlight shadow-gold">
                      <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                    </div>

                    {/* Mobile Vertical Down Arrow Connector */}
                    <div className="flex md:hidden justify-center pt-5 -mb-3">
                      <div className="w-8 h-8 rounded-full bg-obsidian border border-gold/50 flex items-center justify-center text-gold-champagne">
                        <ArrowDown className="w-4 h-4" />
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </React.Fragment>
          ))}
        </div>

        {/* CENTER CTA: LET'S GET STARTED -> */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 sm:mt-14 lg:mt-16 flex justify-center"
        >
          <button
            type="button"
            onClick={scrollToContact}
            className="w-full sm:w-auto min-h-[50px] group inline-flex items-center justify-center gap-3.5 px-8 sm:px-10 py-4 sm:py-5 text-xs sm:text-sm font-montserrat font-extrabold uppercase tracking-[0.22em] text-obsidian bg-gold-luxury shadow-gold-lg hover:brightness-110 transition-all duration-300"
          >
            <span>LET&apos;S GET STARTED</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Metallic Divider */}
      <div className="absolute bottom-0 left-0 right-0 gold-divider-line" />
    </section>
  );
}
