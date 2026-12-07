"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { EASE } from "../motion";
import { Magnetic } from "../fx";
import { Corners, Ornament } from "../decor";
import { home, type Lang } from "@/lib/i18n";

export function Cta({ lang }: { lang: Lang }) {
  const t = home[lang];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.02, 1.1]);
  const words = t.ctaTitle.split(" ");

  return (
    <section
      ref={ref}
      className="relative overflow-hidden text-center text-white"
      style={{ background: "linear-gradient(135deg,#5a1f33,#12090d)" }}
    >
      <motion.div aria-hidden className="absolute -inset-y-[18%] inset-x-0" style={{ y, scale }}>
        <Image src="/images/cta.png" alt="" fill quality={85} sizes="(max-width: 640px) 250vw, (max-width: 1024px) 150vw, 100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(rgba(18,9,13,.5), rgba(18,9,13,.8))" }} />
      <div aria-hidden className="grain absolute inset-0" />
      <Hearts />

      <div aria-hidden className="pointer-events-none absolute inset-4 rounded-[28px] border border-gold/25 sm:inset-8"><Corners className="border-gold" size="h-6 w-6" /></div>
      <div className="relative mx-auto max-w-3xl px-8 py-28 sm:py-36 lg:py-40">
        <Ornament className="mb-6" />
        <motion.h2
          className="font-display text-3xl sm:text-5xl lg:text-6xl"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
              <motion.span
                className="inline-block"
                variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.9, ease: EASE } } }}
              >
                {w}
                {i < words.length - 1 ? "\u00a0" : ""}
              </motion.span>
            </span>
          ))}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
        >
          <Magnetic className="mt-10">
            <Link href={`/inscription?lang=${lang}`} className="btn-gold inline-block animate-glow rounded-full px-10 py-4 font-semibold">
              {t.ctaButton}
            </Link>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}

/** Gentle rising gold sparkles. */
function Hearts() {
  const items = Array.from({ length: 14 }, (_, i) => {
    const r = (n: number) => (Math.sin(i * 431 + n * 59) + 1) / 2;
    return { left: `${(r(1) * 100).toFixed(2)}%`, size: 3 + Math.round(r(2) * 4), dur: 8 + r(3) * 7, delay: r(4) * 8 };
  });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((s, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 rounded-full bg-gold-light"
          style={{ left: s.left, width: s.size, height: s.size, boxShadow: "0 0 14px 3px rgba(230,201,122,0.55)" }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -420, opacity: [0, 0.9, 0] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
