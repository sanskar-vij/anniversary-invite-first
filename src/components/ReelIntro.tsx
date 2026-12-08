import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import journeyCamera from "@/assets/scene/journey-camera.webp";
import { HeartIcon } from "@/components/Ornament";

interface ReelIntroProps {
  onDone: () => void;
}

function SprocketStrip({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 ${side === "left" ? "left-[calc(2*var(--u))]" : "right-[calc(2*var(--u))]"} flex w-[calc(3.4*var(--u))] flex-col justify-evenly py-[calc(2*var(--u))]`}
    >
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="block h-[calc(2.4*var(--u))] w-full rounded-[2px] border border-gold-400/50 bg-gold-300/20 shadow-[inset_0_0_6px_rgba(243,210,122,0.3)]"
        />
      ))}
    </div>
  );
}

/** Cinematic camera-reel entry curtain that unfolds open to reveal the invitation. */
export function ReelIntro({ onDone }: ReelIntroProps) {
  const [phase, setPhase] = useState<"spin" | "unfold" | "exit">("spin");

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const t = window.setTimeout(onDone, 350);
      return () => window.clearTimeout(t);
    }

    const t1 = window.setTimeout(() => setPhase("unfold"), 850);
    const t2 = window.setTimeout(() => setPhase("exit"), 2250);
    const t3 = window.setTimeout(onDone, 2750);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onDone]);

  const skip = () => {
    if (phase === "spin") setPhase("unfold");
  };

  const open = phase === "unfold" || phase === "exit";

  return (
    <motion.div
      role="presentation"
      onClick={skip}
      animate={{ opacity: phase === "exit" ? 0 : 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="absolute inset-0 z-40 cursor-pointer overflow-hidden [perspective:1200px]"
    >
      {/* Left unfolding filmstrip panel */}
      <motion.div
        initial={{ rotateY: 0, x: "0%" }}
        animate={open ? { rotateY: -78, x: "-104%" } : { rotateY: 0, x: "0%" }}
        transition={{ duration: 1.35, ease: [0.65, 0, 0.25, 1] }}
        style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-gold-400/45 bg-[linear-gradient(135deg,#050819_0%,#0c1338_65%,#141c4a_100%)] shadow-[12px_0_45px_rgba(0,0,0,0.85)]"
      >
        <SprocketStrip side="left" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[calc(1.2*var(--u))] border-l border-gold-500/25 bg-gradient-to-l from-gold-400/15 to-transparent" />
      </motion.div>

      {/* Right unfolding filmstrip panel */}
      <motion.div
        initial={{ rotateY: 0, x: "0%" }}
        animate={open ? { rotateY: 78, x: "104%" } : { rotateY: 0, x: "0%" }}
        transition={{ duration: 1.35, ease: [0.65, 0, 0.25, 1] }}
        style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-gold-400/45 bg-[linear-gradient(225deg,#050819_0%,#0c1338_65%,#141c4a_100%)] shadow-[-12px_0_45px_rgba(0,0,0,0.85)]"
      >
        <SprocketStrip side="right" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[calc(1.2*var(--u))] border-r border-gold-500/25 bg-gradient-to-r from-gold-400/15 to-transparent" />
      </motion.div>

      {/* Golden center seam light burst as the reel unfolds */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0.35, scaleX: 0.4 }}
        animate={
          open
            ? { opacity: [0.6, 0.95, 0], scaleX: [0.5, 4, 8] }
            : { opacity: 0.35, scaleX: 0.4 }
        }
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[calc(8*var(--u))] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-300/60 to-transparent blur-xl"
      />

      {/* Centerpiece vintage camera + spinning brass reels + title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={
          open
            ? { opacity: 0, scale: 1.08, y: 24 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: open ? 0.75 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-[calc(8*var(--u))] text-center"
      >
        {/* Spinning twin SVG brass reel halo above the camera */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            <motion.svg
              viewBox="0 0 100 100"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, ease: "linear", repeat: Infinity }}
              className="h-[calc(22*var(--u))] w-[calc(22*var(--u))] text-gold-300/85 drop-shadow-[0_0_16px_rgba(243,210,122,0.55)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <circle cx="50" cy="50" r="44" />
              <circle cx="50" cy="50" r="12" />
              <circle cx="50" cy="24" r="9" />
              <circle cx="76" cy="50" r="9" />
              <circle cx="50" cy="76" r="9" />
              <circle cx="24" cy="50" r="9" />
            </motion.svg>
            <HeartIcon
              filled
              className="animate-heartbeat absolute h-[calc(4.4*var(--u))] w-[calc(4.4*var(--u))] text-gold-200 drop-shadow-[0_0_8px_rgba(255,220,140,0.9)]"
            />
          </div>

          <img
            src={journeyCamera}
            alt=""
            aria-hidden
            className="-mt-[calc(4*var(--u))] w-[calc(42*var(--u))] drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
          />
        </div>

        <p className="mt-[calc(3*var(--u))] font-caps text-[length:calc(3*var(--u))] tracking-[0.28em] text-gold-200/85 uppercase text-glow">
          Rolling Our Story
        </p>
        <span className="gold-text mt-[calc(0.8*var(--u))] font-script text-[length:calc(11*var(--u))] leading-tight">
          First Anniversary
        </span>
      </motion.div>
    </motion.div>
  );
}
