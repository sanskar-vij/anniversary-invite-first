import type { KeyboardEvent, MouseEvent } from "react";
import { cn } from "@/utils/cn";

interface StudioCreditProps {
  className?: string;
}

/** High-contrast frosted gold credit badge linking to Patrika Studio. */
export function StudioCredit({ className }: StudioCreditProps) {
  const stopBubble = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
  };

  return (
    <p
      onClick={stopBubble}
      onKeyDown={stopBubble}
      className={cn(
        "inline-flex items-center gap-[0.45em] rounded-full border border-gold-300/45 bg-navy-950/88 px-[calc(3.6*var(--u))] py-[calc(0.6*var(--u))] font-sans text-[length:clamp(11px,calc(2.85*var(--u)),13.5px)] font-medium tracking-[0.08em] text-gold-100 shadow-[0_4px_18px_rgba(0,0,0,0.78),0_0_14px_rgba(243,210,122,0.16)] backdrop-blur-md",
        className,
      )}
    >
      <span className="text-gold-100/90">Designed by</span>
      <a
        href="https://patrikastudio.com/"
        target="_blank"
        rel="noopener noreferrer"
        onClick={stopBubble}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        className="font-bold text-gold-300 underline decoration-gold-300/85 underline-offset-3 transition hover:text-gold-100 hover:decoration-gold-100"
      >
        Patrika Studio
      </a>
    </p>
  );
}
