"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, ArrowUpRight, X, Maximize2 } from "lucide-react";
import { INSTAGRAM_POSTS, InstagramPost } from "@/data/brandData";

interface InstagramSectionProps {
  posts?: InstagramPost[];
  instagramHandle?: string;
  instagramUrl?: string;
}

export default function InstagramSection({
  posts = INSTAGRAM_POSTS,
  instagramHandle = "@trainwithwalid",
  instagramUrl = "https://www.instagram.com/trainwithwalid/",
}: InstagramSectionProps) {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);

  const displayPosts = posts && posts.length > 0 ? posts : INSTAGRAM_POSTS;

  return (
    <section
      id="instagram"
      className="relative py-16 sm:py-24 lg:py-32 bg-obsidian overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12 relative z-10">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-16">
          <div className="space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-gold-luxury" />
              <span className="text-xs font-montserrat font-bold uppercase tracking-[0.28em] text-gold-champagne">
                INSTAGRAM
              </span>
            </div>

            <h2 className="font-display font-bold italic uppercase tracking-[-0.01em] leading-[0.92] text-4xl sm:text-6xl lg:text-7xl">
              <span className="block text-white">FOLLOW THE</span>
              <span className="block text-gold-gradient">JOURNEY.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center sm:justify-start gap-3 px-5 py-3.5 bg-richblack border border-gold/35 hover:border-gold-highlight transition-colors"
            >
              <Instagram className="w-5 h-5 text-gold-champagne shrink-0" />
              <span className="font-montserrat font-bold text-xs sm:text-sm tracking-[0.12em] text-white">
                {instagramHandle}
              </span>
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 text-xs font-montserrat font-extrabold uppercase tracking-[0.2em] text-obsidian bg-gold-luxury shadow-gold hover:shadow-gold-lg transition-all duration-300"
            >
              <span>FOLLOW ON INSTAGRAM</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* 6-IMAGE LUXURY GALLERY GRID (1-col Phones -> 2-col Tablets -> 3-col Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-5 lg:gap-6">
          {displayPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative aspect-[4/3] min-h-[240px] overflow-hidden bg-richblack border border-gold/25 hover:border-gold-highlight transition-all duration-500 shadow-[0_12px_35px_rgba(0,0,0,0.75)] hover:shadow-gold cursor-pointer"
              onClick={() => setSelectedPost(post)}
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />

              {/* Subtle Bottom-Weighted Dark Vignette so Photography Shines Clearly */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/35 to-obsidian/20 opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Non-Overlapping Flex Interior Overlay */}
              <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between gap-3">
                {/* Top Category Badge & Expand Icon */}
                <div className="flex items-start justify-between gap-2.5">
                  <span className="px-2.5 sm:px-3 py-1 bg-obsidian/85 backdrop-blur-sm border border-gold/35 text-[10px] font-mono uppercase tracking-[0.16em] text-gold-champagne truncate max-w-[calc(100%-2.75rem)]">
                    {post.category}
                  </span>
                  <span className="w-8 h-8 shrink-0 bg-obsidian/85 border border-gold/40 flex items-center justify-center text-gold-champagne sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Bottom Caption & Non-Wrapping Footer Row */}
                <div className="space-y-2.5">
                  <p className="text-xs sm:text-sm text-white/95 line-clamp-2 font-normal leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                    {post.caption}
                  </p>
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-gold/25 text-[10px] font-mono uppercase tracking-[0.16em] text-gold-champagne">
                    <span className="truncate">{instagramHandle}</span>
                    <span className="shrink-0 whitespace-nowrap font-semibold">
                      VIEW POST →
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX MODAL FOR GALLERY ITEM */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/90 backdrop-blur-md"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-richblack border border-gold/55 overflow-hidden shadow-gold-lg"
            >
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="absolute top-3.5 right-3.5 z-10 w-10 h-10 flex items-center justify-center bg-obsidian/90 border border-gold/40 text-gold-champagne hover:border-gold-highlight"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/10] w-full bg-obsidian overflow-hidden">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
                <div className="space-y-1.5 sm:space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-gold-champagne">
                    {selectedPost.category} • {instagramHandle}
                  </span>
                  <p className="text-xs sm:text-base text-white/90">
                    {selectedPost.caption}
                  </p>
                </div>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-montserrat font-bold uppercase tracking-[0.2em] text-obsidian bg-gold-luxury"
                >
                  <Instagram className="w-4 h-4" />
                  <span>OPEN INSTAGRAM</span>
                </a>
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
