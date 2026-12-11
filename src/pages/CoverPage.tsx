import { motion } from "framer-motion";
import hourglassVideo from "@/assets/hourglass.webm";
import coverBg from "@/assets/scene/cover-bg.webp";
import coverHourglass from "@/assets/scene/cover-hourglass.webp";
import coverMoon from "@/assets/scene/cover-moon.webp";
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
        {/* breathing lunar glow aligned over the moon */}
        <img
          src={coverMoon}
          alt=""
          aria-hidden
          className="animate-moon absolute top-[14.2%] left-[49.8%] w-[40.5%] -translate-x-1/2 -translate-y-1/2"
        />

        {/* contact shadow & warm amber reflection grounding the hourglass pedestal onto the open wooden dock */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[73.4%] left-[8.5%] h-[4.5%] w-[41%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(3,2,1,0.95)_0%,rgba(8,4,1,0.72)_50%,transparent_78%)] blur-[3px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-[74.8%] left-[12%] h-[3.8%] w-[34%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,188,82,0.24)_0%,transparent_72%)] blur-md"
        />

        {/* animated hourglass resting solidly on the open wooden dock clear of the left roses */}
        <ChromaVideo
          src={hourglassVideo}
          poster={coverHourglass}
          className="pointer-events-none absolute top-[27.2%] left-[4.8%] aspect-[9/16] w-[48.5%]"
        />
      </SceneFrame>

      {/* readability gradients + right-side sky/palace & lower-right scrims for crisp text contrast */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(5,8,30,0.58)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_64%_50%_at_72%_43%,rgba(4,7,24,0.72)_0%,rgba(4,7,24,0.38)_58%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_62%_30%_at_70%_79%,rgba(4,7,24,0.78)_0%,rgba(4,7,24,0.38)_60%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[34%] bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-transparent" />

      {/* light sources that breathe & flicker */}
      <Glow x="49.8%" y="14.2%" size="58cqw" color="rgba(255,218,140,0.45)" duration={6.5} />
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
      <RevealGroup className="absolute top-[25%] right-[2%] z-10 w-[57%] text-center">
        <Reveal>
          <p className="font-caps text-[length:calc(3.1*var(--u))] font-semibold leading-[1.65] tracking-[0.2em] text-cream text-glow">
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
        <Reveal variant={zoomIn} className="mt-[calc(0.8*var(--u))] -translate-x-[4%]">
          <span className="gold-text font-script text-[length:calc(10.8*var(--u))] leading-[1.08] whitespace-nowrap">
            {EVENT.titleScript[0]}
          </span>
        </Reveal>
        <Reveal variant={zoomIn} className="-mt-[calc(2*var(--u))] translate-x-0">
          <span className="gold-text font-script text-[length:calc(9.4*var(--u))] leading-[1.08] whitespace-nowrap">
            {EVENT.titleScript[1]}
          </span>
        </Reveal>
        <Reveal className="-mt-[calc(0.2*var(--u))] flex justify-center">
          <HeartIcon className="animate-heartbeat h-[calc(3.1*var(--u))] w-[calc(3.1*var(--u))] text-gold-300 drop-shadow-[0_0_6px_rgba(255,210,120,.9)]" />
        </Reveal>
        <Reveal>
          <span className="font-serif text-[length:calc(7.2*var(--u))] font-semibold leading-tight tracking-[0.04em] text-cream text-glow">
            {EVENT.titleSerif}
          </span>
        </Reveal>
        <Reveal className="mt-[calc(0.8*var(--u))] flex justify-center">
          <HeartDivider width="70%" delay={1.9} />
        </Reveal>
      </RevealGroup>

      {/* ------- bottom invite line ------- */}
      <RevealGroup delay={2.3} className="absolute right-[3%] bottom-[16.2%] z-10 w-[56%] text-center">
        <Reveal>
          <p className="font-serif text-[length:calc(4.1*var(--u))] font-medium leading-snug italic text-cream text-glow">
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
        className="absolute inset-x-0 bottom-[11.2%] z-10 flex items-center justify-center gap-1 font-serif text-[length:calc(3.55*var(--u))] font-medium tracking-wide text-gold-100 italic text-glow"
      >
        <span>Swipe to open the invitation</span>
        <ChevronIcon className="animate-bounce-x h-[calc(3.8*var(--u))] w-[calc(3.8*var(--u))]" />
      </motion.div>
    </>
  );
}
