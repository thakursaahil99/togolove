"use client";

import { motion } from "motion/react";
import { EASE } from "./motion";

/** ── ✦ ── gold ornament divider */
export function Ornament({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <motion.div
      aria-hidden
      className={`flex items-center justify-center gap-3 ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.8 }}
    >
      <motion.span
        className={`h-px w-10 origin-right bg-gradient-to-l ${light ? "from-gold" : "from-gold"} to-transparent sm:w-14`}
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } } }}
      />
      <motion.span
        className="text-[10px] text-gold"
        variants={{ hidden: { scale: 0, rotate: -180 }, show: { scale: 1, rotate: 0, transition: { duration: 0.9, ease: EASE, delay: 0.2 } } }}
      >
        ✦
      </motion.span>
      <motion.span
        className="h-px w-10 origin-left bg-gradient-to-r from-gold to-transparent sm:w-14"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } } }}
      />
    </motion.div>
  );
}

/** Decorative corner brackets for luxury frames */
export function Corners({ className = "border-gold/70", size = "h-5 w-5" }: { className?: string; size?: string }) {
  const base = `pointer-events-none absolute ${size} ${className}`;
  return (
    <>
      <span aria-hidden className={`${base} left-3 top-3 border-l border-t`} />
      <span aria-hidden className={`${base} right-3 top-3 border-r border-t`} />
      <span aria-hidden className={`${base} bottom-3 left-3 border-b border-l`} />
      <span aria-hidden className={`${base} bottom-3 right-3 border-b border-r`} />
    </>
  );
}

const icon = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const PillarIcons = [
  // application / document
  <svg key="a" {...icon}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
    <path d="M9 13h6M9 17h4" />
  </svg>,
  // manual review / shield check
  <svg key="b" {...icon}>
    <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z" />
    <path d="M9 12l2 2 4-4" />
  </svg>,
  // privacy / lock
  <svg key="c" {...icon}>
    <rect x="5" y="10" width="14" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    <circle cx="12" cy="15.5" r="1.3" />
  </svg>,
];
