"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { FooterData, LinkType } from "../../types";
import { scrollToSection } from "../../ui/scrollToSection";
import {
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
} from "../../ui/LuxuryMotion";

function renderSocialIcon(name: string) {
  switch (name.toLowerCase()) {
    case "facebook":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V12H8v3h2v6h3v-6h2.3l.7-3H13v-2.2c0-.4.2-.8.5-.8z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          className="w-4 h-4 fill-none stroke-current"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    default:
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

interface FooterProps {
  data: FooterData;
  menuLinks: LinkType[];
}

export default function Footer({ data, menuLinks }: FooterProps) {
  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToSection(href);
    }
  };

  return (
    <footer className="relative bg-[#1c0f08] text-white pt-14 pb-8 border-t border-[#b8884b]/25 overflow-hidden">
      {/* Subtle Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[220px] rounded-full bg-[#b8884b]/10 blur-3xl"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        custom={0.08}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Top Luxury Sanctuary Banner */}
        <motion.div
          variants={fadeUpItem}
          className="pb-12 mb-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-7 bg-[#e3ba7d]/70" />
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#e3ba7d]">
                {data.banner.eyebrow}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-white">
              <span>{data.banner.title}</span>{" "}
              <span className="italic text-[#e3ba7d]">
                {data.banner.title_highlight}
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <motion.a
              href={data.banner.whatsapp_href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 border border-emerald-400/35 bg-emerald-500/10 hover:bg-emerald-500/20 hover:border-emerald-400/70 text-white px-5 py-3 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <svg
                className="w-4 h-4 fill-emerald-400 shrink-0"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12.03 2a9.95 9.95 0 0 0-8.44 15.22L2 22l4.94-1.56A9.95 9.95 0 1 0 12.03 2Zm5.8 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.21-4.96-4.4-.14-.2-1.18-1.57-1.18-3s.75-2.12 1.01-2.41c.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.25.6.85 2.08.92 2.23.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.48.13.66-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.74.82 2.04.97.3.15.5.22.57.34.07.13.07.72-.17 1.4Z" />
              </svg>
              <span>{data.banner.whatsapp_text}</span>
            </motion.a>

            <motion.a
              href={data.banner.cta_href}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => handleAnchor(e, data.banner.cta_href)}
              className="inline-flex items-center gap-2.5 bg-[#b8884b] hover:bg-[#cc9d5d] text-white px-6 py-3 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors shadow-lg"
            >
              <span>{data.banner.cta_text}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </motion.div>

        {/* Main 3-Zone Architectural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand Emblem, Description & Heritage Badges */}
          <motion.div variants={fadeUpItem} className="lg:col-span-4">
            <a
              href={menuLinks[0]?.href ?? "#hero"}
              onClick={(e) =>
                handleAnchor(e, menuLinks[0]?.href ?? "#hero")
              }
              className="inline-block bg-white px-4 py-2.5 rounded-xl mb-5 shadow-md"
              aria-label={data.logo_text}
            >
              <img
                src={data.logo}
                alt={data.logo_text}
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </a>

            <p className="text-[13px] leading-relaxed text-stone-300/90 max-w-xs">
              {data.description}
            </p>
          </motion.div>

          {/* Col 2: Quick Links — Mirroring Exact Header Menu Items */}
          <motion.div variants={fadeUpItem} className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e3ba7d] mb-2">
              {data.quick_links_title}
            </h3>
            <span className="block w-8 h-[1.5px] bg-[#e3ba7d]/50 mb-5" />
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-x-6 gap-y-3 text-[13px] text-stone-300">
              {menuLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    className="group inline-flex items-center gap-2 hover:text-[#e3ba7d] transition-colors whitespace-nowrap"
                  >
                    <span className="text-[#e3ba7d] text-[10px]">&rsaquo;</span>
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Col 3: Concierge Contact Info + Phone + Socials */}
          <motion.div variants={fadeUpItem} className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e3ba7d] mb-2">
              {data.contact_title}
            </h3>
            <span className="block w-8 h-[1.5px] bg-[#e3ba7d]/50 mb-5" />

            <ul className="space-y-3.5 text-[13px] text-stone-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#e3ba7d] shrink-0 mt-0.5" />
                <span>{data.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#e3ba7d] shrink-0" />
                <a
                  href={data.phone_href}
                  className="font-semibold text-white hover:text-[#e3ba7d] transition-colors"
                >
                  {data.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#e3ba7d] shrink-0" />
                <a
                  href={data.email_href}
                  className="hover:text-[#e3ba7d] transition-colors"
                >
                  {data.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2.5">
              {data.socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-[#b8884b] hover:border-[#b8884b] text-stone-200 hover:text-white flex items-center justify-center transition-colors"
                >
                  {renderSocialIcon(social.name)}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Centered Copyright Bar */}
        <motion.div
          variants={fadeUpItem}
          className="pt-6 text-center text-[12px] text-stone-400"
        >
          <p>{data.copyright}</p>
        </motion.div>
      </motion.div>
    </footer>
  );
}
