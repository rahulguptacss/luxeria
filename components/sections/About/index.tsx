"use client";

import { motion } from "framer-motion";
import { AboutSectionData } from "../../types";
import LuxuryIcon from "../../ui/LuxuryIcon";
import {
  LUXURY_EASE,
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
} from "../../ui/LuxuryMotion";

export default function About({ data }: { data: AboutSectionData }) {
  return (
    <section
      id={data.id}
      className="bg-white py-16 md:py-24 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Visual Column with Clean Non-Clipping Navy Corner Badge */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="lg:col-span-5 relative pl-3 sm:pl-6 pb-6"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] shadow-[0_20px_50px_rgba(13,37,63,0.1)] bg-stone-100 group">
              <motion.img
                src={data.image}
                alt={data.image_alt}
                initial={{ scale: 1.07 }}
                whileInView={{ scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Deep Midnight Navy Floating Metric Card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: 0.18, ease: LUXURY_EASE }}
              whileHover={{ y: -4 }}
              className="absolute left-0 bottom-0 z-10 bg-[#311a0c] text-white px-5 py-5 sm:px-6 sm:py-6 shadow-2xl w-[156px] sm:w-[172px]"
            >
              <LuxuryIcon
                name={data.badge_icon}
                className="w-5 h-5 text-[#c89858] mb-2.5"
              />
              <div className="font-serif text-3xl sm:text-[34px] font-medium leading-none tracking-tight text-white">
                {data.experience_years}
              </div>
              <p className="mt-2 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] leading-snug text-stone-300">
                {data.experience_text}
              </p>
            </motion.div>
          </motion.div>

          {/* Right Editorial Story Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.09}
            className="lg:col-span-7"
          >
            <motion.div
              variants={fadeUpItem}
              className="flex items-center gap-3.5 mb-3"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b8884b]">
                {data.eyebrow}
              </span>
              <span className="h-px w-10 bg-[#b8884b]/60" />
            </motion.div>

            <motion.h2
              variants={fadeUpItem}
              className="font-serif text-3xl sm:text-[42px] md:text-[46px] font-normal leading-[1.15] text-[#311a0c]"
            >
              <span>{data.title}</span>
              <br />
              <span className="italic text-[#b8884b]">
                {data.title_highlight}
              </span>
            </motion.h2>

            {/* Two-Column Editorial Copy */}
            <motion.div
              variants={fadeUpItem}
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7 text-[13.5px] sm:text-[14px] leading-[1.75] text-[#5c4d44]"
            >
              {data.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Bottom Three Gold-Outlined Highlight Badges */}
            <motion.div
              variants={fadeUpItem}
              className="mt-8 pt-7 border-t border-stone-200/90 grid grid-cols-1 sm:grid-cols-3 gap-5"
            >
              {data.highlights.map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-3.5 group"
                >
                  <div className="w-11 h-11 rounded-full border border-[#b8884b]/45 bg-[#faf7f2] group-hover:bg-[#b8884b] text-[#b8884b] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <LuxuryIcon name={item.icon} className="w-4 h-4" />
                  </div>
                  <span className="text-[13px] font-semibold leading-snug text-[#311a0c]">
                    {item.title}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
