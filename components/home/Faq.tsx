"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EASE, Stagger, StaggerItem } from "../motion";
import { AnimatedHeading } from "../fx";
import { Ornament } from "../decor";
import { home, type Lang } from "@/lib/i18n";

export function Faq({ lang }: { lang: Lang }) {
  const t = home[lang];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-cream">
      <div aria-hidden className="bg-dots absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-28">
        <div className="text-center lg:sticky lg:top-32 lg:self-start lg:text-left">
          <Ornament className="mb-5 lg:justify-start" />
          <AnimatedHeading text={t.faqTitle} rule="none" className="font-display text-3xl sm:text-4xl lg:text-5xl" />
          <motion.div
            aria-hidden
            className="mt-8 hidden font-display text-[140px] leading-none lg:block"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
          >
            <span className="text-outline-gold">?</span>
          </motion.div>
        </div>

        <Stagger stagger={0.1} className="space-y-3">
          {t.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <StaggerItem
                key={f.q}
                className={`relative overflow-hidden rounded-[22px] border bg-white transition-[border-color,box-shadow] duration-500 ${
                  isOpen
                    ? "border-gold/70 shadow-[0_25px_60px_-35px_rgba(201,162,75,0.75)]"
                    : "border-gold/25 hover:border-gold/60 hover:shadow-[0_14px_40px_-30px_rgba(201,162,75,0.6)]"
                }`}
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-[3px] origin-top bg-gradient-to-b from-gold-light via-gold to-[#a8832f]"
                  animate={{ scaleY: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center gap-4 p-5 text-left sm:p-6"
                >
                  <span aria-hidden className={`font-display text-lg transition-colors duration-300 ${isOpen ? "text-gold" : "text-gold/40"}`}>
                    0{i + 1}
                  </span>
                  <span className="flex-1 text-[15px] font-semibold sm:text-base">{f.q}</span>
                  <motion.span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-2xl leading-none transition-colors duration-300 ${
                      isOpen ? "bg-gold text-ink" : "bg-gold/10 text-gold"
                    }`}
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <motion.p
                        initial={{ y: -8 }}
                        animate={{ y: 0 }}
                        exit={{ y: -8 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="px-5 pb-6 pl-[3.6rem] text-sm leading-relaxed text-neutral-600 sm:px-6 sm:pl-[4.1rem]"
                      >
                        {f.a}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
