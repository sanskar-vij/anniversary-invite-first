import { motion, type Variants } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.95, ease: EASE } },
};

export const zoomIn: Variants = {
  hidden: { opacity: 0, scale: 0.82 },
  show: { opacity: 1, scale: 1, transition: { duration: 1, ease: EASE } },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE } },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE } },
};

interface GroupProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  style?: CSSProperties;
}

/** Parent that staggers the entrance of all nested <Reveal> children. */
export function RevealGroup({ children, className, delay = 0.35, stagger = 0.16, style }: GroupProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

interface RevealProps {
  children?: ReactNode;
  className?: string;
  variant?: Variants;
  style?: CSSProperties;
}

export function Reveal({ children, className, variant = fadeUp, style }: RevealProps) {
  return (
    <motion.div className={className} style={style} variants={variant}>
      {children}
    </motion.div>
  );
}
