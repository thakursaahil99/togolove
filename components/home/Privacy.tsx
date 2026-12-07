"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { EASE, Reveal, Stagger, StaggerItem } from "../motion";
import { AnimatedHeading, Tilt } from "../fx";
import { home, type Lang } from "@/lib/i18n";

export function Privacy({ lang }: { lang: Lang }) {
  const t = home[lang];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const frameY = useTransform(scrollYProgress, [0, 1], ["14px", "-14px"]);

  return (
    <section className="relative overflow-hidden bg-white">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-gold/[0.08] blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-20 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-10 lg:gap-20 lg:py-28">
        <div className="relative px-3 pt-3 sm:px-4 sm:pt-4">
          {/* offset gold frame */}
          <motion.div
            aria-hidden
            className="absolute -bottom-3 left-0 right-6 top-10 rounded-[30px] border border-gold/50 bg-gradient-to-br from-gold/15 via-gold/5 to-transparent sm:right-10 sm:top-12"
            style={{ y: frameY }}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
          />
          <div aria-hidden className="bg-dots absolute -bottom-6 -right-2 h-28 w-28 opacity-70" />
          <div className="relative ml-6 sm:ml-8">
            <Tilt max={6} className="rounded-[28px]">
              <motion.div
                ref={ref}
                className="group relative min-h-[340px] overflow-hidden rounded-[28px] shadow-[0_50px_100px_-45px_rgba(18,9,13,0.7)] md:min-h-[440px]"
                style={{ background: "linear-gradient(135deg,#3b1523,#12090d)" }}
                initial={{ clipPath: "inset(12% 12% 12% 12% round 28px)", opacity: 0 }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.4, ease: EASE }}
              >
                <motion.div className="absolute -inset-y-[10%] inset-x-0" style={{ y: imgY }}>
                  <Image
                    src="/images/privacy.png"
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105"
                  />
                </motion.div>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <motion.span
                  className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-ink/85 px-4 py-2 text-xs tracking-widest text-gold backdrop-blur"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
                >
                  <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
                  {t.privateBadge}
                </motion.span>
              </motion.div>
            </Tilt>
          </div>
        </div>

        <div>
          <AnimatedHeading text={t.privacyTitle} rule="left" className="mb-6 font-display text-3xl sm:text-4xl lg:text-5xl" />
          <Reveal delay={0.1}>
            <p className="mb-8 leading-relaxed text-neutral-700 lg:text-[17px]">{t.privacyText}</p>
          </Reveal>
          <Reveal delay={0.2} y={12}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">{t.neverTitle}</h3>
          </Reveal>
          <Stagger as="ul" stagger={0.08} delay={0.25} className="space-y-2.5">
            {t.nevers.map((n) => (
              <StaggerItem
                as="li"
                from="left"
                key={n}
                className="group flex items-center gap-3 rounded-2xl border border-neutral-200/80 bg-cream/60 px-4 py-3 text-neutral-700 transition-all duration-300 hover:translate-x-1 hover:border-tg-red/30 hover:bg-white hover:shadow-[0_14px_30px_-22px_rgba(210,16,52,0.5)]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-tg-red/10 text-xs text-tg-red transition-transform duration-300 group-hover:rotate-90">
                  ✕
                </span>
                <span className="text-[15px]">{n}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
