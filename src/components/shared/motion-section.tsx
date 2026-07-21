"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type MotionSectionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  "aria-label"?: string;
};

export function MotionSection({
  children,
  className,
  delay = 0,
  "aria-label": ariaLabel,
}: MotionSectionProps) {
  return (
    <motion.div
      aria-label={ariaLabel}
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
