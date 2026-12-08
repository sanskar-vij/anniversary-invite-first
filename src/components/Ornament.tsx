import { motion, type Variants } from "framer-motion";
import { cn } from "@/utils/cn";

interface HeartDividerProps {
  className?: string;
  color?: string;
  delay?: number;
  width?: string | number;
}

/** Flourish line with a central heart – strokes draw themselves in, heart keeps beating. */
export function HeartDivider({
  className,
  color = "#f3d27a",
  delay = 0,
  width = 200,
}: HeartDividerProps) {
  const draw: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: delay + i * 0.18, duration: 1.3, ease: "easeInOut" },
        opacity: { delay: delay + i * 0.18, duration: 0.3 },
      },
    }),
  };
  const pop: Variants = {
    hidden: { scale: 0, opacity: 0 },
    show: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: { delay: delay + i * 0.18, duration: 0.5, type: "spring", bounce: 0.5 },
    }),
  };

  return (
    <motion.svg
      initial="hidden"
      animate="show"
      viewBox="0 0 220 40"
      style={{ width, filter: "drop-shadow(0 0 6px rgba(255,210,120,.55))" }}
      className={cn("overflow-visible", className)}
      fill="none"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* left flourish */}
      <motion.path custom={0} variants={draw} d="M93 20 C 72 23, 48 17, 26 20" />
      <motion.path
        custom={1}
        variants={draw}
        d="M26 20 c -6 1 -9 5 -6 8 c 3 2 7 -1 5 -5"
      />
      <motion.path custom={1} variants={pop} d="M98 16 l 3 4 -3 4 -3 -4 z" fill={color} className="origin-box" />
      {/* heart */}
      <motion.g className="animate-heartbeat origin-box">
        <motion.path
          custom={2}
          variants={draw}
          d="M110 28 C 104 23.5, 99.5 20, 99.5 15.2 C 99.5 12.2, 101.8 10.2, 104.4 10.2 C 106.8 10.2, 108.8 11.6, 110 13.8 C 111.2 11.6, 113.2 10.2, 115.6 10.2 C 118.2 10.2, 120.5 12.2, 120.5 15.2 C 120.5 20, 116 23.5, 110 28 Z"
        />
      </motion.g>
      {/* right flourish */}
      <motion.path custom={1} variants={pop} d="M122 16 l 3 4 -3 4 -3 -4 z" fill={color} className="origin-box" />
      <motion.path custom={0} variants={draw} d="M127 20 C 148 23, 172 17, 194 20" />
      <motion.path
        custom={1}
        variants={draw}
        d="M194 20 c 6 1 9 5 6 8 c -3 2 -7 -1 -5 -5"
      />
    </motion.svg>
  );
}

interface IconProps {
  className?: string;
  filled?: boolean;
}

export function HeartIcon({ className, filled = false }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.5 3 5 6.6 5c2 0 3.6 1.1 5.4 3.2C13.8 6.1 15.4 5 17.4 5 21 5 22.8 8.5 21.5 11.7 19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
    >
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z" />
    </svg>
  );
}

export function InfinityIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
    >
      <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z" />
    </svg>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="M8 13h2.5M12 13h2.5M8 16.5h2.5M12 16.5h2.5" strokeWidth={1.4} />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function ChevronIcon({ className, dir = "right" }: IconProps & { dir?: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {dir === "right" ? <path d="M9 5l7 7-7 7" /> : <path d="M15 5l-7 7 7 7" />}
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
