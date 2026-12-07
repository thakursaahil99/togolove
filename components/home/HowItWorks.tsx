"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Stagger, StaggerItem } from "../motion";
import { AnimatedHeading } from "../fx";
import { Ornament } from "../decor";
import { home, type Lang } from "@/lib/i18n";

export function HowItWorks({ lang }: { lang: Lang }) {
  const t = home[lang];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section className="relative overflow-hidden bg-cream">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:py-28">
        <Ornament className="mb-5" />
        <AnimatedHeading text={t.howTitle} rule="none" className="mb-14 text-center font-display text-3xl sm:text-4xl lg:text-5xl" />
        <div ref={ref} className="relative">
          <div aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[3.6rem] hidden h-px bg-gold/20 lg:block">
            <motion.div className="h-full origin-left bg-gradient-to-r from-gold/60 via-gold to-gold-light shadow-[0_0_8px_rgba(201,162,75,0.7)]" style={{ scaleX: fill }} />
          </div>
          <Stagger stagger={0.16} className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {t.steps.map((s, i) => (
              <StaggerItem
                key={s.t}
                className="group relative overflow-hidden rounded-[28px] border border-gold/20 bg-white/60 px-6 pb-8 pt-6 text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:bg-white hover:shadow-[0_35px_70px_-40px_rgba(201,162,75,0.7)]"
              >
                <span aria-hidden className="text-outline-gold pointer-events-none absolute -bottom-6 -right-1 font-display text-[110px] leading-none opacity-60 transition-all duration-700 group-hover:-translate-y-2 group-hover:opacity-100">
                  {i + 1}
                </span>
                <motion.div
                  className="gold-border-spin relative mx-auto mb-6 mt-2 flex h-14 w-14 items-center justify-center rounded-full bg-white font-display text-2xl text-gold shadow-[0_10px_30px_-12px_rgba(201,162,75,0.6)] transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-ink"
                  variants={{
                    hidden: { scale: 0.4, opacity: 0, rotate: -90 },
                    show: { scale: 1, opacity: 1, rotate: 0, transition: { type: "spring", stiffness: 220, damping: 16 } },
                  }}
                >
                  {i + 1}
                </motion.div>
                <h3 className="relative mb-2 font-display text-xl">{s.t}</h3>
                <p className="relative text-sm leading-relaxed text-neutral-600">{s.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
