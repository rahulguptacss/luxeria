"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WhyChooseUsSectionData } from "../../types";
import LuxuryIcon from "../../ui/LuxuryIcon";
import {
  LUXURY_EASE,
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
} from "../../ui/LuxuryMotion";

export default function WhyChooseUs({ data }: { data: WhyChooseUsSectionData }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = data.items[activeIndex] ?? data.items[0];
  const activeNumber = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      id={data.id}
      className="relative bg-[#1c0f08] text-white py-16 md:py-24 overflow-x-clip"
    >
      {/* Subtle Architectural Radial Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[480px] h-[480px] rounded-full bg-[#b8884b]/8 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3.5 mb-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e3ba7d]">
                {data.eyebrow}
              </span>
              <span className="h-px w-8 bg-[#e3ba7d]/60" />
            </div>

            <h2 className="font-serif text-3xl sm:text-[42px] md:text-[46px] font-normal leading-[1.14] text-white">
              <span>{data.title}</span>{" "}
              <span className="italic text-[#e3ba7d]">
                {data.title_highlight}
              </span>
            </h2>

            <p className="mt-3 text-[13.5px] sm:text-[14.5px] leading-relaxed text-stone-300">
              {data.subtitle}
            </p>
          </div>

          <span className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#e3ba7d]/35 bg-white/5 text-[#e3ba7d] text-[10.5px] font-semibold uppercase tracking-[0.18em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e3ba7d]" />
            <span>{data.badge_label}</span>
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Interactive 6-Card Experience Selector Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.07}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4"
          >
            {data.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              const numLabel = String(idx + 1).padStart(2, "0");

              return (
                <motion.button
                  key={item.title}
                  type="button"
                  variants={fadeUpItem}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  whileHover={{ y: -3 }}
                  className="relative text-left p-5 bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] transition-colors group cursor-pointer"
                >
                  {isActive && (
                    <motion.span
                      layoutId="luxeria-why-active"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="pointer-events-none absolute inset-0 border border-[#e3ba7d] bg-[#b8884b]/10"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3.5">
                      <div
                        className={`w-10 h-10 rounded-[2px] flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-[#b8884b] text-white"
                            : "bg-white/10 text-[#e3ba7d] group-hover:bg-[#b8884b]/25"
                        }`}
                      >
                        <LuxuryIcon name={item.icon} className="w-4 h-4" />
                      </div>
                      <span className="font-serif text-base italic text-[#e3ba7d]/70">
                        {numLabel}
                      </span>
                    </div>

                    <h3 className="text-[15px] font-semibold text-white leading-snug flex items-center justify-between gap-2">
                      <span>{item.title}</span>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 shrink-0 transition-opacity ${
                          isActive
                            ? "opacity-100 text-[#e3ba7d]"
                            : "opacity-0 group-hover:opacity-60"
                        }`}
                      />
                    </h3>

                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-stone-300/90">
                      {item.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Right Layered Visual Stage + Dynamic Privilege Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="lg:col-span-6"
          >
            <div className="relative px-3 sm:px-5 pt-4 pb-8">
              {/* Safely Bounded Antique Gold Corner Bracket */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="pointer-events-none absolute top-0 right-1 w-24 sm:w-28 h-24 sm:h-28 border-t-2 border-r-2 border-[#e3ba7d]/65"
              />

              {/* Primary Tall Pool Photo */}
              <div className="w-[74%] aspect-[4/4.5] overflow-hidden rounded-[2px] border border-white/15 shadow-2xl bg-[#26150b] group">
                <img
                  src={data.primary_image}
                  alt={data.primary_image_alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Overlapping Secondary Fine Dining Photo */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.65, delay: 0.2, ease: LUXURY_EASE }}
                whileHover={{ y: -5 }}
                className="relative z-10 w-[46%] aspect-[4/4.7] ml-auto -mt-[50%] border-4 border-[#1c0f08] ring-1 ring-[#e3ba7d]/40 shadow-2xl overflow-hidden bg-[#26150b] group"
              >
                <img
                  src={data.secondary_image}
                  alt={data.secondary_image_alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>

              {/* Dynamic Spotlight Privilege Ribbon synced with selected card */}
              {activeItem && (
                <div className="relative z-20 -mt-12 sm:-mt-14 max-w-[290px] sm:max-w-[330px] bg-white text-[#311a0c] p-4 sm:p-5 shadow-2xl border-l-4 border-[#b8884b]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeItem.title}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#b8884b]">
                          {data.highlight_label}
                        </span>
                        <span className="font-serif text-xs italic text-[#b8884b]">
                          {activeNumber}
                        </span>
                      </div>
                      <h4 className="font-serif text-lg font-medium text-[#311a0c] leading-snug">
                        {activeItem.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-[#65564d]">
                        {activeItem.highlight_note}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
