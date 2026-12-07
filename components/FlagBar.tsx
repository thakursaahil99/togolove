"use client";

import { motion } from "motion/react";

const colors = ["bg-tg-green", "bg-tg-yellow", "bg-tg-red"];

export function FlagBar() {
  return (
    <div className="flex h-1.5 w-full overflow-hidden">
      {colors.map((c, i) => (
        <motion.span
          key={c}
          className={`flex-1 origin-left ${c}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  );
}
