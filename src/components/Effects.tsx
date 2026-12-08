import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface GlowProps {
  x: string;
  y: string;
  size: string;
  color?: string;
  kind?: "pulse" | "flicker";
  duration?: number;
  delay?: number;
  className?: string;
}

/** Soft radial light spot that pulses (moon / heart) or flickers (candles / lanterns). */
export function Glow({
  x,
  y,
  size,
  color = "rgba(255,200,110,0.7)",
  kind = "pulse",
  duration = 4,
  delay = 0,
  className,
}: GlowProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute z-[2] rounded-full mix-blend-screen", className)}
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
        animation: `${kind === "pulse" ? "glowpulse" : "flicker"} ${duration}s ease-in-out ${delay}s infinite`,
      }}
    />
  );
}

interface TwinkleProps {
  x: string;
  y: string;
  size?: number;
  delay?: number;
  duration?: number;
  color?: string;
  className?: string;
}

/** Four-point sparkle star that scales in and out. */
export function Twinkle({
  x,
  y,
  size = 14,
  delay = 0,
  duration = 2.4,
  color = "#fff3c4",
  className,
}: TwinkleProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("pointer-events-none absolute z-[4]", className)}
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        animation: `twinkle ${duration}s ease-in-out ${delay}s infinite`,
        filter: "drop-shadow(0 0 4px rgba(255,220,140,.95))",
      }}
    >
      <path
        fill={color}
        d="M12 0C12.6 7 17 11.4 24 12 17 12.6 12.6 17 12 24 11.4 17 7 12.6 0 12 7 11.4 11.4 7 12 0Z"
      />
    </svg>
  );
}

/** Full-page background with a slow Ken Burns drift. */
export function PageBg({ src, position = "center" }: { src: string; position?: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-navy-900">
      <div
        className="animate-kenburns absolute inset-0 bg-cover will-change-transform"
        style={{ backgroundImage: `url(${src})`, backgroundPosition: position }}
      />
    </div>
  );
}

/** Locked 941:1672 layered scene wrapper so foreground cutouts stay aligned with the background. */
export function SceneFrame({ bgSrc, children }: { bgSrc: string; children?: ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-navy-900">
      <div className="animate-kenburns absolute inset-0 will-change-transform">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: "max(100cqw, calc(100cqh * 941 / 1672))",
            height: "max(100cqh, calc(100cqw * 1672 / 941))",
          }}
        >
          <img
            src={bgSrc}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {children}
        </div>
      </div>
    </div>
  );
}
