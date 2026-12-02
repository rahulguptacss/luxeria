"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { ContactSectionData } from "../../types";
import {
  LUXURY_EASE,
  VIEWPORT_ONCE,
  staggerContainer,
  fadeUpItem,
} from "../../ui/LuxuryMotion";

export default function Contact({ data }: { data: ContactSectionData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const infoItems = [
    {
      icon: MapPin,
      title: data.info.address_title,
      value: data.info.address,
      href: undefined,
    },
    {
      icon: Phone,
      title: data.info.phone_title,
      value: data.info.phone,
      href: data.info.phone_href,
    },
    {
      icon: Mail,
      title: data.info.email_title,
      value: data.info.email,
      href: data.info.email_href,
    },
    {
      icon: Clock,
      title: data.info.hours_title,
      value: data.info.hours,
      href: undefined,
    },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(data.form.error_required);
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 350);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setError("");
    setSubmitted(false);
  };

  return (
    <section
      id={data.id}
      className="bg-[#faf7f2]/55 py-16 md:py-24 border-t border-stone-100 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Contact Info Column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.07}
            className="lg:col-span-5"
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
              className="mt-3 text-[13.5px] sm:text-[14px] leading-relaxed text-[#65564d]"
            >
              {data.subtitle}
            </motion.p>

            <div className="mt-8 divide-y divide-stone-200/80 border-t border-stone-200/80">
              {infoItems.map((row) => {
                const Icon = row.icon;
                return (
                  <motion.div
                    key={row.title}
                    variants={fadeUpItem}
                    whileHover={{ x: 4 }}
                    className="py-4 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-[2px] bg-white border border-[#b8884b]/30 flex items-center justify-center shrink-0 text-[#b8884b] shadow-2xs">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11.5px] font-semibold text-[#311a0c]">
                        {row.title}
                      </p>
                      {row.href ? (
                        <a
                          href={row.href}
                          className="text-[13px] text-[#65564d] hover:text-[#b8884b] transition-colors"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <p className="text-[13px] text-[#65564d]">
                          {row.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Double-Framed Message Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, delay: 0.1, ease: LUXURY_EASE }}
            className="lg:col-span-7"
          >
            <div className="bg-white border border-[#b8884b]/40 p-2.5 sm:p-4 shadow-[0_16px_45px_rgba(13,37,63,0.06)]">
              <div className="border border-[#b8884b]/20 p-6 sm:p-9">
                {submitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="w-12 h-12 text-[#b8884b] mx-auto mb-4" />
                    <h3 className="font-serif text-2xl font-normal text-[#311a0c]">
                      {data.form.success_title}
                    </h3>
                    <p className="mt-2 text-sm text-[#65564d] max-w-md mx-auto">
                      {data.form.success_message}
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 px-6 py-3 bg-[#311a0c] hover:bg-[#b8884b] text-white text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                    >
                      {data.form.reset_button}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h3 className="font-serif text-2xl sm:text-[28px] font-normal text-[#311a0c]">
                      {data.form.form_title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[#65564d]">
                      {data.form.form_subtitle}
                    </p>

                    <div className="mt-7 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={data.form.name_placeholder}
                          aria-label={data.form.name_placeholder}
                          className="w-full py-3 bg-transparent border-b border-stone-200 focus:border-[#b8884b] focus:outline-none text-sm text-[#311a0c] placeholder:text-stone-400 transition-colors"
                        />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={data.form.email_placeholder}
                          aria-label={data.form.email_placeholder}
                          className="w-full py-3 bg-transparent border-b border-stone-200 focus:border-[#b8884b] focus:outline-none text-sm text-[#311a0c] placeholder:text-stone-400 transition-colors"
                        />
                      </div>

                      <input
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/[^0-9]/g, ""))
                        }
                        placeholder={data.form.phone_placeholder}
                        aria-label={data.form.phone_placeholder}
                        className="w-full py-3 bg-transparent border-b border-stone-200 focus:border-[#b8884b] focus:outline-none text-sm text-[#311a0c] placeholder:text-stone-400 transition-colors"
                      />

                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={data.form.message_placeholder}
                        aria-label={data.form.message_placeholder}
                        className="w-full py-3 bg-transparent border-b border-stone-200 focus:border-[#b8884b] focus:outline-none text-sm text-[#311a0c] placeholder:text-stone-400 resize-none transition-colors"
                      />

                      {error && (
                        <p className="text-xs font-medium text-red-600">
                          {error}
                        </p>
                      )}

                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full bg-[#b8884b] hover:bg-[#966b35] disabled:opacity-60 text-white py-3.5 px-6 text-[11px] font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span>
                          {loading
                            ? data.form.submit_loading
                            : data.form.submit_button}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
