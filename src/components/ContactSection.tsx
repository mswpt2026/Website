"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Instagram,
  Mail,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from "lucide-react";

interface ContactSectionProps {
  preselectedProgram?: string;
}

export default function ContactSection({
  preselectedProgram,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fitnessGoals, setFitnessGoals] = useState("");
  const [coachingType, setCoachingType] = useState("PERSONAL TRAINING");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    inquiryId: string;
    submittedAt: string;
    name: string;
    email: string;
    coachingType: string;
    fitnessGoals: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedProgram) {
      setCoachingType(preselectedProgram);
    }
  }, [preselectedProgram]);

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (phone.trim().length < 7) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (!fitnessGoals.trim()) {
      errors.fitnessGoals = "Please select or enter your primary fitness goals.";
    }
    if (!coachingType.trim()) {
      errors.coachingType = "Please choose a coaching type.";
    }
    if (message.trim().length < 10) {
      errors.message =
        "Please include at least 10 characters describing your goals and current routine.";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          fitnessGoals,
          coachingType,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setGeneralError(
          data.error || "Please review the form fields and try again."
        );
        setSubmitting(false);
        return;
      }

      setSubmittedReceipt({
        inquiryId: data.inquiryId,
        submittedAt: data.submittedAt,
        name: data.summary.name,
        email: data.summary.email,
        coachingType: data.summary.coachingType,
        fitnessGoals: data.summary.fitnessGoals,
      });
      setSubmitting(false);
    } catch {
      setGeneralError(
        "A network error occurred while submitting your consultation request. Please try again."
      );
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedReceipt(null);
    setName("");
    setEmail("");
    setPhone("");
    setFitnessGoals("");
    setMessage("");
    setFieldErrors({});
    setGeneralError(null);
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 lg:py-32 bg-richblack overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-9 xl:gap-12 items-start">
          {/* LEFT: Official Gold W-Barbell Logo, Brand Statement & Social Icons */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 lg:col-span-3 bg-obsidian border border-gold/30 p-6 sm:p-8 xl:p-9 space-y-6 sm:space-y-8 shadow-gold"
          >
            <div className="space-y-4 sm:space-y-5">
              <img
                src="/images/logo-gold.png"
                alt="Official Train With Walid Gold Logo"
                className="h-14 sm:h-16 xl:h-20 w-auto object-contain drop-shadow-[0_4px_20px_rgba(201,154,59,0.35)]"
              />

              <div className="pt-2 space-y-2">
                <h3 className="font-display font-bold italic uppercase whitespace-nowrap tracking-[0.06em] xl:tracking-[0.08em] text-2xl xl:text-[26px] 2xl:text-3xl text-white pr-1">
                  TRAIN WITH <span className="text-gold-gradient">WALID</span>
                </h3>
                <p className="font-montserrat font-bold uppercase tracking-[0.2em] text-xs text-gold-champagne">
                  STRONGER. DISCIPLINED. BETTER.
                </p>
              </div>
            </div>

            <div className="h-[1px] w-full bg-gradient-to-r from-gold/50 via-gold/20 to-transparent" />

            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Private 1-on-1 personal training, custom online coaching, and
              structured body transformation built on discipline and proven
              execution.
            </p>

            {/* Social Media Icons & Direct Links */}
            <div className="space-y-3 pt-2">
              <span className="block text-[10px] font-mono uppercase tracking-[0.24em] text-gold-champagne">
                CONNECT DIRECTLY
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.instagram.com/trainwithwalid/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @trainwithwalid"
                  className="w-11 h-11 border border-gold/40 bg-charcoal hover:bg-gold-luxury text-gold-champagne hover:text-obsidian flex items-center justify-center transition-all duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="mailto:coaching@trainwithwalid.com?subject=Coaching%20Consultation%20Inquiry"
                  aria-label="Email Train With Walid"
                  className="w-11 h-11 border border-gold/40 bg-charcoal hover:bg-gold-luxury text-gold-champagne hover:text-obsidian flex items-center justify-center transition-all duration-300"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              <a
                href="https://www.instagram.com/trainwithwalid/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-mono text-white/80 hover:text-gold-champagne transition-colors"
              >
                instagram.com/trainwithwalid
              </a>
            </div>
          </motion.div>

          {/* CENTER: Gold Section Label & Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 lg:col-span-4 space-y-5 sm:space-y-6 lg:py-4"
          >
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-gold-luxury" />
              <span className="text-xs font-montserrat font-bold uppercase tracking-[0.28em] text-gold-champagne">
                CONTACT
              </span>
            </div>

            <h2 className="font-display font-bold italic uppercase tracking-[-0.01em] leading-[0.92] text-4xl sm:text-5xl xl:text-6xl">
              <span className="block text-white">YOUR NEXT CHAPTER</span>
              <span className="block text-gold-gradient mt-1">
                STARTS HERE.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Complete the consultation profile to tell Walid about your current
              fitness level, training goals, and preferred coaching track.
            </p>

            <div className="space-y-4 pt-4 border-t border-gold/20">
              {[
                {
                  step: "01",
                  label: "Personalized Assessment",
                  desc: "Every consultation request is reviewed directly to match your goals and schedule.",
                },
                {
                  step: "02",
                  label: "Tailored Strategy Call",
                  desc: "Discuss your training history, nutrition, and target timeline with Coach Walid.",
                },
                {
                  step: "03",
                  label: "Begin Your Program",
                  desc: "Step into a structured, no-shortcuts training blueprint built for real results.",
                },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-3.5">
                  <span className="font-display italic font-bold text-lg text-gold-gradient">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="text-xs font-montserrat font-bold uppercase tracking-[0.16em] text-white">
                      {item.label}
                    </h4>
                    <p className="text-xs text-muted mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: Premium Consultation Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-12 lg:col-span-5 bg-obsidian border border-gold/40 p-5 sm:p-8 xl:p-10 shadow-gold-lg"
          >
            {submittedReceipt ? (
              <div className="space-y-6 py-4">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-gold/15 border border-gold/50 text-gold-champagne text-xs font-mono uppercase tracking-[0.2em]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>CONSULTATION LOGGED • {submittedReceipt.inquiryId}</span>
                </div>

                <h3 className="font-display font-bold italic uppercase text-3xl sm:text-4xl text-white">
                  INQUIRY RECEIVED,{" "}
                  <span className="text-gold-gradient">
                    {submittedReceipt.name}.
                  </span>
                </h3>

                <p className="text-sm text-white/85 leading-relaxed">
                  Your consultation request for{" "}
                  <strong className="text-gold-champagne">
                    {submittedReceipt.coachingType}
                  </strong>{" "}
                  has been recorded in the Train With Walid intake system.
                </p>

                <div className="p-4 bg-charcoal border border-gold/25 space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-white/10">
                    <span className="text-muted uppercase">Reference ID:</span>
                    <span className="font-mono text-gold-champagne">
                      {submittedReceipt.inquiryId}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/10">
                    <span className="text-muted uppercase">Program Track:</span>
                    <span className="text-white font-semibold">
                      {submittedReceipt.coachingType}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/10">
                    <span className="text-muted uppercase">Primary Goal:</span>
                    <span className="text-white">
                      {submittedReceipt.fitnessGoals}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted uppercase">Contact Email:</span>
                    <span className="text-white">{submittedReceipt.email}</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={`mailto:coaching@trainwithwalid.com?subject=${encodeURIComponent(
                      `Consultation Request [${submittedReceipt.inquiryId}] - ${submittedReceipt.coachingType}`
                    )}&body=${encodeURIComponent(
                      `Name: ${submittedReceipt.name}\nEmail: ${submittedReceipt.email}\nPhone: ${phone}\nCoaching Type: ${submittedReceipt.coachingType}\nFitness Goals: ${submittedReceipt.fitnessGoals}\n\nMessage:\n${message}`
                    )}`}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs font-montserrat font-extrabold uppercase tracking-[0.2em] text-obsidian bg-gold-luxury shadow-gold"
                  >
                    <Mail className="w-4 h-4" />
                    <span>ALSO SEND DIRECT EMAIL COPY</span>
                  </a>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full py-3 text-xs font-montserrat font-semibold uppercase tracking-[0.18em] text-muted hover:text-white border border-white/15 transition-colors"
                  >
                    SUBMIT ANOTHER INQUIRY
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-gold/25 pb-4 flex items-center justify-between">
                  <span className="text-xs font-montserrat font-bold uppercase tracking-[0.22em] text-gold-champagne">
                    PRIVATE CONSULTATION APPLICATION
                  </span>
                  <ShieldCheck className="w-4 h-4 text-gold-champagne" />
                </div>

                {generalError && (
                  <div className="p-3.5 bg-red-950/60 border border-red-500/50 flex items-start gap-2.5 text-xs text-red-200">
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{generalError}</span>
                  </div>
                )}

                {/* Name */}
                <div>
                  <label
                    htmlFor="consult-name"
                    className="block text-[11px] font-montserrat font-bold uppercase tracking-[0.2em] text-white/90 mb-2"
                  >
                    Name <span className="text-gold-champagne">*</span>
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full px-4 py-3.5 bg-charcoal border border-gold/30 focus:border-gold-highlight text-base sm:text-sm text-white placeholder:text-muted/60 focus:outline-none transition-colors"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                {/* Email & Phone Number Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="consult-email"
                      className="block text-[11px] font-montserrat font-bold uppercase tracking-[0.2em] text-white/90 mb-2"
                    >
                      Email <span className="text-gold-champagne">*</span>
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3.5 bg-charcoal border border-gold/30 focus:border-gold-highlight text-base sm:text-sm text-white placeholder:text-muted/60 focus:outline-none transition-colors"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-amber-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="consult-phone"
                      className="block text-[11px] font-montserrat font-bold uppercase tracking-[0.2em] text-white/90 mb-2"
                    >
                      Phone Number <span className="text-gold-champagne">*</span>
                    </label>
                    <input
                      id="consult-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3.5 bg-charcoal border border-gold/30 focus:border-gold-highlight text-base sm:text-sm text-white placeholder:text-muted/60 focus:outline-none transition-colors"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs text-amber-400">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Fitness Goals & Coaching Type Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="consult-goals"
                      className="block text-[11px] font-montserrat font-bold uppercase tracking-[0.2em] text-white/90 mb-2"
                    >
                      Fitness Goals{" "}
                      <span className="text-gold-champagne">*</span>
                    </label>
                    <select
                      id="consult-goals"
                      value={fitnessGoals}
                      onChange={(e) => setFitnessGoals(e.target.value)}
                      className="w-full px-4 py-3.5 bg-charcoal border border-gold/30 focus:border-gold-highlight text-base sm:text-sm text-white focus:outline-none transition-colors"
                    >
                      <option value="">Select Primary Goal</option>
                      <option value="Muscle Hypertrophy & Strength">
                        Muscle Hypertrophy &amp; Strength
                      </option>
                      <option value="Body Transformation & Fat Loss">
                        Body Transformation &amp; Fat Loss
                      </option>
                      <option value="Athletic Performance & Conditioning">
                        Athletic Performance &amp; Conditioning
                      </option>
                      <option value="1-on-1 Technique & Accountability">
                        1-on-1 Technique &amp; Accountability
                      </option>
                    </select>
                    {fieldErrors.fitnessGoals && (
                      <p className="mt-1.5 text-xs text-amber-400">
                        {fieldErrors.fitnessGoals}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="consult-coaching-type"
                      className="block text-[11px] font-montserrat font-bold uppercase tracking-[0.2em] text-white/90 mb-2"
                    >
                      Coaching Type{" "}
                      <span className="text-gold-champagne">*</span>
                    </label>
                    <select
                      id="consult-coaching-type"
                      value={coachingType}
                      onChange={(e) => setCoachingType(e.target.value)}
                      className="w-full px-4 py-3.5 bg-charcoal border border-gold/30 focus:border-gold-highlight text-base sm:text-sm text-white focus:outline-none transition-colors"
                    >
                      <option value="PERSONAL TRAINING">
                        Personal Training (1-on-1)
                      </option>
                      <option value="ONLINE COACHING">Online Coaching</option>
                      <option value="BODY TRANSFORMATION">
                        Body Transformation
                      </option>
                      <option value="STRENGTH & CONDITIONING">
                        Strength &amp; Conditioning
                      </option>
                    </select>
                    {fieldErrors.coachingType && (
                      <p className="mt-1.5 text-xs text-amber-400">
                        {fieldErrors.coachingType}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="consult-message"
                    className="block text-[11px] font-montserrat font-bold uppercase tracking-[0.2em] text-white/90 mb-2"
                  >
                    Message <span className="text-gold-champagne">*</span>
                  </label>
                  <textarea
                    id="consult-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your current training routine, schedule availability, and what you want to achieve with Coach Walid..."
                    className="w-full px-4 py-3.5 bg-charcoal border border-gold/30 focus:border-gold-highlight text-base sm:text-sm text-white placeholder:text-muted/60 focus:outline-none transition-colors resize-y"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-amber-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[52px] group inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-4 sm:py-5 text-xs sm:text-sm font-montserrat font-extrabold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-obsidian bg-gold-luxury shadow-gold-lg hover:brightness-110 disabled:opacity-60 transition-all duration-300"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>PROCESSING REQUEST...</span>
                    </>
                  ) : (
                    <>
                      <span>REQUEST A CONSULTATION</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Bottom Metallic Divider */}
      <div className="absolute bottom-0 left-0 right-0 gold-divider-line" />
    </section>
  );
}

