"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, Plus, Minus } from "lucide-react";
import { FaqSectionData } from "../../types";
import {
  LUXURY_EASE,
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
} from "../../ui/LuxuryMotion";

export default function Faq({ data }: { data: FaqSectionData }) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id={data.id}
      className="bg-white py-16 md:py-24 border-t border-stone-100 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Suite Bedroom Photo with Warm Gold Corner Bracket + FAQs Badge */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative px-3 sm:px-5 pt-3 pb-6">
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="pointer-events-none absolute top-0 right-1 w-20 sm:w-24 h-20 sm:h-24 border-t-2 border-r-2 border-[#b8884b]/65"
              />

              <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-[2px] shadow-[0_20px_50px_rgba(13,37,63,0.1)] bg-stone-100 group">
                <img
                  src={data.image}
                  alt={data.image_alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.55, delay: 0.2, ease: LUXURY_EASE }}
                whileHover={{ y: -4 }}
                className="absolute left-0 bottom-0 z-10 bg-[#b8884b] text-white px-5 py-5 sm:px-6 sm:py-6 shadow-xl w-[148px] sm:w-[162px]"
              >
                <HelpCircle className="w-5 h-5 text-white/90 mb-2.5" />
                <div className="font-serif text-2xl sm:text-[28px] font-medium leading-none">
                  {data.badge_title}
                </div>
                <p className="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/85">
                  {data.badge_subtitle}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Accordion Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.07}
            className="lg:col-span-7"
          >
            <motion.div
              variants={fadeUpItem}
              className="flex items-center gap-3.5 mb-2.5"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b8884b]">
                {data.eyebrow}
              </span>
              <span className="h-px w-8 bg-[#b8884b]/60" />
            </motion.div>

            <motion.h2
              variants={fadeUpItem}
              className="font-serif text-3xl sm:text-[42px] font-normal leading-tight text-[#311a0c]"
            >
              <span>{data.title}</span>{" "}
              <span className="italic text-[#b8884b]">
                {data.title_highlight}
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUpItem}
              className="mt-2.5 text-[13.5px] sm:text-[14px] text-[#65564d] max-w-xl"
            >
              {data.subtitle}
            </motion.p>

            <div className="mt-7 space-y-3">
              {data.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <motion.div
                    key={item.question}
                    variants={fadeUpItem}
                    className={`border transition-colors ${
                      isOpen
                        ? "border-[#b8884b]/35 bg-[#faf7f2]/60"
                        : "border-stone-200 bg-white hover:border-[#b8884b]/40"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className={`w-full px-5 py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                        isOpen
                          ? "bg-[#b8884b] text-white"
                          : "bg-white text-[#311a0c]"
                      }`}
                    >
                      <span className="text-[14px] sm:text-[15px] font-medium leading-snug">
                        {item.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="shrink-0"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4 text-[#b8884b]" />
                        )}
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: LUXURY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 py-4 text-[13.5px] leading-relaxed text-[#5c4d44]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
