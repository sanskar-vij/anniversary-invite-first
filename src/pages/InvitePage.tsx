import type { ReactNode } from "react";
import inviteBg from "@/assets/scene/invite-bg.webp";
import inviteBottomFlowers from "@/assets/scene/invite-bottom-flowers.webp";
import inviteChampagne from "@/assets/scene/invite-champagne.webp";
import inviteLantern1 from "@/assets/scene/invite-lantern-1.webp";
import inviteLantern2 from "@/assets/scene/invite-lantern-2.webp";
import inviteTopFlowers from "@/assets/scene/invite-top-flowers.webp";
import FxCanvas from "@/components/FxCanvas";
import { Glow, SceneFrame, Twinkle } from "@/components/Effects";
import { CalendarIcon, ClockIcon, HeartDivider, HeartIcon, PinIcon } from "@/components/Ornament";
import { Reveal, RevealGroup, slideLeft, zoomIn } from "@/components/Reveal";
import { EVENT } from "@/data/event";

interface DetailRowProps {
  icon: ReactNode;
  label: string;
  value: string;
  sub: string;
}

function DetailRow({ icon, label, value, sub }: DetailRowProps) {
  return (
    <div className="flex items-start gap-[calc(2.4*var(--u))] text-left">
      <span className="mt-[calc(0.3*var(--u))] shrink-0 text-gold-300 drop-shadow-[0_0_6px_rgba(255,210,120,0.65)] [&>svg]:h-[calc(4.3*var(--u))] [&>svg]:w-[calc(4.3*var(--u))]">
        {icon}
      </span>
      <div className="min-w-0 font-serif leading-tight text-cream">
        <div className="flex flex-wrap items-baseline gap-x-[calc(1.3*var(--u))]">
          <span className="text-[length:calc(3.1*var(--u))] font-semibold tracking-wider text-gold-200 uppercase">
            {label}
          </span>
          <span className="text-[length:calc(3.8*var(--u))] font-medium text-cream text-glow">{value}</span>
        </div>
        <div className="text-[length:calc(2.9*var(--u))] italic text-gold-100/85">{sub}</div>
      </div>
    </div>
  );
}

