"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { FlagBar } from "./FlagBar";
import { TikTokIcon } from "./TikTokIcon";
import { EASE } from "./motion";
import { Magnetic, ScrollProgress } from "./fx";
import { common, type Lang } from "@/lib/i18n";
import { config } from "@/lib/config";


export function SiteHeader({ lang, path, overlay = false }: { lang: Lang; path: string; overlay?: boolean }) {
  const t = common[lang];
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      {!overlay && (
        <div aria-hidden className="relative overflow-hidden bg-ink" style={{ height: "var(--header-h)" }}>
          <div className="bg-dots-dark absolute inset-0" />
          <div className="absolute -top-20 left-1/2 h-48 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-[#5a1f33]/60 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </div>
      )}
      <div className="fixed inset-x-0 top-0 z-50">
        <FlagBar />
        <div
          className={`relative transition-[background-color,box-shadow,border-color,backdrop-filter] duration-500 ${
            scrolled
              ? "border-b border-gold/15 bg-ink/[0.93] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <header
            className={`mx-auto flex w-full max-w-6xl items-center justify-between px-6 text-white transition-[padding] duration-500 ${
              scrolled ? "py-2.5" : "py-6"
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            >
              <Link href={`/?lang=${lang}`} aria-label="TOGOLOVE" className="group inline-flex items-center gap-3">
                <Image
                  src="/images/logo.png"
                  alt="TOGOLOVE"
                  width={160}
                  height={160}
                  priority
                  className={`w-auto drop-shadow-[0_6px_18px_rgba(201,162,75,0.25)] transition-all duration-500 group-hover:scale-[1.04] group-hover:drop-shadow-[0_8px_26px_rgba(201,162,75,0.5)] ${
                    scrolled ? "h-12 sm:h-14" : "h-16 sm:h-20"
                  }`}
                />
              </Link>
            </motion.div>

            <motion.nav
              className="flex items-center gap-2.5 text-sm min-[400px]:gap-3 sm:gap-5"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } }}
            >
              <motion.a
                variants={navItem}
                href={config.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="text-white/80 transition hover:text-gold"
                whileHover={{ scale: 1.18, rotate: -8 }}
                whileTap={{ scale: 0.92 }}
              >
                <TikTokIcon />
              </motion.a>

              <motion.div
                variants={navItem}
                translate="no"
                className="notranslate relative flex overflow-hidden rounded-full border border-white/25 bg-black/20 text-xs backdrop-blur-sm"
              >
                {(["fr", "en"] as const).map((l) => (
                  <Link
                    key={l}
                    href={`${path}?lang=${l}`}
                    scroll={false}
                    className={`relative px-3 py-1.5 transition-colors duration-300 ${
                      lang === l ? "font-semibold text-ink" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {lang === l && (
                      <motion.span
                        layoutId="lang-pill"
                        className="absolute inset-0 -z-0 bg-gold"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{l.toUpperCase()}</span>
                  </Link>
                ))}
              </motion.div>

              <motion.div variants={navItem} className="hidden sm:block">
                <Link href={`/connexion?lang=${lang}`} className="link-underline text-white/80 transition-colors hover:text-white">
                  {t.login}
                </Link>
              </motion.div>

              <motion.div variants={navItem}>
                <Magnetic strength={0.25}>
                  <Link href={`/inscription?lang=${lang}`} className="btn-gold inline-block rounded-full px-4 py-2 font-semibold sm:px-5">
                    {t.apply}
                  </Link>
                </Magnetic>
              </motion.div>
            </motion.nav>
          </header>
          <ScrollProgress />
        </div>
      </div>
    </>
  );
}

const navItem = {
  hidden: { opacity: 0, y: -12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
