"use client";

import { animate, motion, useInView, useReducedMotion, type HTMLMotionProps, type Variants } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  x?: number;
  blur?: boolean;
  once?: boolean;
  amount?: number;
};

/** Fades + slides its children in when scrolled into view. */
export function Reveal({ delay = 0, y = 28, x = 0, blur = true, once = true, amount = 0.25, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

const containerVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
};

export const itemLeftVariants: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};

type StaggerProps = HTMLMotionProps<"div"> & { stagger?: number; delay?: number; amount?: number; as?: "div" | "ul" | "ol" | "dl" };

/** Container that staggers `StaggerItem` children when in view. */
export function Stagger({ stagger = 0.12, delay = 0, amount = 0.2, as = "div", children, ...rest }: StaggerProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      variants={containerVariants(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

type ItemProps = HTMLMotionProps<"div"> & { as?: "div" | "li" | "span"; from?: "up" | "left" };

export function StaggerItem({ as = "div", from = "up", children, ...rest }: ItemProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp variants={from === "left" ? itemLeftVariants : itemVariants} {...rest}>
      {children}
    </Comp>
  );
}

/** Animated number that counts up when it enters the viewport. */
export function CountUp({ to, format, duration = 2 }: { to: number; format: (n: number) => string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(to);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    if (reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v / 100) * 100),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  return <span ref={ref}>{format(val)}</span>;
}

/** Card that rises in on mount (for app pages). */
export function RiseIn({ children, delay = 0, className, style }: { children: ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
