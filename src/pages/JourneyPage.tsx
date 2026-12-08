import { useState, type ReactNode } from "react";
import filmVideo from "@/assets/film.webm";
import journeyBg from "@/assets/scene/journey-bg.webp";
import journeyCamera from "@/assets/scene/journey-camera.webp";
import journeyCandlesRoses from "@/assets/scene/journey-candles-roses.webp";
import journeyFilmstrip from "@/assets/scene/journey-filmstrip.webp";
import journeyLantern from "@/assets/scene/journey-lantern.webp";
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
    <div className="flex items-center gap-[calc(2.8*var(--u))]">
      <div
        className="animate-float relative shrink-0 text-gold-300 drop-shadow-[0_0_8px_rgba(255,210,120,.75)] [&>svg]:h-[calc(9.2*var(--u))] [&>svg]:w-[calc(9.2*var(--u))]"
        style={{ animationDelay: `${delay}s` }}
      >
        {icon}
        <Twinkle x="8%" y="10%" size={9} delay={delay + 0.4} duration={2.6} />
        <Twinkle x="96%" y="88%" size={7} delay={delay + 1.5} duration={3} />
      </div>
      <div className="font-serif leading-[1.12] whitespace-nowrap text-cream text-glow">
        <div className="text-[length:calc(5.4*var(--u))] font-medium">{line1}</div>
        <div className="text-[length:calc(4.15*var(--u))]">{line2}</div>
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

        {/* animated spiraling memory filmstrip video replacing the static filmstrip image */}
        <ChromaVideo
          src={filmVideo}
          mode="green"
          onReady={() => setFilmReady(true)}
          className="absolute top-[1.5%] -left-[4%] aspect-[9/16] w-[67%] [mask-image:linear-gradient(to_bottom,black_88%,transparent_99%)]"
        />

        {/* hanging lamp */}
        <img
          src={journeyLantern}
          alt=""
          aria-hidden
          className="animate-sway absolute top-0 left-[77.36%] w-[22.64%] origin-top [animation-duration:5.5s]"
        />

        {/* vintage film camera */}
        <img
          src={journeyCamera}
          alt=""
          aria-hidden
          className="absolute top-[61.48%] left-0 w-[40.06%]"
        />

        {/* foreground candles & white roses */}
        <img
          src={journeyCandlesRoses}
          alt=""
          aria-hidden
          className="animate-bob absolute top-[75.24%] left-0 w-[80.98%] origin-bottom-left"
        />
      </SceneFrame>

      {/* readability gradients + localized dark sky/water scrims behind text */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(5,8,30,0.52)_100%)]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[18%] bg-gradient-to-r from-navy-950/70 to-transparent" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_55%_28%_at_72%_83%,rgba(5,8,28,0.82)_0%,rgba(5,8,28,0.44)_58%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[34%] bg-gradient-to-t from-navy-950/78 via-navy-950/32 to-transparent" />

      {/* lantern, candles & film-strip glow */}
      <Glow x="91%" y="11%" size="34cqw" color="rgba(255,195,95,0.75)" kind="flicker" duration={3.2} />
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
      <RevealGroup className="absolute top-[4%] right-[17%] left-[24%] z-10 text-center">
        <Reveal variant={zoomIn}>
          <h1 className="gold-text font-script text-[length:calc(14.5*var(--u))] leading-[1.15] whitespace-nowrap">
            Our Journey
          </h1>
        </Reveal>
        <Reveal className="-mt-[calc(1.5*var(--u))] flex justify-center">
          <HeartDivider width="72%" delay={1.1} />
        </Reveal>
      </RevealGroup>

      {/* ------- three promises ------- */}
      <RevealGroup
        delay={1.3}
        stagger={0.3}
        className="absolute top-[25%] right-[2%] left-[46%] z-10 flex flex-col gap-[calc(5.8*var(--u))]"
      >
        {EVENT.journey.map((item, i) => (
          <Reveal key={item.line1} variant={slideLeft}>
            <Feature icon={icons[i]} line1={item.line1} line2={item.line2} delay={i * 0.7} />
          </Reveal>
        ))}
      </RevealGroup>

      {/* ------- closing line (clear of candles on the bottom-left) ------- */}
      <RevealGroup delay={2.5} className="absolute right-[2%] bottom-[12%] left-[39%] z-10 text-center">
        <Reveal variant={zoomIn}>
          <span className="gold-text font-script text-[length:calc(7.8*var(--u))] leading-[1.1] whitespace-nowrap">
            Let's Celebrate
          </span>
        </Reveal>
        <Reveal variant={zoomIn} className="-mt-[calc(2*var(--u))]">
          <span className="gold-text font-script text-[length:calc(7.1*var(--u))] leading-[1.1] whitespace-nowrap">
            Our First Anniversary !
          </span>
        </Reveal>
        <Reveal className="-mt-[calc(0.8*var(--u))] flex justify-center">
          <HeartDivider width="68%" delay={3.4} />
        </Reveal>
      </RevealGroup>
    </>
  );
}
