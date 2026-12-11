import { ChevronIcon } from "@/components/Ornament";
import { StudioCredit } from "@/components/StudioCredit";
import { PAGES } from "@/data/event";
import { cn } from "@/utils/cn";

interface NavProps {
  index: number;
  onGo: (i: number) => void;
}

export function Nav({ index, onGo }: NavProps) {
  return (
    <nav
      aria-label="Invitation pages"
      className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center gap-[calc(0.9*var(--u))] pt-0.5 pb-[max(env(safe-area-inset-bottom),0.35rem)]"
    >
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          className="nav-btn cursor-pointer"
          onClick={() => onGo(index - 1)}
          disabled={index === 0}
          aria-label="Previous page"
        >
          <ChevronIcon dir="left" className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          {PAGES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onGo(i)}
              aria-label={p.label}
              aria-current={i === index ? "page" : undefined}
              className={cn(
                "h-1.5 cursor-pointer rounded-full transition-all duration-500",
                i === index
                  ? "w-7 bg-gold-300 shadow-[0_0_10px_rgba(243,210,122,0.95)]"
                  : "w-1.5 bg-gold-200/40 hover:bg-gold-200/80",
              )}
            />
          ))}
        </div>

        <button
          type="button"
          className="nav-btn cursor-pointer"
          onClick={() => onGo(index + 1)}
          disabled={index === PAGES.length - 1}
          aria-label="Next page"
        >
          <ChevronIcon dir="right" className="h-4 w-4" />
        </button>
      </div>

      {index === PAGES.length - 1 && <StudioCredit />}
    </nav>
  );
}
