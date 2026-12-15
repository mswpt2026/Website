"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProgramsSection from "@/components/ProgramsSection";
import TransformationSection from "@/components/TransformationSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import InstagramSection from "@/components/InstagramSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import type { CMSData } from "@/app/api/cms/route";

export default function HomePage() {
  const [selectedProgramForConsult, setSelectedProgramForConsult] =
    useState<string>("PERSONAL TRAINING");
  const [cmsData, setCmsData] = useState<CMSData | null>(null);

  useEffect(() => {
    fetch("/api/cms", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.ok && data.cms) {
          setCmsData(data.cms);
        }
      })
      .catch(() => {
        // Fallback to static brandData defaults automatically
      });
  }, []);

  return (
    <div className="min-h-[100dvh] w-full overflow-x-clip bg-obsidian text-white flex flex-col selection:bg-gold selection:text-obsidian">
      {/* SECTION 01 — NAVIGATION */}
      <Navbar />

      <main className="flex-1">
        {/* SECTION 02 — HERO EXPERIENCE */}
        <HeroSection settings={cmsData?.settings} />

        {/* SECTION 03 — ABOUT WALID */}
        <AboutSection settings={cmsData?.settings} />

        {/* SECTION 04 — TRAINING PROGRAMS */}
        <ProgramsSection
          programs={cmsData?.programs}
          onSelectProgramForConsultation={(programTitle) =>
            setSelectedProgramForConsult(programTitle)
          }
        />

        {/* SECTION 05 — CLIENT TRANSFORMATIONS */}
        <TransformationSection transformations={cmsData?.transformations} />

        {/* SECTION 06 — HOW IT WORKS */}
        <HowItWorksSection />

        {/* SECTION 07 — TESTIMONIALS */}
        <TestimonialsSection testimonials={cmsData?.testimonials} />

        {/* SECTION 08 — INSTAGRAM */}
        <InstagramSection
          posts={cmsData?.instagramPosts}
          instagramHandle={cmsData?.settings.instagramHandle}
          instagramUrl={cmsData?.settings.instagramUrl}
        />

        {/* SECTION 09 — CONTACT / CONSULTATION */}
        <ContactSection preselectedProgram={selectedProgramForConsult} />
      </main>

      {/* SECTION 10 — FOOTER */}
      <Footer />
    </div>
  );
}
