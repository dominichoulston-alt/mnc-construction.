"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

interface FadeInUpProps {
  children:   ReactNode;
  delay?:     number;
  className?: string;
  once?:      boolean;
}

const variants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay,
      ease: [0.16, 1, 0.3, 1], // expo out — snappy arrival, no bounce
    },
  }),
};

export function FadeInUp({
  children,
  delay     = 0,
  className = "",
  once      = true,
}: FadeInUpProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-32px" }}
      variants={variants}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}
