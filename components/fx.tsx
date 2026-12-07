"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { EASE } from "./motion";

/* ------------------------------------------------------------------ */
/* Intro state: hero waits for the preloader to finish                 */
/* ------------------------------------------------------------------ */
let introDone = false;
const listeners = new Set<() => void>();
export function markIntroDone() {
  if (introDone) return;
  introDone = true;
  listeners.forEach((l) => l());
}
export function useIntroReady() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => introDone,
    () => false,
  );
}

/** Full-screen gold intro, shown once per browser session (home page only). */
export function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("tl-intro") === "1";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setShow(false);
      markIntroDone();
      return;
    }
    sessionStorage.setItem("tl-intro", "1");
    document.documentElement.style.overflow = "hidden";
    const t1 = setTimeout(() => setShow(false), 2100);
    const t2 = setTimeout(() => {
      markIntroDone();
      document.documentElement.style.overflow = "";
    }, 2350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 45%, #3b1523 0%, #12090d 60%)" }} />
          <div aria-hidden className="grain absolute inset-0" />
          <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(201,162,75,0.15)" strokeWidth="0.6" />
              <motion.circle
                cx="50" cy="50" r="48" fill="none" stroke="#c9a24b" strokeWidth="0.8" strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.6, ease: EASE }}
              />
            </svg>
            <motion.div
              initial={{ opacity: 0, scale: 0.6, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}
            >
              <Image src="/images/logo.png" alt="TOGOLOVE" width={200} height={200} priority className="h-32 w-auto sm:h-40" />
            </motion.div>
          </div>
          <div className="relative mt-8 flex h-1 w-40 overflow-hidden rounded-full">
            {["bg-tg-green", "bg-tg-yellow", "bg-tg-red"].map((c, i) => (
              <motion.span
                key={c}
                className={`flex-1 origin-left ${c}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.25, ease: EASE }}
              />
            ))}
          </div>
          <motion.p
            className="relative mt-5 text-[10px] font-semibold uppercase text-gold/80 sm:text-xs"
            initial={{ opacity: 0, letterSpacing: "0.8em" }}
            animate={{ opacity: 1, letterSpacing: "0.45em" }}
            transition={{ duration: 1.2, delay: 0.6, ease: EASE }}
          >
            VIP Matchmaking
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Gold scroll progress line                                           */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-gold/40 via-gold to-gold-light shadow-[0_0_10px_rgba(201,162,75,0.8)]"
      style={{ scaleX }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Custom gold cursor (desktop / fine pointers only)                   */
/* ------------------------------------------------------------------ */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const el = e.target as HTMLElement | null;
      setHover(!!el?.closest?.("a, button, [role=option], label, summary, select"));
    };
    const leave = () => setVisible(false);
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", d);
      window.removeEventListener("pointerup", u);
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[300] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-gold"
        style={{ x, y, opacity: visible ? 1 : 0 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[300] rounded-full border border-gold"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%", opacity: visible ? 1 : 0 }}
        animate={{
          width: hover ? 56 : 32,
          height: hover ? 56 : 32,
          backgroundColor: hover ? "rgba(201,162,75,0.14)" : "rgba(201,162,75,0)",
          scale: down ? 0.8 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Click ripple on gold buttons                                        */
/* ------------------------------------------------------------------ */
export function RippleListener() {
  useEffect(() => {
    const on = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement)?.closest?.(".btn-gold") as HTMLElement | null;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2.2;
      const s = document.createElement("span");
      s.className = "ripple";
      s.style.width = s.style.height = `${size}px`;
      s.style.left = `${e.clientX - r.left - size / 2}px`;
      s.style.top = `${e.clientY - r.top - size / 2}px`;
      btn.appendChild(s);
      setTimeout(() => s.remove(), 750);
    };
    window.addEventListener("pointerdown", on);
    return () => window.removeEventListener("pointerdown", on);
  }, []);
  return null;
}

/* ------------------------------------------------------------------ */
/* Magnetic wrapper                                                    */
/* ------------------------------------------------------------------ */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });
  const reduce = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* 3D tilt with moving spotlight                                       */
/* ------------------------------------------------------------------ */
export function Tilt({
  children,
  className = "",
  style,
  max = 8,
  glare = "rgba(255,255,255,0.14)",
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  max?: number;
  glare?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 180, damping: 18 });
  const rotY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 180, damping: 18 });
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, ${glare}, transparent 45%)`;
  const [active, setActive] = useState(false);

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        className={`relative h-full ${className}`}
        style={{ ...style, rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
          setActive(true);
        }}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
          setActive(false);
        }}
      >
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-500"
          style={{ background: bg, opacity: active ? 1 : 0 }}
        />
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Heading revealed word by word, with a gold rule drawing underneath  */
/* ------------------------------------------------------------------ */
export function AnimatedHeading({
  text,
  className = "",
  rule = "center",
  as = "h2",
}: {
  text: string;
  className?: string;
  rule?: "center" | "left" | "none";
  as?: "h1" | "h2";
}) {
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "105%", rotate: 4 },
                show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } },
              }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </span>
      {rule !== "none" && (
        <motion.span
          aria-hidden
          className={`mt-4 block h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent ${rule === "center" ? "mx-auto origin-center" : "origin-left"}`}
          variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1, transition: { duration: 1, ease: EASE, delay: 0.3 } } }}
        />
      )}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Ambient floating glow orbs (inner pages)                            */
/* ------------------------------------------------------------------ */
export function AmbientOrbs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-gold/15 blur-3xl sm:h-96 sm:w-96"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-[#5a1f33]/10 blur-3xl sm:h-[28rem] sm:w-[28rem]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, -40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
