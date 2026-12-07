"use client";

import { motion } from "motion/react";
import { CountUp, EASE, Reveal, Stagger, StaggerItem } from "../motion";
import { AnimatedHeading, Tilt } from "../fx";
import { Corners, Ornament } from "../decor";
import { formatAmount, home, type Lang } from "@/lib/i18n";
import { config } from "@/lib/config";

export function Requirements({ lang }: { lang: Lang }) {
  const t = home[lang];
  return (
    <section className="grain relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="bg-dots-dark absolute inset-0" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#5a1f33]/60 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-10 lg:gap-16 lg:py-28">
        <div>
          <AnimatedHeading text={t.reqTitle} rule="left" className="mb-8 font-display text-3xl sm:text-4xl lg:text-5xl" />
          <Stagger as="ul" stagger={0.1} className="divide-y divide-white/10 border-y border-white/10">
            {t.reqs.map((r, i) => (
              <StaggerItem as="li" from="left" key={r} className="group flex items-center gap-4 py-4 text-white/85">
                <motion.span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/[0.06] text-sm text-gold transition-all duration-500 group-hover:rotate-90 group-hover:border-gold group-hover:bg-gold group-hover:text-ink"
                  variants={{ hidden: { rotate: -180, scale: 0 }, show: { rotate: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}
                >
                  ✦
                </motion.span>
                <span className="flex-1 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">{r}</span>
                <span aria-hidden className="hidden font-display text-sm text-gold/40 sm:block">0{i + 1}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.4} y={10}>
            <a
              href={config.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold underline underline-offset-4 transition-colors hover:text-gold-light"
            >
              {t.followTiktok}
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={40}>
          <div className="relative">
            {/* offset frame */}
            <div aria-hidden className="absolute -inset-3 rounded-[34px] border border-gold/15 sm:-inset-4" />
            <Tilt
              max={7}
              glare="rgba(244,220,154,0.16)"
              className="gold-border-spin overflow-hidden rounded-[28px] px-6 py-12 text-center shadow-[0_40px_100px_-40px_rgba(201,162,75,0.5)] sm:px-10 sm:py-14"
              style={{ background: "radial-gradient(120% 80% at 50% 0%, #3b1523 0%, #2a1320 35%, #12090d 100%)" }}
            >
              <Corners />
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/10 to-transparent"
                animate={{ left: ["-50%", "150%"] }}
                transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
              />
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">{t.feeLabel}</p>
              <Ornament className="mt-5" />
              <p className="text-gold-grad mt-4 font-display text-6xl tabular-nums sm:text-7xl" style={{ transform: "translateZ(40px)" }}>
                <CountUp to={config.feeAmount} format={(n) => formatAmount(n, lang)} />
              </p>
              <p className="mt-1 text-lg tracking-[0.3em] text-gold">FCFA</p>
              <p className="mt-3 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1 text-sm text-white/80">{t.feeOnce}</p>
              <motion.div
                className="mx-auto my-7 h-px w-20 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE, delay: 0.5 }}
              />
              <p className="mx-auto max-w-sm text-sm leading-relaxed text-white/70">{t.feeNote}</p>
            </Tilt>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
