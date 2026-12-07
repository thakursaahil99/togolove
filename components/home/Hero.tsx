"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { EASE } from "../motion";
import { SiteHeader } from "../SiteHeader";
import { Magnetic, useIntroReady } from "../fx";
import { home, type Lang } from "@/lib/i18n";

const lines = ["One Nation.", "One Connection."];

export function Hero({ lang }: { lang: Lang }) {
  const t = home[lang];
  const ready = useIntroReady();
  const state = ready ? "show" : "hidden";
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Mouse parallax (desktop)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });
  const imgX = useTransform(smx, [-1, 1], ["-1.6%", "1.6%"]);
  const imgYm = useTransform(smy, [-1, 1], ["-1.6%", "1.6%"]);
  const dustX = useTransform(smx, [-1, 1], ["3%", "-3%"]);
  const dustY = useTransform(smy, [-1, 1], ["3%", "-3%"]);

  const v = (delay: number, extra: object = {}) => ({
    hidden: { opacity: 0, y: 20, filter: "blur(8px)", ...extra },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease: EASE, delay } },
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden text-white"
      style={{ background: "radial-gradient(circle at 25% 20%, #5a1f33, #12090d 70%)" }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
    >
      <SiteHeader lang={lang} path="/" overlay />

      {/* Background photo: Ken Burns zoom + scroll & mouse parallax */}
      <motion.div aria-hidden className="absolute inset-0" style={{ y: bgY }}>
        <motion.div className="absolute -inset-[3%]" style={{ x: imgX, y: imgYm }}>
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.2, opacity: 0 }}
            animate={ready ? { scale: 1.04, opacity: 1 } : { scale: 1.2, opacity: 0 }}
            transition={{ scale: { duration: 2.8, ease: EASE }, opacity: { duration: 1.4 } }}
          >
            <motion.div
              className="absolute inset-0"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 2.8 }}
            >
              <Image
                src="/images/hero.png"
                alt=""
                fill
                priority
                quality={85}
                sizes="(max-width: 640px) 420vw, (max-width: 1024px) 200vw, 100vw"
                className="object-cover object-[70%_30%] lg:object-[85%_30%]"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Overlays: vertical on mobile for legibility, horizontal like the original on desktop */}
      <div
        aria-hidden
        className="absolute inset-0 lg:hidden"
        style={{ background: "linear-gradient(180deg, rgba(18,9,13,.55) 0%, rgba(18,9,13,.62) 40%, rgba(18,9,13,.88) 100%)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden lg:block"
        style={{ background: "linear-gradient(90deg, rgba(18,9,13,.92) 0%, rgba(18,9,13,.6) 45%, rgba(18,9,13,.12) 100%)" }}
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/60 to-transparent" />
      <div aria-hidden className="grain absolute inset-0" />
      <motion.div aria-hidden className="absolute inset-0" style={{ x: dustX, y: dustY }}>
        <GoldDust />
      </motion.div>
      {/* light sweep */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-gold-light/10 to-transparent"
        initial={{ left: "-40%" }}
        animate={ready ? { left: ["-40%", "140%"] } : {}}
        transition={{ duration: 2.6, ease: "easeInOut", delay: 0.6, repeat: Infinity, repeatDelay: 7 }}
      />

      <motion.div
        className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-6 pb-24 sm:pb-28 lg:min-h-[max(100svh,760px)] lg:pb-32"
        style={{ y: contentY, opacity: contentOpacity, paddingTop: "calc(var(--header-h) + 3rem)" }}
      >
        <motion.div
          className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left lg:max-w-xl"
          initial="hidden"
          animate={state}
        >
          <motion.p
            className="mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase text-gold sm:text-xs"
            variants={{
              hidden: { opacity: 0, letterSpacing: "0.7em" },
              show: { opacity: 1, letterSpacing: "0.35em", transition: { duration: 1.4, ease: EASE, delay: 0.1 } },
            }}
          >
            <span aria-hidden className="hidden h-px w-8 bg-gold/70 lg:inline-block" />
            {t.eyebrow}
          </motion.p>

          <h1 className="font-display text-[2.3rem] leading-[1.08] min-[400px]:text-[2.6rem] sm:text-6xl lg:text-7xl">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  variants={{
                    hidden: { y: "110%", rotate: 3 },
                    show: { y: "0%", rotate: 0, transition: { duration: 1.1, ease: EASE, delay: 0.3 + i * 0.14 } },
                  }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="text-gold-shimmer block italic"
                variants={{
                  hidden: { y: "110%", rotate: 3 },
                  show: { y: "0%", rotate: 0, transition: { duration: 1.1, ease: EASE, delay: 0.58 } },
                }}
              >
                A Lifetime of Love.
              </motion.span>
            </span>
          </h1>

          <motion.span
            aria-hidden
            className="mx-auto mt-5 block h-px w-24 origin-center bg-gradient-to-r from-transparent via-gold to-transparent lg:mx-0 lg:origin-left lg:from-gold"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, ease: EASE, delay: 0.8 } } }}
          />

          <motion.p className="mt-6 text-base leading-relaxed text-white/85 sm:text-lg" variants={v(0.85)}>
            {t.intro}
          </motion.p>

          <motion.div className="mt-10 flex flex-col items-center gap-3 sm:flex-row lg:items-start" variants={v(1.05)}>
            <Magnetic className="w-full sm:w-auto">
              <Link
                href={`/inscription?lang=${lang}`}
                className="btn-gold block w-full animate-glow rounded-full px-9 py-3.5 text-center font-semibold sm:w-auto"
              >
                {t.apply}
              </Link>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Link
                href={`/connexion?lang=${lang}`}
                className="btn-ghost block w-full rounded-full border border-white/40 bg-black/20 px-9 py-3.5 text-center font-semibold text-white backdrop-blur-sm hover:border-gold/70 hover:bg-white/10 sm:w-auto"
              >
                {t.haveAccount}
              </Link>
            </Magnetic>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-2 lg:justify-start"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 1.25 } } }}
          >
            {t.chips.map((c) => (
              <motion.span
                key={c}
                variants={{
                  hidden: { opacity: 0, y: 12, scale: 0.9 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
                }}
                whileHover={{ y: -3, borderColor: "rgba(201,162,75,1)", backgroundColor: "rgba(201,162,75,0.15)" }}
                className="inline-flex cursor-default items-center gap-2 rounded-full border border-gold/40 bg-black/30 px-4 py-1.5 text-xs text-white/90 backdrop-blur-md"
              >
                <span aria-hidden className="h-1 w-1 rounded-full bg-gold shadow-[0_0_6px_#c9a24b]" />
                {c}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Vertical gold rule (desktop) */}
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-[max(1.5rem,calc((100vw-72rem)/2-2rem))] top-[var(--header-h)] hidden w-px origin-top bg-gradient-to-b from-gold/0 via-gold/40 to-gold/0 xl:block"
        initial={{ scaleY: 0 }}
        animate={ready ? { scaleY: 1 } : {}}
        transition={{ duration: 1.8, ease: EASE, delay: 0.4 }}
      />

      {/* Scroll cue (desktop) */}
      <motion.div
        aria-hidden
        className="absolute bottom-36 left-1/2 hidden -translate-x-1/2 lg:block"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2, duration: 1 }}
      >
        <div className="flex h-11 w-7 justify-center rounded-full border border-white/35 pt-2">
          <motion.span
            className="h-2 w-1 rounded-full bg-gold"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/** Soft drifting golden bokeh specks. Deterministic positions to avoid hydration mismatch. */
function GoldDust() {
  const specks = Array.from({ length: 22 }, (_, i) => {
    const r = (n: number) => (Math.sin(i * 999 + n * 77) + 1) / 2;
    return {
      left: `${(r(1) * 100).toFixed(2)}%`,
      top: `${(20 + r(2) * 75).toFixed(2)}%`,
      size: 2 + Math.round(r(3) * 4),
      dur: 7 + r(4) * 8,
      delay: r(5) * 6,
    };
  });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {specks.map((s, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-gold-light"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, boxShadow: "0 0 12px 2px rgba(230,201,122,0.6)" }}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 0.8, 0], y: -120 }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
