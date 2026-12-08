import { useEffect, useRef, useState } from "react";
import bgmSrc from "@/assets/bgm.mp3";
import { cn } from "@/utils/cn";

/** Plays background music with autoplay-unlock and immediate stop on tab switch or close. */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const userPausedRef = useRef(false);
  const resumeOnVisibleRef = useRef(false);

  useEffect(() => {
    const audio = new Audio(bgmSrc);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.7;
    audioRef.current = audio;

    const onFirstGesture = (e: Event) => {
      if (btnRef.current?.contains(e.target as Node)) return;
      tryStart();
    };

    const removeGestureListeners = () => {
      window.removeEventListener("pointerdown", onFirstGesture, { capture: true });
      window.removeEventListener("click", onFirstGesture, { capture: true });
      window.removeEventListener("touchstart", onFirstGesture, { capture: true });
      window.removeEventListener("keydown", onFirstGesture, { capture: true });
    };

    const onPlay = () => {
      setPlaying(true);
      removeGestureListeners();
    };
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const stopPlayback = (clearSource = false) => {
      resumeOnVisibleRef.current = false;
      audio.pause();
      if (clearSource) {
        audio.currentTime = 0;
        audio.removeAttribute("src");
        audio.load();
      }
      setPlaying(false);
    };

    const tryStart = () => {
      if (userPausedRef.current || document.hidden || !audio.paused) return;
      audio.play().catch(() => {});
    };

    // Unlock audio on the first user gesture if the browser blocked initial autoplay
    window.addEventListener("pointerdown", onFirstGesture, { capture: true, passive: true });
    window.addEventListener("click", onFirstGesture, { capture: true, passive: true });
    window.addEventListener("touchstart", onFirstGesture, { capture: true, passive: true });
    window.addEventListener("keydown", onFirstGesture, { capture: true });
    audio.addEventListener("canplay", tryStart);

    // Pause immediately when switching tabs / minimizing / locking screen
    const onVisibility = () => {
      if (document.hidden || document.visibilityState !== "visible") {
        resumeOnVisibleRef.current = !audio.paused && !userPausedRef.current;
        audio.pause();
        setPlaying(false);
      } else if (resumeOnVisibleRef.current && !userPausedRef.current) {
        resumeOnVisibleRef.current = false;
        audio.play().catch(() => {});
      }
    };

    const onPageHide = (e: PageTransitionEvent) => {
      if (!e.persisted) {
        stopPlayback(true);
      } else {
        resumeOnVisibleRef.current = !audio.paused && !userPausedRef.current;
        audio.pause();
        setPlaying(false);
      }
    };

    const onBeforeUnload = () => {
      stopPlayback(true);
    };

    const onFreeze = () => {
      resumeOnVisibleRef.current = !audio.paused && !userPausedRef.current;
      audio.pause();
      setPlaying(false);
    };

    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("freeze", onFreeze);
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("beforeunload", onBeforeUnload);

    // Attempt immediate autoplay when allowed
    tryStart();

    return () => {
      removeGestureListeners();
      audio.removeEventListener("canplay", tryStart);
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("freeze", onFreeze);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("beforeunload", onBeforeUnload);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      stopPlayback(true);
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      userPausedRef.current = true;
      resumeOnVisibleRef.current = false;
      audio.pause();
    } else {
      userPausedRef.current = false;
      audio.play().catch(() => {});
    }
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={toggle}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerUp={(e) => e.stopPropagation()}
      aria-label={playing ? "Pause background music" : "Play background music"}
      aria-pressed={playing}
      title={playing ? "Pause music" : "Play music"}
      className={cn(
        "absolute top-3 right-3 z-30 inline-flex h-[clamp(1.9rem,calc(7.4*var(--u)),2.25rem)] w-[clamp(1.9rem,calc(7.4*var(--u)),2.25rem)] cursor-pointer items-center justify-center rounded-full border border-gold-400/45 bg-navy-950/55 text-gold-200 backdrop-blur-md transition duration-300 hover:scale-105 hover:border-gold-300/80 hover:bg-navy-900/75",
        playing && "shadow-[0_0_16px_rgba(243,210,122,0.35)]",
      )}
    >
      {playing ? (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-4 w-4 opacity-75" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
          <path d="M3 3l18 18" />
        </svg>
      )}
    </button>
  );
}