export default function InvitePage() {
  return (
    <>
      <SceneFrame bgSrc={inviteBg}>
        {/* champagne flutes */}
        <img
          src={inviteChampagne}
          alt=""
          aria-hidden
          className="absolute top-[57.3%] left-[3.61%] w-[40.7%]"
        />

        {/* top-right hanging lamps */}
        <img
          src={inviteLantern1}
          alt=""
          aria-hidden
          className="animate-sway absolute top-0 left-[75.8%] w-[14.56%] origin-top [animation-duration:5.2s]"
        />
        <img
          src={inviteLantern2}
          alt=""
          aria-hidden
          className="animate-sway absolute top-0 left-[87.46%] w-[12.54%] origin-top [animation-delay:1.1s] [animation-duration:5.9s]"
        />

        {/* top-left white roses & trailing blossoms */}
        <img
          src={inviteTopFlowers}
          alt=""
          aria-hidden
          className="animate-breeze absolute top-0 left-0 w-[76.73%] origin-top-left"
        />

        {/* bottom-right roses & leaves */}
        <img
          src={inviteBottomFlowers}
          alt=""
          aria-hidden
          className="animate-bob absolute top-[70.75%] left-[48.67%] w-[51.33%] origin-bottom-right"
        />
      </SceneFrame>

      {/* soft vignette + central sky scrim for crisp text legibility */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(5,8,30,0.48)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_52%_36%_at_52%_33%,rgba(6,10,30,0.62)_0%,rgba(6,10,30,0.28)_58%,transparent_100%)]" />

      {/* lanterns, champagne bubbles & candle flicker */}
      <Glow x="83%" y="12%" size="28cqw" color="rgba(255,190,90,0.75)" kind="flicker" duration={3.1} />
      <Glow x="94%" y="20%" size="24cqw" color="rgba(255,190,90,0.75)" kind="flicker" duration={2.6} delay={0.8} />
      <Glow x="3%" y="79%" size="18cqw" color="rgba(255,180,70,0.85)" kind="flicker" duration={2.2} delay={0.4} />
      <Glow x="16%" y="64%" size="30cqw" color="rgba(255,205,120,0.45)" duration={4.5} />

      <FxCanvas layers={["stars", "sparkles"]} />

      <Twinkle x="34%" y="10%" size={12} delay={0.3} />
      <Twinkle x="71%" y="22%" size={10} delay={1.5} duration={3} />
      <Twinkle x="14%" y="63%" size={9} delay={0.6} duration={2.2} />
      <Twinkle x="23%" y="65%" size={10} delay={1.4} duration={2.5} />
      <Twinkle x="88%" y="52%" size={11} delay={0.9} duration={2.7} />

      {/* ------- opening line (clear of top-left blossoms & lanterns) ------- */}
      <RevealGroup delay={0.25} className="absolute top-[11.8%] right-[18%] left-[30%] z-10 text-center">
        <Reveal className="flex justify-center">
          <HeartIcon className="animate-heartbeat h-[calc(2.8*var(--u))] w-[calc(2.8*var(--u))] text-gold-300 drop-shadow-[0_0_6px_rgba(255,210,120,.9)]" />
        </Reveal>
        <Reveal className="mt-[calc(0.8*var(--u))]">
          <p className="font-serif text-[length:calc(3.6*var(--u))] leading-snug italic text-cream text-glow">
            {EVENT.inviteIntro[0]}
            <br />
            {EVENT.inviteIntro[1]}
          </p>
        </Reveal>
      </RevealGroup>

      {/* ------- main title, divider & invitation message in open sky ------- */}
      <RevealGroup
        delay={0.55}
        stagger={0.14}
        className="absolute top-[20.5%] right-[7%] left-[15%] z-10 flex flex-col items-center text-center"
      >
        <Reveal variant={zoomIn} className="-translate-x-[6%]">
          <span className="gold-text font-script text-[length:calc(12.2*var(--u))] leading-[1.05] whitespace-nowrap">
            {EVENT.titleScript[0]}
          </span>
        </Reveal>
        <Reveal variant={zoomIn} className="-mt-[calc(4.2*var(--u))] translate-x-[2%]">
          <span className="gold-text font-script text-[length:calc(12.2*var(--u))] leading-[1.05] whitespace-nowrap">
            {EVENT.titleScript[1]}
          </span>
        </Reveal>
        <Reveal className="-mt-[calc(1.2*var(--u))]">
          <span className="font-serif text-[length:calc(7.4*var(--u))] leading-none tracking-[0.05em] text-cream text-glow">
            {EVENT.titleSerif}
          </span>
        </Reveal>
        <Reveal className="mt-[calc(0.7*var(--u))] flex w-full justify-center">
          <HeartDivider width="54%" delay={1.2} />
        </Reveal>
        <Reveal className="mt-[calc(1.6*var(--u))]">
          <p className="font-serif text-[length:calc(3.9*var(--u))] leading-[1.24] text-cream text-glow">
            {EVENT.inviteBody.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </Reveal>
      </RevealGroup>

      {/* ------- translucent event details card (clear of champagne glasses & roses) ------- */}
      <RevealGroup delay={1.55} stagger={0.16} className="absolute top-[58.5%] right-[4.5%] left-[40%] z-10">
        <div className="flex flex-col gap-[calc(1.6*var(--u))] rounded-2xl border border-gold-300/40 bg-navy-950/65 px-[calc(3.4*var(--u))] py-[calc(2.3*var(--u))] shadow-[0_14px_38px_rgba(0,0,0,0.55),inset_0_0_24px_rgba(243,210,122,0.08)] backdrop-blur-md">
          <Reveal variant={slideLeft}>
            <DetailRow icon={<CalendarIcon />} {...EVENT.date} />
          </Reveal>
          <div className="h-px bg-gradient-to-r from-transparent via-gold-300/30 to-transparent" />
          <Reveal variant={slideLeft}>
            <DetailRow icon={<ClockIcon />} {...EVENT.time} />
          </Reveal>
          <div className="h-px bg-gradient-to-r from-transparent via-gold-300/30 to-transparent" />
          <Reveal variant={slideLeft}>
            <DetailRow icon={<PinIcon />} {...EVENT.venue} />
          </Reveal>
        </div>
      </RevealGroup>
    </>
  );
}
