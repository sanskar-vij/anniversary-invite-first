import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

export type FxLayer = "stars" | "sparkles" | "petals" | "hearts" | "fireworks";

interface FxCanvasProps {
  layers: FxLayer[];
  className?: string;
  density?: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}
interface Sparkle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
}
interface Petal {
  x: number;
  y: number;
  w: number;
  h: number;
  vy: number;
  rot: number;
  vr: number;
  phase: number;
  amp: number;
  hue: number;
}
interface Heart {
  x: number;
  y: number;
  s: number;
  vy: number;
  phase: number;
  alpha: number;
}
interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  color: string;
}
interface Firework {
  x: number;
  y: number;
  ty: number;
  vy: number;
  state: "rising" | "burst";
  color: string;
  flash: number;
  sparks: Spark[];
  trail: { x: number; y: number }[];
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const PALETTE = ["#ffd98a", "#fff1c9", "#f7b267", "#ffe9a8", "#f6c1d1", "#ffffff"];

function heartPath(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.4);
  ctx.bezierCurveTo(x - s * 0.62, y - s * 0.02, x - s * 0.46, y - s * 0.56, x, y - s * 0.2);
  ctx.bezierCurveTo(x + s * 0.46, y - s * 0.56, x + s * 0.62, y - s * 0.02, x, y + s * 0.4);
  ctx.closePath();
}

