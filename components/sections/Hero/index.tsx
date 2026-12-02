"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { HeroSectionData } from "../../types";
import { scrollToSection } from "../../ui/scrollToSection";
import {
  LUXURY_EASE,
  staggerContainer,
  fadeUpItem,
} from "../../ui/LuxuryMotion";

export default function Hero({ data }: { data: HeroSectionData }) {
  return (
    <section id={data.id} className="relative bg-white overflow-x-clip">
      {/* Full-Bleed Architectural Resort Sanctuary Backdrop (Fit-Screen Below Header) */}
      <div className="relative min-h-[calc(100svh-72px)] md:min-h-[calc(100svh-114px)] flex items-center overflow-hidden">
        {/* Subtle Slow Ken Burns Drift */}
        <motion.img
          src={data.background_image}
          alt={data.background_alt}
          initial={{ scale: 1.06 }}
          animate={{ scale: [1.02, 1.07, 1.02] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />

        {/* Deep Coastal Midnight Scrim for Crisp Typography Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1c0f08]/92 via-[#1c0f08]/72 to-[#1c0f08]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1c0f08]/60 to-transparent"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Luxury Editorial Content with Staggered Reveal */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              custom={0.09}
              className="lg:col-span-7"
            >
              <motion.div
                variants={fadeUpItem}
                className="flex items-center gap-3.5 mb-4"
              >
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, ease: LUXURY_EASE }}
                  className="h-px w-8 bg-[#dcb174] origin-left"
                />
                <p className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#dcb174]">
                  {data.eyebrow}
                </p>
              </motion.div>

              <motion.h1
                variants={fadeUpItem}
                className="font-serif text-[36px] sm:text-[48px] xl:text-[58px] leading-[1.08] font-normal text-white"
              >
                <span className="block">{data.title_start}</span>
                <span className="block italic text-[#e3ba7d]">
                  {data.title_highlight}
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUpItem}
                className="mt-4 text-[14.5px] sm:text-[15.5px] leading-relaxed text-stone-200/90 max-w-xl"
              >
                {data.description}
              </motion.p>

              {/* Dual Action Buttons with Tactile Motion */}
              <motion.div
                variants={fadeUpItem}
                className="mt-6 flex flex-wrap items-center gap-3.5 sm:gap-4"
              >
                <motion.a
                  href={data.primary_cta_href}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(data.primary_cta_href);
                  }}
                  className="inline-flex items-center gap-2.5 bg-[#b8884b] hover:bg-[#cc9d5d] text-white px-7 py-3.5 rounded-full text-[11.5px] font-semibold uppercase tracking-[0.16em] transition-colors shadow-lg"
                >
                  <span>{data.primary_cta_text}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.a>

                <motion.a
                  href={data.secondary_cta_href}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(data.secondary_cta_href);
                  }}
                  className="inline-flex items-center gap-2.5 border border-white/35 bg-white/10 hover:bg-white hover:text-[#1c0f08] backdrop-blur-xs text-white px-7 py-3.5 rounded-full text-[11.5px] font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <span>{data.secondary_cta_text}</span>
                </motion.a>
              </motion.div>

              {/* Resort Highlights Metrics Strip */}
              <motion.div
                variants={fadeUpItem}
                className="mt-7 pt-5 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg"
              >
                {data.metrics.map((metric, idx) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.4 + idx * 0.1,
                      ease: LUXURY_EASE,
                    }}
                  >
                    <div className="font-serif text-xl sm:text-2xl font-medium text-[#e3ba7d]">
                      {metric.value}
                    </div>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-stone-300">
                      {metric.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Framed Signature Villa Showcase Card with Ambient Floating Drift */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: LUXURY_EASE }}
              className="hidden lg:block lg:col-span-5"
            >
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ y: -4, scale: 1.015 }}
                className="relative max-w-[310px] xl:max-w-[355px] ml-auto p-2.5 border border-[#e3ba7d]/40 bg-white/5 backdrop-blur-xs shadow-2xl"
              >
                <div className="relative aspect-[4/4.3] overflow-hidden bg-[#1c0f08]">
                  <img
                    src={data.showcase_card.image}
                    alt={data.showcase_card.image_alt}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#1c0f08]/95 via-[#1c0f08]/60 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e3ba7d]">
                        {data.showcase_card.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-white bg-white/10 backdrop-blur-xs px-2 py-0.5 rounded-full">
                        <Star className="w-3 h-3 fill-[#e3ba7d] text-[#e3ba7d]" />
                        {data.showcase_card.rating}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl font-normal text-white">
                      {data.showcase_card.title}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-stone-300">
                      {data.showcase_card.price}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
