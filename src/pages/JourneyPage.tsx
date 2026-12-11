import { useState, type ReactNode } from "react";
import filmVideo from "@/assets/film.webm";
import hangingLantern from "@/assets/scene/hanging-lantern.webp";
import journeyBg from "@/assets/scene/journey-bg.webp";
import journeyCamera from "@/assets/scene/journey-camera.webp";
import journeyFilmstrip from "@/assets/scene/journey-filmstrip.webp";
import { ChromaVideo } from "@/components/ChromaVideo";
import FxCanvas from "@/components/FxCanvas";
import { Glow, SceneFrame, Twinkle } from "@/components/Effects";
import { HeartDivider, HeartIcon, InfinityIcon, StarIcon } from "@/components/Ornament";
import { Reveal, RevealGroup, slideLeft, zoomIn } from "@/components/Reveal";
import { EVENT } from "@/data/event";

interface FeatureProps {
  icon: ReactNode;
  line1: string;
  line2: string;
  delay: number;
}

function Feature({ icon, line1, line2, delay }: FeatureProps) {
  return (
    <div className="flex items-center gap-[calc(2.2*var(--u))]">
      <div
        className="animate-float relative shrink-0 text-gold-300 drop-shadow-[0_0_8px_rgba(255,210,120,.75)] [&>svg]:h-[calc(8.4*var(--u))] [&>svg]:w-[calc(8.4*var(--u))]"
        style={{ animationDelay: `${delay}s` }}
      >
        {icon}
        <Twinkle x="8%" y="10%" size={9} delay={delay + 0.4} duration={2.6} />
        <Twinkle x="96%" y="88%" size={7} delay={delay + 1.5} duration={3} />
      </div>
      <div className="font-serif leading-[1.15] whitespace-nowrap text-cream text-glow">
        <div className="text-[length:calc(5*var(--u))] font-semibold">{line1}</div>
        <div className="text-[length:calc(3.65*var(--u))] font-medium text-gold-100">{line2}</div>
      </div>
    </div>
  );
}