export default function FxCanvas({ layers, className, density = 1 }: FxCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = layers.join("|");

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const host = canvas.parentElement ?? document.body;
    const active = new Set(key.split("|") as FxLayer[]);
    const has = (l: FxLayer) => active.has(l);

    let w = 1;
    let h = 1;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let stars: Star[] = [];
    let sparkles: Sparkle[] = [];
    let petals: Petal[] = [];
    let hearts: Heart[] = [];
    let fireworks: Firework[] = [];
    let nextFirework = 400;

    const newSparkle = (seed = false): Sparkle => ({
      x: Math.random() * w,
      y: seed ? Math.random() * h : h + 8,
      r: rand(0.7, 2.4),
      vx: rand(-0.12, 0.12),
      vy: rand(0.08, 0.32),
      phase: Math.random() * Math.PI * 2,
      speed: rand(0.02, 0.05),
    });
    const newPetal = (seed = false): Petal => ({
      x: Math.random() * w * 0.85,
      y: seed ? Math.random() * h : -16,
      w: rand(3, 5),
      h: rand(5, 8),
      vy: rand(0.35, 0.85),
      rot: Math.random() * Math.PI * 2,
      vr: rand(-0.03, 0.03),
      phase: Math.random() * Math.PI * 2,
      amp: rand(0.3, 0.8),
      hue: rand(335, 350),
    });
    const newHeart = (seed = false): Heart => ({
      x: rand(0.08, 0.92) * w,
      y: seed ? Math.random() * h : h + 16,
      s: rand(5, 11),
      vy: rand(0.22, 0.55),
      phase: Math.random() * Math.PI * 2,
      alpha: rand(0.35, 0.8),
    });
    const newFirework = (immediateBurst = false): Firework => {
      const ty = rand(0.11, 0.36) * h;
      const y0 = h * 0.54;
      const f: Firework = {
        x: rand(0.18, 0.56) * w,
        y: immediateBurst ? ty : y0,
        ty,
        vy: (y0 - ty) / rand(34, 48),
        state: immediateBurst ? "burst" : "rising",
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        flash: immediateBurst ? 1 : 0,
        sparks: [],
        trail: [],
      };
      if (immediateBurst) burst(f);
      return f;
    };
    const burst = (f: Firework) => {
      f.flash = 1;
      const n = Math.round(rand(75, 115));
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 3.8 * Math.sqrt(Math.random()) + 0.45;
        f.sparks.push({
          x: f.x,
          y: f.y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 0,
          maxLife: rand(60, 105),
          r: rand(0.9, 2.2),
          color: Math.random() < 0.78 ? f.color : "#ffffff",
        });
      }
    };

    const init = () => {
      stars = has("stars")
        ? Array.from(
            { length: Math.round(70 * density) },
            (): Star => ({
              x: Math.random() * w,
              y: Math.random() * h * 0.6,
              r: rand(0.5, 1.5),
              phase: Math.random() * Math.PI * 2,
              speed: rand(0.5, 1.6),
            }),
          )
        : [];
      sparkles = has("sparkles")
        ? Array.from({ length: Math.round(34 * density) }, () => newSparkle(true))
        : [];
      petals = has("petals")
        ? Array.from({ length: Math.round(14 * density) }, () => newPetal(true))
        : [];
      hearts = has("hearts")
        ? Array.from({ length: Math.round(10 * density) }, () => newHeart(true))
        : [];
      fireworks = has("fireworks") ? [newFirework(true), newFirework()] : [];
      nextFirework = 650;
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };
    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(host);

    let last = performance.now();
    let t = 0;
    let raf = 0;

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 16.667, 2.5);
      last = now;
      t += dt;
      ctx.clearRect(0, 0, w, h);

      // twinkling stars
      if (stars.length) {
        ctx.fillStyle = "#fff7e0";
        for (const s of stars) {
          const a = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(t * 0.03 * s.speed + s.phase));
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // golden floating sparkles
      for (let i = 0; i < sparkles.length; i++) {
        const p = sparkles[i];
        p.y -= p.vy * dt;
        p.x += (p.vx + Math.sin(t * p.speed + p.phase) * 0.2) * dt;
        if (p.y < -10) {
          sparkles[i] = newSparkle();
          continue;
        }
        const a = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * p.speed * 2 + p.phase));
        ctx.globalAlpha = a * 0.95;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        g.addColorStop(0, "rgba(255,242,205,1)");
        g.addColorStop(0.35, "rgba(255,212,125,0.65)");
        g.addColorStop(1, "rgba(255,200,100,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // falling cherry petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy * dt;
        p.x += Math.sin(t * 0.02 + p.phase) * p.amp * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 20) {
          petals[i] = newPetal();
          continue;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = 0.85;
        const g = ctx.createLinearGradient(-p.w, 0, p.w, 0);
        g.addColorStop(0, `hsl(${p.hue} 90% 90%)`);
        g.addColorStop(1, `hsl(${p.hue} 80% 76%)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, -p.h);
        ctx.quadraticCurveTo(p.w * 1.4, -p.h * 0.2, 0, p.h);
        ctx.quadraticCurveTo(-p.w * 1.4, -p.h * 0.2, 0, -p.h);
        ctx.fill();
        ctx.restore();
      }

      // rising golden hearts
      for (let i = 0; i < hearts.length; i++) {
        const p = hearts[i];
        p.y -= p.vy * dt;
        p.x += Math.sin(t * 0.025 + p.phase) * 0.4 * dt;
        if (p.y < -20) {
          hearts[i] = newHeart();
          continue;
        }
        const fade = Math.min(1, (h - p.y) / 90) * Math.min(1, (p.y + 20) / 140);
        ctx.globalAlpha = p.alpha * Math.max(0, fade);
        ctx.fillStyle = "#f8d98c";
        ctx.shadowColor = "rgba(255,210,120,0.9)";
        ctx.shadowBlur = 10;
        heartPath(ctx, p.x, p.y, p.s);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // fireworks
      if (has("fireworks")) {
        nextFirework -= dt * 16.667;
        if (nextFirework <= 0) {
          fireworks.push(newFirework());
          nextFirework = rand(750, 1450);
        }
        for (let i = fireworks.length - 1; i >= 0; i--) {
          const f = fireworks[i];
          if (f.state === "rising") {
            f.y -= f.vy * dt;
            f.trail.push({ x: f.x + Math.sin(t * 0.3) * 0.6, y: f.y });
            if (f.trail.length > 10) f.trail.shift();
            ctx.globalAlpha = 0.92;
            ctx.strokeStyle = f.color;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(f.trail[0].x, f.trail[0].y);
            for (const p of f.trail) ctx.lineTo(p.x, p.y);
            ctx.stroke();
            if (f.y <= f.ty) {
              f.state = "burst";
              burst(f);
            }
          } else {
            if (f.flash > 0.01) {
              f.flash *= Math.pow(0.86, dt);
              const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 38 * (1.2 - f.flash * 0.4));
              g.addColorStop(0, "rgba(255, 245, 210, 0.75)");
              g.addColorStop(0.4, "rgba(255, 200, 110, 0.25)");
              g.addColorStop(1, "rgba(255, 180, 80, 0)");
              ctx.globalAlpha = f.flash;
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(f.x, f.y, 42, 0, Math.PI * 2);
              ctx.fill();
            }
            let alive = false;
            for (const s of f.sparks) {
              if (s.life >= s.maxLife) continue;
              alive = true;
              s.life += dt;
              const fr = Math.pow(0.97, dt);
              s.vx *= fr;
              s.vy = s.vy * fr + 0.032 * dt;
              s.x += s.vx * dt;
              s.y += s.vy * dt;
              const progress = s.life / s.maxLife;
              const twinkle = progress > 0.55 ? 0.5 + 0.5 * Math.sin(t * 0.7 + s.x) : 1;
              const a = (1 - progress) * twinkle;
              ctx.globalAlpha = a;
              ctx.fillStyle = s.color;
              ctx.shadowColor = f.color;
              ctx.shadowBlur = 6;
              ctx.beginPath();
              ctx.arc(s.x, s.y, s.r * (0.5 + 0.5 * a), 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.shadowBlur = 0;
            if (!alive) fireworks.splice(i, 1);
          }
        }
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [key, density]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 z-[3]", className)}
    />
  );
}
