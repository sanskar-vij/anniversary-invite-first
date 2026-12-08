import { motion } from "framer-motion";
import hourglassVideo from "@/assets/hourglass.webm";
import coverBg from "@/assets/scene/cover-bg.webp";
import coverBlossoms from "@/assets/scene/cover-blossoms.webp";
import coverDock from "@/assets/scene/cover-dock.webp";
import coverHourglass from "@/assets/scene/cover-hourglass.webp";
import coverLantern1 from "@/assets/scene/cover-lantern-1.webp";
import coverLantern2 from "@/assets/scene/cover-lantern-2.webp";
import coverLantern3 from "@/assets/scene/cover-lantern-3.webp";
import coverMoon from "@/assets/scene/cover-moon.webp";
import coverRosesCandles from "@/assets/scene/cover-roses-candles.webp";
import { ChromaVideo } from "@/components/ChromaVideo";
import FxCanvas from "@/components/FxCanvas";
import { Glow, SceneFrame, Twinkle } from "@/components/Effects";
import { ChevronIcon, HeartDivider, HeartIcon } from "@/components/Ornament";
import { Reveal, RevealGroup, zoomIn } from "@/components/Reveal";
import { EVENT } from "@/data/event";

export default function CoverPage() {
  return (
    <>
      <SceneFrame bgSrc={coverBg}>
        {/* full moon with subtle breathing aura */}
        <img
          src={coverMoon}
          alt=""
          aria-hidden
          className="animate-moon absolute top-[12.8%] left-[48.5%] w-[39%] -translate-x-1/2 -translate-y-1/2"
        />

        {/* wooden dock */}
        <img src={coverDock} alt="" aria-hidden className="absolute bottom-0 left-0 w-[68%]" />

        {/* animated hourglass video replacing the static hourglass image */}
        <ChromaVideo
          src={hourglassVideo}
          poster={coverHourglass}
          className="absolute top-[25.5%] left-[1%] aspect-[9/16] w-[52%]"
        />

        {/* hanging lamps with staggered sway */}
        <img
          src={coverLantern1}
          alt=""
          aria-hidden
          className="animate-sway absolute top-[7.5%] left-[4.2%] w-[8.5%] origin-top [animation-duration:4.6s]"
        />
        <img
          src={coverLantern3}
          alt=""
          aria-hidden
          className="animate-sway absolute top-[15%] left-[12.2%] w-[6.5%] origin-top [animation-delay:0.8s] [animation-duration:5.3s]"
        />
        <img
          src={coverLantern2}
          alt=""
          aria-hidden
          className="animate-sway absolute top-[4.5%] left-[18.8%] w-[7.4%] origin-top [animation-delay:1.5s] [animation-duration:6s]"
        />

        {/* top-left cherry blossoms swaying in the breeze */}
        <img
          src={coverBlossoms}
          alt=""
          aria-hidden
          className="animate-breeze absolute top-0 left-0 w-[39%] origin-top-left"
        />

        {/* foreground roses & candles */}
        <img
          src={coverRosesCandles}
          alt=""
          aria-hidden
          className="animate-bob absolute bottom-0 left-0 w-[46%] origin-bottom-left"
        />
      </SceneFrame>

      {/* readability gradients + right-side sky/palace scrim for crisp text contrast */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(5,8,30,0.55)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_62%_48%_at_76%_44%,rgba(5,8,28,0.62)_0%,rgba(5,8,28,0.28)_56%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[30%] bg-gradient-to-t from-navy-950/85 via-navy-950/35 to-transparent" />

      {/* light sources that breathe & flicker */}
      <Glow x="48.5%" y="12.8%" size="58cqw" color="rgba(255,218,140,0.45)" duration={6.5} />
      <Glow x="26%" y="39%" size="36cqw" color="rgba(255,200,90,0.85)" duration={2.6} />
      <Glow x="24%" y="66%" size="26cqw" color="rgba(255,190,80,0.6)" kind="flicker" duration={3.4} />
      <Glow x="12%" y="78%" size="13cqw" color="rgba(255,180,70,0.85)" kind="flicker" duration={2.1} delay={0.3} />
      <Glow x="36%" y="83%" size="13cqw" color="rgba(255,180,70,0.85)" kind="flicker" duration={2.6} delay={0.9} />
      <Glow x="63%" y="73%" size="11cqw" color="rgba(255,180,70,0.8)" kind="flicker" duration={2.3} delay={0.5} />
      <Glow x="52%" y="70%" size="9cqw" color="rgba(255,180,70,0.8)" kind="flicker" duration={2.9} delay={1.2} />
      <Glow x="92%" y="70%" size="10cqw" color="rgba(255,180,70,0.8)" kind="flicker" duration={2.4} delay={0.7} />
      <Glow x="8%" y="12%" size="16cqw" color="rgba(255,190,90,0.8)" kind="flicker" duration={3} delay={0.2} />
      <Glow x="22%" y="8%" size="16cqw" color="rgba(255,190,90,0.8)" kind="flicker" duration={3.6} delay={1.1} />
      <Glow x="15%" y="19%" size="14cqw" color="rgba(255,190,90,0.8)" kind="flicker" duration={2.8} delay={0.6} />
      <Glow x="87%" y="56%" size="28cqw" color="rgba(255,200,110,0.38)" duration={5} delay={1} />

      <FxCanvas layers={["stars", "sparkles", "petals"]} />

      {/* sparkles around the hourglass heart & the moon */}
      <Twinkle x="18%" y="33%" size={16} delay={0.2} />
      <Twinkle x="35%" y="36%" size={12} delay={1.1} duration={2.9} />
      <Twinkle x="30%" y="45%" size={10} delay={1.9} duration={2.1} />
      <Twinkle x="20%" y="47%" size={13} delay={0.7} duration={3.2} />
      <Twinkle x="63%" y="9%" size={11} delay={1.4} duration={3.4} />
      <Twinkle x="35%" y="16%" size={9} delay={2.3} duration={2.6} />
      <Twinkle x="24%" y="60%" size={10} delay={0.4} duration={2.4} />

      {/* ------- title block (clear of moon & palace glow) ------- */}
      <RevealGroup className="absolute top-[24%] right-[2%] z-10 w-[57%] text-center">
        <Reveal>
          <p className="font-caps text-[length:calc(2.95*var(--u))] leading-[1.7] tracking-[0.2em] text-cream text-glow">
            {EVENT.tagline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </Reveal>
        <Reveal className="mt-[calc(1.6*var(--u))] flex justify-center">
          <HeartIcon className="animate-heartbeat h-[calc(3.3*var(--u))] w-[calc(3.3*var(--u))] text-gold-300 drop-shadow-[0_0_6px_rgba(255,210,120,.9)]" />
        </Reveal>
        <Reveal variant={zoomIn} className="mt-[calc(0.8*var(--u))] -translate-x-[12%]">
          <span className="gold-text font-script text-[length:calc(13.8*var(--u))] leading-[1.05] whitespace-nowrap">
            {EVENT.titleScript[0]}
          </span>
        </Reveal>
        <Reveal variant={zoomIn} className="-mt-[calc(4.2*var(--u))] translate-x-[2%]">
          <span className="gold-text font-script text-[length:calc(13.8*var(--u))] leading-[1.05] whitespace-nowrap">
            {EVENT.titleScript[1]}
          </span>
        </Reveal>
        <Reveal className="-mt-[calc(1*var(--u))] flex justify-center">
          <HeartIcon className="animate-heartbeat h-[calc(3.3*var(--u))] w-[calc(3.3*var(--u))] text-gold-300 drop-shadow-[0_0_6px_rgba(255,210,120,.9)]" />
        </Reveal>
        <Reveal>
          <span className="font-serif text-[length:calc(8.6*var(--u))] leading-tight tracking-[0.04em] text-cream text-glow">
            {EVENT.titleSerif}
          </span>
        </Reveal>
        <Reveal className="mt-[calc(0.8*var(--u))] flex justify-center">
          <HeartDivider width="70%" delay={1.9} />
        </Reveal>
      </RevealGroup>

      {/* ------- bottom invite line ------- */}
      <RevealGroup delay={2.3} className="absolute right-[3%] bottom-[14.8%] z-10 w-[56%] text-center">
        <Reveal>
          <p className="font-serif text-[length:calc(4.3*var(--u))] leading-snug italic text-cream text-glow">
            {EVENT.coverInvite[0]}
            <br />
            {EVENT.coverInvite[1]}
          </p>
        </Reveal>
      </RevealGroup>

      {/* ------- swipe hint ------- */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.4, duration: 1 }}
        className="absolute inset-x-0 bottom-[9.8%] z-10 flex items-center justify-center gap-1 font-serif text-[length:calc(3.6*var(--u))] tracking-wide text-gold-200/90 italic text-glow"
      >
        <span>Swipe to open the invitation</span>
        <ChevronIcon className="animate-bounce-x h-[calc(3.8*var(--u))] w-[calc(3.8*var(--u))]" />
      </motion.div>
    </>
  );
}
