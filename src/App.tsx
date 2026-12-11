import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import bgCover from "@/assets/bg-cover.webp";
import bgInvite from "@/assets/bg-invite.webp";
import bgJourney from "@/assets/bg-journey.webp";
import bgRsvp from "@/assets/bg-rsvp.webp";
import coverBg from "@/assets/scene/cover-bg.webp";
import inviteBg from "@/assets/scene/invite-bg.webp";
import journeyBg from "@/assets/scene/journey-bg.webp";
import FxCanvas from "@/components/FxCanvas";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Nav } from "@/components/Nav";
import { ReelIntro } from "@/components/ReelIntro";
import { RsvpModal } from "@/components/RsvpModal";
import { PAGE_IDS } from "@/data/event";
import { useHashRoute } from "@/hooks/useHashRoute";
import { useMediaQuery, useSwipe } from "@/hooks/useSwipe";
import CoverPage from "@/pages/CoverPage";
import InvitePage from "@/pages/InvitePage";
import JourneyPage from "@/pages/JourneyPage";
import RsvpPage from "@/pages/RsvpPage";

const BACKDROPS = [bgCover, bgInvite, bgJourney, bgRsvp];
const PRELOAD_SCENES = [coverBg, inviteBg, journeyBg, bgRsvp];

const EASE_SILK = [0.22, 1, 0.36, 1] as const;

const pageVariants: Variants = {
  enter: (d: number) => ({
    x: d >= 0 ? "22%" : "-22%",
    opacity: 0,
    scale: 1.015,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { duration: 0.78, ease: EASE_SILK },
      scale: { duration: 0.78, ease: EASE_SILK },
      opacity: { duration: 0.62, ease: "easeOut" },
    },
  },
  exit: (d: number) => ({
    x: d >= 0 ? "-16%" : "16%",
    opacity: 0,
    scale: 0.985,
    transition: {
      x: { duration: 0.68, ease: EASE_SILK },
      scale: { duration: 0.68, ease: EASE_SILK },
      opacity: { duration: 0.48, ease: "easeInOut" },
    },
  }),
};

export default function App() {
  const { index, direction, go } = useHashRoute(PAGE_IDS);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const isWide = useMediaQuery("(min-width: 461px)");

  // Pre-decode scene backgrounds so page transitions never stutter on first swipe
  useEffect(() => {
    PRELOAD_SCENES.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.decode?.().catch(() => {});
    });
  }, []);

  const swipe = useSwipe({
    onSwipeLeft: () => go(index + 1),
    onSwipeRight: () => go(index - 1),
    enabled: !rsvpOpen && introDone,
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRsvpOpen(false);
      if (rsvpOpen || !introDone) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go, rsvpOpen, introDone]);

  const openRsvp = () => setRsvpOpen(true);

  const pages = [
    <CoverPage key="cover" />,
    <InvitePage key="invitation" />,
    <JourneyPage key="journey" />,
    <RsvpPage key="rsvp" onRsvp={openRsvp} />,
  ];

  return (
    <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-navy-950">
      {/* ---- ambient backdrop on screens wider than the mobile canvas ---- */}
      {isWide && (
        <div className="absolute inset-0" aria-hidden>
          <AnimatePresence>
            <motion.div
              key={index}
              className="absolute inset-0 scale-110 bg-cover bg-center blur-2xl"
              style={{ backgroundImage: `url(${BACKDROPS[index]})` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4 }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-navy-950/55" />
          <FxCanvas layers={["stars", "sparkles"]} density={1.6} />
        </div>
      )}

      {/* ---- main mobile-first portrait stage across all viewports ---- */}
      <div
        {...swipe}
        className="stage relative h-dvh w-full touch-pan-y overflow-hidden bg-navy-900 select-none min-[461px]:w-[min(100vw,calc(100dvh*941/1672))] min-[461px]:border-x min-[461px]:border-gold-400/20 min-[461px]:shadow-[0_0_90px_rgba(0,0,0,0.85),0_0_60px_rgba(243,210,122,0.12)]"
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.section
            key={PAGE_IDS[index]}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 overflow-hidden will-change-[transform,opacity]"
            aria-label={PAGE_IDS[index]}
          >
            {revealed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.85, ease: EASE_SILK }}
                className="relative h-full w-full"
              >
                {pages[index]}
              </motion.div>
            )}
          </motion.section>
        </AnimatePresence>

        <MusicPlayer />
        <Nav index={index} onGo={go} />
        <RsvpModal open={rsvpOpen} onClose={() => setRsvpOpen(false)} />

        {!introDone && (
          <ReelIntro onUnfold={() => setRevealed(true)} onDone={() => setIntroDone(true)} />
        )}
      </div>
    </div>
  );
}
