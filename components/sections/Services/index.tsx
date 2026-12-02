"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Star, X } from "lucide-react";
import { ServiceItem, ServicesSectionData } from "../../types";
import LuxuryIcon from "../../ui/LuxuryIcon";
import { scrollToSection } from "../../ui/scrollToSection";
import { LUXURY_EASE, VIEWPORT_ONCE } from "../../ui/LuxuryMotion";

type CardVariant = "wide" | "dark" | "framed";

const gridPatterns: { span: string; variant: CardVariant }[] = [
  { span: "lg:col-span-7", variant: "wide" },
  { span: "lg:col-span-5", variant: "dark" },
  { span: "lg:col-span-5", variant: "framed" },
  { span: "lg:col-span-7", variant: "wide" },
];

interface BentoCardProps {
  room: ServiceItem;
  index: number;
  variant: CardVariant;
  priceSuffix: string;
  detailsLabel: string;
  onSelect: () => void;
}

function SuiteBentoCard({
  room,
  index,
  variant,
  priceSuffix,
  detailsLabel,
  onSelect,
}: BentoCardProps) {
  const numLabel = String(index + 1).padStart(2, "0");

  if (variant === "wide") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.5, delay: index * 0.06, ease: LUXURY_EASE }}
        whileHover={{ y: -5 }}
        onClick={onSelect}
        className="relative min-h-[360px] sm:min-h-[420px] overflow-hidden bg-[#1c0f08] shadow-[0_20px_50px_rgba(6,24,44,0.12)] group cursor-pointer"
      >
        <img
          src={room.image}
          alt={room.image_alt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1c0f08]/95 via-[#1c0f08]/40 to-[#1c0f08]/20"
        />

        {/* Top Bar */}
        <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
          <span className="font-serif text-xl sm:text-2xl italic text-[#e3ba7d]">
            {numLabel}
          </span>
          <div className="flex items-center gap-2">
            <span className="bg-white/95 backdrop-blur-md text-[#311a0c] px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm">
              {room.price}
              <span className="ml-1 text-[9.5px] uppercase tracking-wider text-stone-500">
                {priceSuffix}
              </span>
            </span>
          </div>
        </div>

        {/* Bottom Overlay Copy */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-md">
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#e3ba7d]">
              {room.tag}
            </span>
            <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-white">
              {room.title}
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-stone-200/90">
              {room.specs.map((spec) => (
                <span key={spec.label} className="inline-flex items-center gap-1.5">
                  <LuxuryIcon name={spec.icon} className="w-3.5 h-3.5 text-[#e3ba7d]" />
                  <span>{spec.label}</span>
                </span>
              ))}
            </div>
          </div>

          <span className="w-11 h-11 rounded-full border border-[#e3ba7d]/60 bg-white/10 group-hover:bg-[#b8884b] group-hover:border-[#b8884b] backdrop-blur-xs text-white flex items-center justify-center shrink-0 transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </motion.article>
    );
  }

  const isDark = variant === "dark";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.5, delay: index * 0.06, ease: LUXURY_EASE }}
      whileHover={{ y: -5 }}
      onClick={onSelect}
      className={`min-h-[360px] sm:min-h-[420px] flex flex-col justify-between p-5 sm:p-7 group cursor-pointer transition-all ${
        isDark
          ? "bg-[#1c0f08] text-white shadow-[0_20px_50px_rgba(6,24,44,0.14)]"
          : "bg-white text-[#311a0c] border border-[#b8884b]/35 shadow-[0_14px_38px_rgba(13,37,63,0.06)] hover:border-[#b8884b]"
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="font-serif text-xl italic text-[#b8884b]">
            {numLabel}
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
              isDark ? "text-[#e3ba7d]" : "text-[#b8884b]"
            }`}
          >
            {room.tag}
          </span>
        </div>

        <div className="relative aspect-[16/9.5] w-full overflow-hidden bg-stone-800">
          <img
            src={room.image}
            alt={room.image_alt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-white/95 text-[#311a0c] px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-sm">
            <Star className="w-3 h-3 fill-[#b8884b] text-[#b8884b]" />
            {room.rating}
          </span>
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-2xl font-normal">{room.title}</h3>
          <div className="text-right shrink-0">
            <span
              className={`font-serif text-xl font-medium ${
                isDark ? "text-[#e3ba7d]" : "text-[#b8884b]"
              }`}
            >
              {room.price}
            </span>
            <span
              className={`ml-1 text-[9.5px] font-semibold uppercase tracking-wider ${
                isDark ? "text-stone-400" : "text-stone-400"
              }`}
            >
              {priceSuffix}
            </span>
          </div>
        </div>
      </div>

      <div
        className={`mt-5 pt-4 border-t flex items-center justify-between gap-3 ${
          isDark ? "border-white/10" : "border-stone-100"
        }`}
      >
        <div
          className={`flex items-center gap-3 text-xs ${
            isDark ? "text-stone-300" : "text-[#65564d]"
          }`}
        >
          {room.specs.slice(0, 2).map((spec) => (
            <span key={spec.label} className="inline-flex items-center gap-1.5">
              <LuxuryIcon name={spec.icon} className="w-3.5 h-3.5 text-[#b8884b]" />
              <span>{spec.label}</span>
            </span>
          ))}
        </div>

        <span
          className={`inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] group-hover:translate-x-0.5 transition-transform ${
            isDark ? "text-[#e3ba7d]" : "text-[#311a0c]"
          }`}
        >
          <span>{detailsLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </motion.article>
  );
}

export default function Services({ data }: { data: ServicesSectionData }) {
  const [activeFilter, setActiveFilter] = useState<string>(
    data.all_filter_label
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [modalRoom, setModalRoom] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalRoom(null);
    };
    if (modalRoom) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [modalRoom]);

  const filteredItems =
    activeFilter === data.all_filter_label
      ? data.items
      : data.items.filter((item) => item.category === activeFilter);

  return (
    <section
      id={data.id}
      className="bg-[#faf7f2] py-16 md:py-24 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3.5 mb-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b8884b]">
                {data.eyebrow}
              </span>
              <span className="h-px w-8 bg-[#b8884b]/60" />
            </div>
            <h2 className="font-serif text-3xl sm:text-[42px] md:text-[46px] font-normal leading-tight text-[#311a0c]">
              <span>{data.title}</span>{" "}
              <span className="italic text-[#b8884b]">
                {data.title_highlight}
              </span>
            </h2>
            <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#65564d]">
              {data.subtitle}
            </p>
          </div>

          {/* Mobile Luxury Category Dropdown */}
          <div className="sm:hidden relative w-full">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-label={data.eyebrow}
              className="w-full px-5 py-3.5 rounded-full bg-white border border-[#b8884b]/40 shadow-xs flex items-center justify-between text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#311a0c] cursor-pointer"
            >
              <span>{activeFilter}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#b8884b] transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                  className="absolute left-0 right-0 mt-2 z-30 bg-white border border-[#b8884b]/35 rounded-2xl shadow-xl overflow-hidden py-1.5"
                >
                  {data.filters.map((filter) => {
                    const isSelected = activeFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => {
                          setActiveFilter(filter);
                          setDropdownOpen(false);
                        }}
                        className={`w-full px-5 py-3 text-left text-[11.5px] font-semibold uppercase tracking-[0.12em] flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#311a0c] text-white"
                            : "text-[#311a0c] hover:bg-[#faf7f2] hover:text-[#b8884b]"
                        }`}
                      >
                        <span>{filter}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#e3ba7d]" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Tablet/Desktop Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={data.eyebrow}
            className="hidden sm:inline-flex items-center gap-1.5 bg-white p-1.5 rounded-full border border-stone-200/90 shadow-xs self-start lg:self-auto"
          >
            {data.filters.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? "text-white"
                      : "text-[#311a0c]/75 hover:text-[#b8884b]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="luxeria-room-filter"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#311a0c] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Col Bento Residences Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {filteredItems.map((room, idx) => {
            const pattern =
              filteredItems.length <= 2
                ? { span: "lg:col-span-6", variant: idx === 0 ? ("dark" as const) : ("framed" as const) }
                : gridPatterns[idx % gridPatterns.length];

            return (
              <div key={room.id} className={pattern.span}>
                <SuiteBentoCard
                  room={room}
                  index={idx}
                  variant={pattern.variant}
                  priceSuffix={data.price_suffix}
                  detailsLabel={data.view_details_text}
                  onSelect={() => setModalRoom(room)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Quick-View Residence Modal */}
      <AnimatePresence>
        {modalRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalRoom(null)}
            className="fixed inset-0 z-50 bg-[#1c0f08]/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white border border-[#b8884b]/35 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setModalRoom(null)}
                aria-label={data.close_modal_aria}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 border border-stone-200 text-[#311a0c] hover:border-[#b8884b] hover:text-[#b8884b] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-6 aspect-[4/3] md:aspect-auto bg-stone-100">
                <img
                  src={modalRoom.image}
                  alt={modalRoom.image_alt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#b8884b]">
                    {modalRoom.tag}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-normal text-[#311a0c]">
                    {modalRoom.title}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="font-serif text-2xl font-medium text-[#b8884b]">
                      {modalRoom.price}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                      {data.price_suffix}
                    </span>
                  </div>

                  <p className="mt-4 text-[13.5px] leading-relaxed text-[#65564d]">
                    {modalRoom.description}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 pt-4 border-t border-stone-100">
                    {modalRoom.specs.map((spec) => (
                      <div key={spec.label} className="bg-[#faf7f2] p-2.5">
                        <LuxuryIcon
                          name={spec.icon}
                          className="w-3.5 h-3.5 text-[#b8884b] mb-1"
                        />
                        <span className="block text-[11px] font-medium text-[#311a0c] truncate">
                          {spec.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b8884b] mb-2">
                      {data.included_label}
                    </p>
                    <ul className="space-y-1.5">
                      {modalRoom.perks.map((perk) => (
                        <li
                          key={perk}
                          className="flex items-center gap-2 text-xs text-[#311a0c]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#b8884b] shrink-0" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a
                  href={data.book_cta_href}
                  onClick={(e) => {
                    e.preventDefault();
                    setModalRoom(null);
                    scrollToSection(data.book_cta_href);
                  }}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#311a0c] hover:bg-[#b8884b] text-white px-6 py-3.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <span>{data.book_cta_text}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
