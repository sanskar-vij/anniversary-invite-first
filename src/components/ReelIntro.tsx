import { motion } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import journeyCamera from "@/assets/scene/journey-camera.webp";
import FxCanvas from "@/components/FxCanvas";
import { HeartIcon } from "@/components/Ornament";

interface ReelIntroProps {
  onUnfold?: () => void;
  onDone: () => void;
}

function SprocketStrip({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 ${
        side === "left" ? "left-[clamp(10px,2.2vw,28px)]" : "right-[clamp(10px,2.2vw,28px)]"
      } flex w-[clamp(16px,3.2vw,34px)] flex-col justify-evenly py-3`}
    >
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="block h-[clamp(12px,2.4dvh,24px)] w-full rounded-[3px] border border-gold-400/50 bg-gold-300/20 shadow-[inset_0_0_8px_rgba(243,210,122,0.3)]"
        />
      ))}
    </div>
  );
}

function FilmReelSvg({ className, duration = 4, reverse = false }: { className?: string; duration?: number; reverse?: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, ease: "linear", repeat: Infinity }}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="60" cy="60" r="55" strokeOpacity="0.85" />
      <circle cx="60" cy="60" r="46" strokeOpacity="0.35" strokeDasharray="5 5" />
      <circle cx="60" cy="60" r="14" />
      <circle cx="60" cy="27" r="10.5" />
      <circle cx="91" cy="49" r="10.5" />
      <circle cx="79" cy="86" r="10.5" />
      <circle cx="41" cy="86" r="10.5" />
      <circle cx="29" cy="49" r="10.5" />
    </motion.svg>
  );
}

/** Full-screen tap-to-enter camera-reel curtain that unfolds to reveal the website. */
export function ReelIntro({ onUnfold, onDone }: ReelIntroProps) {
  const [phase, setPhase] = useState<"idle" | "unfold" | "exit">("idle");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const triggerOpen = () => {
    if (phase !== "idle") return;
    onUnfold?.();

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("exit");
      timersRef.current.push(window.setTimeout(onDone, 350));
      return;
    }

    setPhase("unfold");
    timersRef.current.push(window.setTimeout(() => setPhase("exit"), 1400));
    timersRef.current.push(window.setTimeout(onDone, 1900));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerOpen();
    }
  };

  const open = phase === "unfold" || phase === "exit";

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Tap to enter the invitation"
      onClick={triggerOpen}
      onKeyDown={onKeyDown}
      animate={{ opacity: phase === "exit" ? 0 : 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-0 z-50 cursor-pointer overflow-hidden outline-none select-none [perspective:1600px]"
    >
      {/* Left full-height unfolding filmstrip door */}
      <motion.div
        initial={{ rotateY: 0, x: "0%" }}
        animate={open ? { rotateY: -78, x: "-104%" } : { rotateY: 0, x: "0%" }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.25, 1] }}
        style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-gold-400/50 bg-[radial-gradient(circle_at_100%_45%,rgba(243,210,122,0.16),transparent_65%),linear-gradient(135deg,#040717_0%,#09102e_60%,#121944_100%)] shadow-[16px_0_60px_rgba(0,0,0,0.9)]"
      >
        <SprocketStrip side="left" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-3 border-l border-gold-500/30 bg-gradient-to-l from-gold-400/18 to-transparent" />
      </motion.div>

      {/* Right full-height unfolding filmstrip door */}
      <motion.div
        initial={{ rotateY: 0, x: "0%" }}
        animate={open ? { rotateY: 78, x: "104%" } : { rotateY: 0, x: "0%" }}
        transition={{ duration: 1.4, ease: [0.65, 0, 0.25, 1] }}
        style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-gold-400/50 bg-[radial-gradient(circle_at_0%_45%,rgba(243,210,122,0.16),transparent_65%),linear-gradient(225deg,#040717_0%,#09102e_60%,#121944_100%)] shadow-[-16px_0_60px_rgba(0,0,0,0.9)]"
      >
        <SprocketStrip side="right" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-3 border-r border-gold-500/30 bg-gradient-to-r from-gold-400/18 to-transparent" />
      </motion.div>

      {/* Ambient starfield across the full entry screen */}
      <motion.div
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="pointer-events-none absolute inset-0"
      >
        <FxCanvas layers={["stars", "sparkles"]} density={1.3} />
      </motion.div>

      {/* Golden center seam light burst as the reel unfolds */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0.4, scaleX: 0.4 }}
        animate={
          open
            ? { opacity: [0.65, 1, 0], scaleX: [0.5, 5, 12] }
            : { opacity: 0.4, scaleX: 0.4 }
        }
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 left-1/2 w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-300/65 to-transparent blur-2xl"
      />

      {/* Full-page centerpiece: large spinning reels, vintage camera & Tap to Enter CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={
          open
            ? { opacity: 0, scale: 1.08, y: 28 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: open ? 0.75 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 py-8 text-center"
      >
        {/* Warm golden projector backdrop aura */}
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 h-[min(70dvh,78vw)] w-[min(70dvh,78vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(243,210,122,0.18)_0%,rgba(243,210,122,0.05)_48%,transparent_72%)]"
        />

        {/* Large interlocking brass reels + vintage camera */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex items-center justify-center gap-[clamp(8px,2vw,20px)]">
            <div className="relative flex items-center justify-center">
              <FilmReelSvg
                duration={3.4}
                className="h-[clamp(86px,17dvh,165px)] w-[clamp(86px,17dvh,165px)] text-gold-300/90 drop-shadow-[0_0_20px_rgba(243,210,122,0.55)]"
              />
              <HeartIcon
                filled
                className="animate-heartbeat absolute h-[clamp(18px,3.4dvh,32px)] w-[clamp(18px,3.4dvh,32px)] text-gold-200 drop-shadow-[0_0_8px_rgba(255,220,140,0.9)]"
              />
            </div>

            <div className="relative flex items-center justify-center">
              <FilmReelSvg
                duration={2.9}
                reverse
                className="h-[clamp(72px,14dvh,138px)] w-[clamp(72px,14dvh,138px)] text-gold-300/85 drop-shadow-[0_0_18px_rgba(243,210,122,0.5)]"
              />
              <HeartIcon
                filled
                className="animate-heartbeat absolute h-[clamp(15px,2.8dvh,26px)] w-[clamp(15px,2.8dvh,26px)] text-gold-200 drop-shadow-[0_0_8px_rgba(255,220,140,0.9)] [animation-delay:0.6s]"
              />
            </div>
          </div>

          <img
            src={journeyCamera}
            alt=""
            aria-hidden
            className="-mt-[clamp(18px,3.5dvh,34px)] h-[clamp(160px,33dvh,320px)] w-auto drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)]"
          />
        </div>

        <p className="mt-[clamp(10px,2dvh,22px)] font-caps text-[clamp(11px,1.9dvh,17px)] tracking-[0.32em] text-gold-200/85 uppercase text-glow">
          Rolling Our Story
        </p>
        <span className="gold-text mt-[clamp(2px,0.6dvh,8px)] font-script text-[clamp(42px,8dvh,82px)] leading-tight">
          First Anniversary
        </span>

        <span className="animate-ring mt-[clamp(16px,3dvh,32px)] inline-flex items-center gap-2.5 rounded-full border border-gold-400/75 bg-navy-950/80 px-[clamp(24px,4vw,42px)] py-[clamp(10px,1.5dvh,15px)] font-caps text-[clamp(12px,1.9dvh,16px)] tracking-[0.26em] text-gold-200 uppercase backdrop-blur-md">
          Tap to Enter
        </span>
      </motion.div>
    </motion.div>
  );
}
