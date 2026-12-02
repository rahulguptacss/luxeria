"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { TestimonialsSectionData } from "../../types";
import { LUXURY_EASE, VIEWPORT_ONCE } from "../../ui/LuxuryMotion";

export default function Testimonials({
  data,
}: {
  data: TestimonialsSectionData;
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const items = data.items;
  const total = items.length;
  const current = items[index] ?? items[0];
  const autoplayMs = data.autoplay_ms;

  useEffect(() => {
    if (paused || total <= 1 || autoplayMs <= 0) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
    }, autoplayMs);
    return () => window.clearInterval(timer);
  }, [paused, total, autoplayMs, index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id={data.id}
      className="bg-white py-16 md:py-24 border-t border-stone-100 overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="text-center mb-10 md:mb-12"
        >
          <div className="flex items-center justify-center gap-3.5 mb-3">
            <span className="h-px w-8 bg-[#b8884b]/60" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b8884b]">
              {data.eyebrow}
            </span>
            <span className="h-px w-8 bg-[#b8884b]/60" />
          </div>
          <h2 className="font-serif text-3xl sm:text-[42px] font-normal text-[#311a0c]">
            <span>{data.title}</span>{" "}
            <span className="italic text-[#b8884b]">
              {data.title_highlight}
            </span>
          </h2>
        </motion.div>

        {/* Centered Editorial Quote Auto-Carousel (Pauses cleanly on hover) */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative px-2 sm:px-14"
        >
          <motion.button
            type="button"
            onClick={handlePrev}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label={data.prev_aria}
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-stone-200 bg-white text-[#311a0c] hover:border-[#b8884b] hover:text-[#b8884b] items-center justify-center transition-colors shadow-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </motion.button>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, x: direction * 24, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction * -24, scale: 0.98 }}
              transition={{ duration: 0.38, ease: LUXURY_EASE }}
              className="relative text-center max-w-2xl mx-auto"
            >
              {/* Soft Decorative Quotation Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none font-serif text-[120px] sm:text-[150px] leading-none text-[#b8884b]/10 absolute left-1/2 top-14 -translate-x-1/2"
              >
                &ldquo;&rdquo;
              </div>

              <div className="relative z-10">
                <div className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-[#faf7f2] shadow-md mx-auto bg-stone-100">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="mt-4 font-serif text-lg font-medium text-[#311a0c]">
                  {current.name}
                </h3>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#b8884b]">
                  {current.role}
                </p>

                <blockquote className="mt-6 font-serif text-lg sm:text-xl md:text-[23px] leading-[1.65] text-[#311a0c]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-6 flex items-center justify-center gap-1.5">
                  {Array.from({ length: current.rating }).map((_, starIdx) => (
                    <motion.span
                      key={starIdx}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: 0.08 + starIdx * 0.05 }}
                    >
                      <Star className="w-4 h-4 fill-[#b8884b] text-[#b8884b]" />
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleNext}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            aria-label={data.next_aria}
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-stone-200 bg-white text-[#311a0c] hover:border-[#b8884b] hover:text-[#b8884b] items-center justify-center transition-colors shadow-xs cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Bottom Mobile Arrows + Animated Progress Pagination Dots + Slide Index */}
        <div className="mt-8 flex items-center justify-between sm:justify-center relative max-w-2xl mx-auto">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={data.prev_aria}
            className="sm:hidden w-9 h-9 rounded-full border border-stone-200 bg-white text-[#311a0c] hover:border-[#b8884b] hover:text-[#b8884b] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {items.map((item, idx) => {
              const isActive = idx === index;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setDirection(idx > index ? 1 : -1);
                    setIndex(idx);
                  }}
                  aria-label={item.name}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all cursor-pointer ${
                    isActive
                      ? "w-8 bg-stone-200"
                      : "w-1.5 bg-stone-300 hover:bg-[#b8884b]/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={`${index}-${paused ? "p" : "r"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.45 : 1 }}
                      transition={{
                        duration: paused ? 0.2 : autoplayMs / 1000,
                        ease: "linear",
                      }}
                      className="absolute inset-0 origin-left bg-[#b8884b]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label={data.next_aria}
            className="sm:hidden w-9 h-9 rounded-full border border-stone-200 bg-white text-[#311a0c] hover:border-[#b8884b] hover:text-[#b8884b] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>

          <span className="hidden sm:block sm:absolute sm:right-0 text-xs font-medium tracking-wider text-stone-400">
            {index + 1}/{total}
          </span>
        </div>
      </div>
    </section>
  );
}
