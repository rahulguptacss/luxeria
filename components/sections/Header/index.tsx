"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, Mail, Clock, CalendarCheck } from "lucide-react";
import { HeaderData } from "../../types";
import { scrollToSection } from "../../ui/scrollToSection";
import { ScrollProgressBar, LUXURY_EASE } from "../../ui/LuxuryMotion";

export default function Header({ data }: { data: HeaderData }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>(
    data.links[0]?.href ?? "#hero"
  );

  useEffect(() => {
    const ids = data.links
      .map((l) => (l.href.startsWith("#") ? l.href.slice(1) : ""))
      .filter(Boolean);

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollMarker = window.scrollY + 150;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveHash(`#${ids[i]}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [data.links]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setActiveHash(href);
      setMobileMenuOpen(false);
      scrollToSection(href);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Hospitality Concierge Utility Strip */}
      <div className="hidden md:block bg-[#1c0f08] text-stone-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] tracking-wide">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3 h-3 text-[#c89858]" />
              <span>{data.top_bar.address}</span>
            </span>
            <a
              href={data.top_bar.email_href}
              className="inline-flex items-center gap-1.5 hover:text-[#c89858] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3 h-3 text-[#c89858]" />
              <span>{data.top_bar.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d9ad70] whitespace-nowrap">
              <Clock className="w-3 h-3" />
              <span>{data.top_bar.hours}</span>
            </span>
            <a
              href={data.phone_href}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#c89858] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-[#c89858]" />
              <span>{data.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Luxury Resort Navbar */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_8px_32px_rgba(6,24,44,0.08)] border-b border-stone-200/80"
            : "bg-white border-b border-stone-200/70"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[72px] md:h-[76px] flex items-center justify-between gap-4">
            {/* Brand Logo + Hairline Divider */}
            <div className="flex items-center gap-4 shrink-0">
              <a
                href={data.links[0]?.href ?? "#hero"}
                onClick={(e) =>
                  handleNavClick(e, data.links[0]?.href ?? "#hero")
                }
                className="flex items-center shrink-0"
                aria-label={data.logo_text}
              >
                <img
                  src={data.logo}
                  alt={data.logo_text}
                  className="h-9 sm:h-10 md:h-11 w-auto object-contain"
                />
              </a>
              <span
                className="hidden lg:block h-7 w-px bg-stone-200"
                aria-hidden="true"
              />
            </div>

            {/* Single-Line Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center justify-center gap-5 xl:gap-7"
              aria-label={data.logo_text}
            >
              {data.links.map((link) => {
                const isActive = activeHash === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative py-2 text-[12.5px] xl:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? "text-[#b8884b]"
                        : "text-[#311a0c]/85 hover:text-[#b8884b]"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="luxeria-nav-underline"
                        transition={{ duration: 0.3, ease: LUXURY_EASE }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#b8884b]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Actions: Mobile Quick Call + Luxury Reserve Pill + Hamburger */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={data.phone_href}
                className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-[#311a0c] hover:text-[#b8884b] whitespace-nowrap transition-colors pr-1"
              >
                <Phone className="w-3.5 h-3.5 text-[#b8884b]" />
                <span>{data.phone}</span>
              </a>

              <motion.a
                href={data.cta_href}
                onClick={(e) => handleNavClick(e, data.cta_href)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#311a0c] hover:bg-[#b8884b] text-white px-4 sm:px-5 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors shadow-sm"
              >
                <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
                <span>{data.cta_text}</span>
              </motion.a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={
                  mobileMenuOpen ? data.close_menu_aria : data.mobile_menu_aria
                }
                aria-expanded={mobileMenuOpen}
                className="lg:hidden w-10 h-10 rounded-full border border-stone-200 bg-white text-[#311a0c] hover:border-[#b8884b] hover:text-[#b8884b] flex items-center justify-center transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
        <ScrollProgressBar />
      </div>

      {/* Mobile Drawer — Fixed below main bar so current viewport scroll never jumps */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-[72px] md:top-[112px] bg-white border-b border-stone-200 shadow-2xl z-40"
          >
            <nav className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-1">
              {data.links.map((link) => {
                const isActive = activeHash === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? "bg-[#faf7f2] text-[#b8884b] font-semibold"
                        : "text-[#311a0c] hover:bg-stone-50"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}

              <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500 px-2">
                <span>{data.top_bar.email}</span>
                <a
                  href={data.phone_href}
                  className="font-semibold text-[#311a0c]"
                >
                  {data.phone}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
