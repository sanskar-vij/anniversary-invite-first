import { motion } from "framer-motion";
import bgRsvp from "@/assets/bg-rsvp.jpg";
import FxCanvas from "@/components/FxCanvas";
import { Glow, SceneFrame, Twinkle } from "@/components/Effects";
import { HeartDivider, HeartIcon } from "@/components/Ornament";
import { Reveal, RevealGroup, zoomIn } from "@/components/Reveal";
import { EVENT } from "@/data/event";

export default function RsvpPage({ onRsvp }: { onRsvp: () => void }) {
  return (
    <>
      <SceneFrame bgSrc={bgRsvp} />

      {/* soft readability vignette + subtle right-side sky/patio scrims */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(5,8,30,0.48)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_50%_28%_at_72%_23%,rgba(5,8,28,0.42)_0%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_54%_32%_at_72%_80%,rgba(5,8,28,0.65)_0%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[28%] bg-gradient-to-t from-navy-950/75 via-navy-950/30 to-transparent" />

      {/* lanterns, candles, fireworks & palace glow */}
      <Glow x="19%" y="31%" size="18cqw" color="rgba(255,190,90,0.8)" kind="flicker" duration={2.9} delay={0.2} />
      <Glow x="31%" y="21%" size="18cqw" color="rgba(255,190,90,0.8)" kind="flicker" duration={3.3} delay={0.8} />
      <Glow x="8.5%" y="83%" size="26cqw" color="rgba(255,185,80,0.85)" kind="flicker" duration={2.5} />
      <Glow x="23%" y="87%" size="20cqw" color="rgba(255,185,80,0.85)" kind="flicker" duration={2.2} delay={0.5} />
      <Glow x="75%" y="57%" size="8cqw" color="rgba(255,190,90,0.8)" kind="flicker" duration={2.4} delay={0.4} />
      <Glow x="81%" y="59%" size="10cqw" color="rgba(255,190,90,0.8)" kind="flicker" duration={2.8} delay={1.0} />
      <Glow x="89%" y="61%" size="10cqw" color="rgba(255,190,90,0.8)" kind="flicker" duration={2.6} delay={0.7} />
      <Glow x="41%" y="24%" size="34cqw" color="rgba(255,205,120,0.38)" duration={3.8} />
      <Glow x="91%" y="52%" size="28cqw" color="rgba(255,205,120,0.42)" duration={5.5} />

      <FxCanvas layers={["stars", "sparkles", "fireworks", "hearts"]} />

      <Twinkle x="28%" y="14%" size={12} delay={0.4} />
      <Twinkle x="44%" y="20%" size={11} delay={1.4} duration={2.8} />
      <Twinkle x="37%" y="30%" size={10} delay={2.2} duration={2.4} />
      <Twinkle x="19%" y="28%" size={9} delay={0.7} duration={2.6} />
      <Twinkle x="31%" y="19%" size={9} delay={1.8} duration={2.9} />
      <Twinkle x="88%" y="49%" size={11} delay={0.9} duration={3.2} />

      {/* ------- header (positioned in open upper-right starry sky) ------- */}
      <RevealGroup className="absolute top-[10%] right-[3%] left-[47%] z-10 text-center">
        <Reveal>
          <p className="font-serif text-[length:calc(3.4*var(--u))] leading-snug italic text-cream text-glow">
            {EVENT.rsvpIntro[0]}
            <br />
            {EVENT.rsvpIntro[1]}
          </p>
        </Reveal>
        <Reveal className="mt-[calc(1.6*var(--u))] flex justify-center">
          <HeartIcon className="animate-heartbeat h-[calc(3.1*var(--u))] w-[calc(3.1*var(--u))] text-gold-300 drop-shadow-[0_0_6px_rgba(255,210,120,.9)]" />
        </Reveal>
        <Reveal variant={zoomIn}>
          <span className="gold-text font-script text-[length:calc(7*var(--u))] leading-[1.1] whitespace-nowrap">
            Kindly RSVP
          </span>
        </Reveal>
        <Reveal className="-mt-[calc(1.2*var(--u))]">
          <span className="font-serif text-[length:calc(5*var(--u))] leading-none tracking-[0.03em] text-cream text-glow">
            by {EVENT.rsvpBy}
          </span>
        </Reveal>
        <Reveal className="mt-[calc(1.4*var(--u))] flex justify-center">
          <HeartDivider width="68%" delay={1.7} />
        </Reveal>
      </RevealGroup>

      {/* ------- footer (positioned in open dark lower-right patio) ------- */}
      <RevealGroup delay={1.8} className="absolute right-[3%] bottom-[10%] left-[48%] z-10 text-center">
        <Reveal>
          <p className="font-serif text-[length:calc(3.4*var(--u))] leading-snug italic text-cream text-glow">
            {EVENT.rsvpOutro[0]}
            <br />
            {EVENT.rsvpOutro[1]}
          </p>
        </Reveal>
        <Reveal variant={zoomIn} className="mt-[calc(1.4*var(--u))]">
          <span className="gold-text font-script text-[length:calc(9.6*var(--u))] leading-[1.1] whitespace-nowrap">
            With Love
          </span>
        </Reveal>
        <Reveal className="mx-auto -mt-[calc(0.9*var(--u))] h-px w-[50%] bg-gradient-to-r from-transparent via-gold-300 to-transparent shadow-[0_0_8px_rgba(255,210,120,.8)]" />
        <Reveal className="mt-[calc(3.2*var(--u))] flex justify-center">
          <motion.button
            type="button"
            onClick={onRsvp}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="animate-ring cursor-pointer rounded-full border border-gold-400 bg-navy-950/75 px-[calc(5*var(--u))] py-[calc(1.8*var(--u))] font-serif text-[length:calc(3.5*var(--u))] tracking-[0.16em] text-gold-200 uppercase backdrop-blur-sm"
          >
            Send your RSVP
          </motion.button>
        </Reveal>
      </RevealGroup>
    </>
  );
}
