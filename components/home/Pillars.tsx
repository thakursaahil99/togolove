"use client";

import { motion } from "motion/react";
import { EASE, Stagger, StaggerItem } from "../motion";
import { Tilt } from "../fx";
import { PillarIcons } from "../decor";
import { home, type Lang } from "@/lib/i18n";

export function Pillars({ lang }: { lang: Lang }) {
  const t = home[lang];
  return (
    <section className="relative bg-cream">
      <div aria-hidden className="bg-dots absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_40%,transparent)]" />
      <Stagger
        stagger={0.14}
        amount={0.15}
        className="relative z-10 mx-auto grid w-full max-w-6xl gap-5 px-5 pb-16 pt-14 sm:px-6 sm:pt-16 md:grid-cols-3 md:gap-4 lg:gap-6 lg:pb-20 lg:pt-20"
      >
        {t.pillars.map((p, i) => (
          <StaggerItem key={p.t} className="h-full">
            <Tilt max={6} glare="rgba(201,162,75,0.12)" className="group rounded-[28px]">
              <div className="relative flex h-full flex-col items-center overflow-hidden rounded-[28px] border border-gold/25 bg-white/95 px-6 pb-8 pt-9 text-center shadow-[0_30px_70px_-40px_rgba(18,9,13,0.45)] backdrop-blur transition-[border-color,box-shadow] duration-500 group-hover:border-gold/60 group-hover:shadow-[0_40px_80px_-40px_rgba(201,162,75,0.55)] md:px-5 lg:px-8">
                <span aria-hidden className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
                <span aria-hidden className="text-outline-gold pointer-events-none absolute -right-2 -top-4 font-display text-[88px] leading-none transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-110">
                  0{i + 1}
                </span>
                <motion.div
                  className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2a1320] to-ink text-gold shadow-[0_14px_30px_-14px_rgba(18,9,13,0.8)] ring-1 ring-gold/30 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                  variants={{ hidden: { scale: 0.5, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 240, damping: 16, delay: 0.15 } } }}
                >
                  {PillarIcons[i]}
                </motion.div>
                <h3 className="relative mb-3 font-display text-2xl">{p.t}</h3>
                <motion.span
                  aria-hidden
                  className="mb-4 block h-px w-10 origin-center bg-gold transition-all duration-500 group-hover:w-20"
                  variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE, delay: 0.3 } } }}
                />
                <p className="relative text-sm leading-relaxed text-neutral-600">{p.d}</p>
              </div>
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
