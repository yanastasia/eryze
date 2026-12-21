"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  once?: boolean;
  variant?: "up" | "soft" | "line";
};

export function MotionReveal({
  children,
  className,
  delay = 0,
  distance = 12,
  once = true,
  variant = "up",
}: MotionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("will-change-transform", className)}
      initial={
        variant === "line"
          ? { opacity: 1, x: -12 }
          : variant === "soft"
            ? { opacity: 1, y: Math.max(6, distance / 2) }
            : { opacity: 1, y: distance }
      }
      transition={{ delay, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ amount: 0.05, margin: "0px 0px 16% 0px", once }}
      whileInView={variant === "line" ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}