export default function JourneyPage() {
  const [filmReady, setFilmReady] = useState(false);
  const icons = [<HeartIcon key="h" />, <StarIcon key="s" />, <InfinityIcon key="i" />];

  return (
    <>
      <SceneFrame bgSrc={journeyBg}>
        {/* static fallback until the animated filmstrip video decodes its first frame */}
        {!filmReady && (
          <img
            src={journeyFilmstrip}
            alt=""
            aria-hidden
            className="absolute top-0 left-0 w-[48.57%]"
          />
        )}

        {/* animated spiraling memory filmstrip video flowing behind the camera */}
        <ChromaVideo
          src={filmVideo}
          mode="green"
          onReady={() => setFilmReady(true)}
          className="absolute top-[1.5%] -left-[4%] aspect-[9/16] w-[67%] [mask-image:linear-gradient(to_bottom,black_82%,transparent_97%)]"
        />

        {/* clean swaying hanging lamp (clear of title & top-right music button) */}
        <img
          src={hangingLantern}
          alt=""
          aria-hidden
          className="animate-sway absolute -top-[2%] left-[80%] w-[11%] origin-top [animation-duration:5.5s]"
        />

        {/* vintage film camera seated cleanly on the velvet ledge */}
        <img
          src={journeyCamera}
          alt=""
          aria-hidden
          className="absolute top-[61.48%] left-0 w-[40.06%] drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)]"
        />
      </SceneFrame>

      {/* readability gradients + localized dark sky/water scrims behind text */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(5,8,30,0.54)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_62%_50%_at_70%_35%,rgba(4,7,24,0.72)_0%,rgba(4,7,24,0.34)_60%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_56%_30%_at_72%_82%,rgba(4,7,24,0.88)_0%,rgba(4,7,24,0.48)_58%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[36%] bg-gradient-to-t from-navy-950/84 via-navy-950/36 to-transparent" />

      {/* lantern, candles & film-strip glow */}
      <Glow x="85.5%" y="12%" size="26cqw" color="rgba(255,195,95,0.75)" kind="flicker" duration={3.2} />
      <Glow x="41%" y="83%" size="15cqw" color="rgba(255,180,70,0.85)" kind="flicker" duration={2.3} />
      <Glow x="52%" y="86%" size="13cqw" color="rgba(255,180,70,0.85)" kind="flicker" duration={2.7} delay={0.6} />
      <Glow x="14%" y="9%" size="28cqw" color="rgba(255,170,90,0.45)" duration={4.2} />
      <Glow x="12%" y="22%" size="30cqw" color="rgba(255,150,80,0.45)" duration={5} delay={1} />
      <Glow x="18%" y="33%" size="30cqw" color="rgba(255,160,80,0.45)" duration={4.6} delay={2} />
      <Glow x="14%" y="48%" size="32cqw" color="rgba(255,150,80,0.45)" duration={5.4} delay={0.5} />
      <Glow x="20%" y="62%" size="30cqw" color="rgba(255,160,80,0.45)" duration={4.4} delay={1.6} />
      <Glow x="80%" y="66%" size="38cqw" color="rgba(255,200,110,0.3)" duration={6} />

      <FxCanvas layers={["stars", "sparkles"]} />

      {/* sparkles running along the film strip edge */}
      <Twinkle x="22%" y="7%" size={12} delay={0.1} />
      <Twinkle x="30%" y="19%" size={10} delay={0.6} duration={2.7} />
      <Twinkle x="4%" y="27%" size={11} delay={1.1} duration={2.3} />
      <Twinkle x="33%" y="34%" size={13} delay={1.6} duration={3} />
      <Twinkle x="5%" y="43%" size={9} delay={2.1} duration={2.5} />
      <Twinkle x="36%" y="49%" size={12} delay={2.6} duration={2.8} />
      <Twinkle x="7%" y="56%" size={10} delay={3.1} duration={2.2} />
      <Twinkle x="30%" y="66%" size={11} delay={3.6} duration={2.9} />
      <Twinkle x="60%" y="30%" size={9} delay={1.3} duration={3.3} />
      <Twinkle x="78%" y="45%" size={8} delay={2.4} duration={3.1} />

      {/* ------- title (centered in open sky between filmstrip and lantern) ------- */}
      <RevealGroup className="absolute top-[4.5%] right-[19%] left-[32%] z-10 text-center">
        <Reveal variant={zoomIn}>
          <h1 className="gold-text font-script text-[length:calc(8.6*var(--u))] leading-[1.15] whitespace-nowrap">
            Our Journey
          </h1>
        </Reveal>
        <Reveal className="-mt-[calc(1*var(--u))] flex justify-center">
          <HeartDivider width="68%" delay={0.6} />
        </Reveal>
      </RevealGroup>

      {/* ------- three promises ------- */}
      <RevealGroup
        delay={0.6}
        stagger={0.18}
        className="absolute top-[23.5%] right-[3%] left-[47%] z-10 flex flex-col gap-[calc(4.6*var(--u))]"
      >
        {EVENT.journey.map((item, i) => (
          <Reveal key={item.line1} variant={slideLeft}>
            <Feature icon={icons[i]} line1={item.line1} line2={item.line2} delay={i * 0.45} />
          </Reveal>
        ))}
      </RevealGroup>

      {/* ------- closing line (positioned over open calm lake, clear of candles & palace) ------- */}
      <RevealGroup delay={1.35} className="absolute top-[63%] right-[3%] left-[47%] z-10 text-center">
        <Reveal variant={zoomIn}>
          <span className="gold-text font-script text-[length:calc(5.8*var(--u))] leading-[1.12] whitespace-nowrap">
            Let's Celebrate
          </span>
        </Reveal>
        <Reveal variant={zoomIn} className="-mt-[calc(0.6*var(--u))]">
          <span className="gold-text font-script text-[length:calc(4.6*var(--u))] leading-[1.12] whitespace-nowrap">
            Our First Anniversary !
          </span>
        </Reveal>
        <Reveal className="-mt-[calc(0.4*var(--u))] flex justify-center">
          <HeartDivider width="66%" delay={1.9} />
        </Reveal>
      </RevealGroup>
    </>
  );
}
