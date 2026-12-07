"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { EASE } from "./motion";

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
      className="mb-6 flex items-center justify-center gap-2 rounded-xl border border-gold/40 bg-gold/10 px-4 py-2 text-center text-xs text-neutral-700"
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
      </span>
      {children}
    </motion.p>
  );
}

export function Card({ children, className = "", delay = 0.1, style }: { children: ReactNode; className?: string; delay?: number; style?: CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34, scale: 0.985, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      style={style}
      className={`relative overflow-hidden rounded-3xl border border-gold/30 bg-white shadow-[0_30px_80px_-40px_rgba(18,9,13,0.35)] ${className}`}
    >
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <motion.span
        aria-hidden
        className="pointer-events-none absolute top-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-gold to-transparent"
        animate={{ left: ["-35%", "135%"] }}
        transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
      />
      {children}
    </motion.div>
  );
}

export function PageTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 24, letterSpacing: "0.04em" }}
      animate={{ opacity: 1, y: 0, letterSpacing: "0em" }}
      transition={{ duration: 0.9, ease: EASE }}
      className={`font-display ${className}`}
    >
      {children}
    </motion.h1>
  );
}

export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Field label wrapper with animated error message. */
export function Field({ label, error, hint, children }: { label: ReactNode; error?: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-medium text-neutral-800">{label}</span>
      <motion.div animate={error ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }} transition={{ duration: 0.4 }}>
        {children}
      </motion.div>
      {hint && !error && <span className="mt-1 block text-xs text-neutral-500">{hint}</span>}
      {error && (
        <motion.span
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 block text-xs text-red-600"
        >
          {error}
        </motion.span>
      )}
    </label>
  );
}

export function fieldClass(error?: string | boolean) {
  return `field ${error ? "is-error" : ""}`;
}
