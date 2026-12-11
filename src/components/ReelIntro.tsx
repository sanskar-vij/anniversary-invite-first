import { motion } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import entryDesignBg from "@/assets/scene/entry-design-bg.jpg";
import { Glow, Twinkle } from "@/components/Effects";
import FxCanvas from "@/components/FxCanvas";
import { EVENT } from "@/data/event";

interface ReelIntroProps {
  onUnfold?: () => void;
  onDone: () => void;
}

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform sampler2D u_tex;
uniform float u_time;
uniform float u_roll;
varying vec2 v_uv;

void main() {
  vec2 uv = v_uv;

  // 1. Real liquid water ripple distortion on the bottom lake & candle reflection zone (uv.y < 0.16)
  float waterMask = smoothstep(0.16, 0.04, uv.y);
  float rippleDist = length((uv - vec2(0.54, 0.075)) * vec2(1.0, 2.2));
  float ringWave = sin(rippleDist * 48.0 - u_time * 3.2) * exp(-rippleDist * 5.0);
  float lakeShimmer = sin(uv.y * 95.0 + u_time * 2.4 + sin(uv.x * 18.0 - u_time * 1.1)) * 0.0028;
  uv.x += (lakeShimmer + ringWave * 0.0035) * waterMask;
  uv.y += ringWave * 0.0018 * waterMask;

  vec4 tex = texture2D(u_tex, clamp(uv, 0.0, 1.0));
  float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));

  // 2. Travelling warm projector light shimmer across the 3D golden film reel & curving 35mm filmstrip
  float stripZone = smoothstep(0.46, 0.24, uv.x) * smoothstep(0.20, 0.34, uv.y);
  float stripWaveA = exp(-pow(fract(uv.y * 1.15 - u_time * 0.28) * 3.0 - 1.4, 2.0) * 3.6);
  float stripWaveB = exp(-pow(fract(uv.y * 1.15 - u_time * 0.28 + 0.5) * 3.0 - 1.4, 2.0) * 4.2);
  float reelGlow = (stripWaveA * 0.26 + stripWaveB * 0.16 + u_roll * 0.35) * stripZone * smoothstep(0.22, 0.85, lum);

  // 3. Soft pulsing gold bloom on the water ripples, marquee bulbs, stardust flares & candle reflections
  float lightPulse = 0.5 + 0.5 * sin(u_time * 2.2 + uv.x * 7.0 + uv.y * 4.0);
  float highlightBloom = smoothstep(0.72, 0.98, lum) * (0.14 + 0.12 * lightPulse + u_roll * 0.4);

  vec3 goldTint = vec3(1.0, 0.84, 0.45);
  vec3 rgb = tex.rgb + goldTint * (reelGlow + highlightBloom);

  gl_FragColor = vec4(rgb, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/** WebGL renderer that animates the real pixels of the water ripples, 3D golden film reel, filmstrip & marquee glow. */
function LivingEntryBackdrop({ rolling }: { rolling: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rollingRef = useRef(rolling);
  rollingRef.current = rolling;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: true });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    gl.useProgram(prog);
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRoll = gl.getUniformLocation(prog, "u_roll");

    let cancelled = false;
    let raf = 0;
    let rollVal = 0;
    let loaded = false;
    const start = performance.now();

    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      loaded = true;
      setReady(true);
    };
    img.src = entryDesignBg;

    const tick = (now: number) => {
      if (cancelled) return;
      if (loaded) {
        const targetRoll = rollingRef.current ? 1 : 0;
        rollVal += (targetRoll - rollVal) * 0.08;
        gl.uniform1f(uTime, (now - start) / 1000);
        gl.uniform1f(uRoll, rollVal);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <>
      {!ready && (
        <img
          src={entryDesignBg}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden
        className={`absolute inset-0 h-full w-full object-cover object-center ${!ready ? "hidden" : ""}`}
      />
    </>
  );
}

/** Photorealistic Tap-to-Entry page with WebGL water ripples, shimmering 3D golden film reel, and real drifting petals. */
export function ReelIntro({ onUnfold, onDone }: ReelIntroProps) {
  const [phase, setPhase] = useState<"idle" | "rolling">("idle");
  const [hovered, setHovered] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const triggerOpen = () => {
    if (phase !== "idle") return;
    onUnfold?.();

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPhase("rolling");
      timersRef.current.push(window.setTimeout(onDone, 320));
      return;
    }

    setPhase("rolling");
    timersRef.current.push(window.setTimeout(onDone, 1220));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerOpen();
    }
  };

  const rolling = phase === "rolling";

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Tap to enter the invitation"
      onClick={triggerOpen}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 1, scale: 1 }}
      animate={rolling ? { opacity: 0, scale: 1.035 } : { opacity: 1, scale: 1 }}
      transition={rolling ? { delay: 0.12, duration: 1.05, ease: [0.22, 1, 0.36, 1] } : { duration: 0.25 }}
      className="group absolute inset-0 z-50 cursor-pointer overflow-hidden bg-[#040718] outline-none select-none will-change-[transform,opacity]"
    >
      {/* Locked 941:1672 scene frame so typography aligns pixel-for-pixel with the photorealistic ornaments */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-navy-900">
        <div className="animate-kenburns absolute inset-0 will-change-transform">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: "max(100cqw, calc(100cqh * 941 / 1672))",
              height: "max(100cqh, calc(100cqw * 1672 / 941))",
            }}
          >
            <LivingEntryBackdrop rolling={rolling} />

            {/* Subtle rotating warm projector light sheen aligned onto the 3D golden film reel */}
            <motion.div
              aria-hidden
              animate={{ rotate: rolling ? 720 : 360 }}
              transition={
                rolling
                  ? { duration: 1.1, ease: "easeIn" }
                  : { duration: 12, repeat: Infinity, ease: "linear" }
              }
              className="pointer-events-none absolute top-[29.4%] left-[19.5%] h-[18%] w-[32%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 mix-blend-screen"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(255,240,185,0.45) 32deg, transparent 68deg, transparent 180deg, rgba(255,220,140,0.35) 212deg, transparent 250deg)",
              }}
            />

            {/* Hero title aligned cleanly between the 3D gold intertwined hearts (31%) and heart divider (61%) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={rolling ? { opacity: 0, scale: 1.06, y: -12 } : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: rolling ? 0.45 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 z-20"
            >
              <h1 className="m-0 p-0 leading-none">
                <span className="gold-text absolute top-[31.8%] left-[60.5%] -translate-x-1/2 font-calligraphy text-[length:calc(11.4*var(--u))] leading-[1.02] whitespace-nowrap">
                  {EVENT.titleScript[0]}
                </span>
                <span className="gold-text absolute top-[40.2%] left-[58.5%] -translate-x-1/2 font-calligraphy text-[length:calc(11.2*var(--u))] leading-[1.06] whitespace-nowrap">
                  {EVENT.titleScript[1]}
                </span>
              </h1>
              <p className="absolute top-[51.4%] left-[60.5%] -translate-x-1/2 font-display text-[length:calc(7.4*var(--u))] font-semibold tracking-[0.03em] whitespace-nowrap text-gold-100 text-glow">
                {EVENT.titleSerif}
              </p>
            </motion.div>

            {/* "Tap to Enter" centered optically inside the glowing scalloped marquee plaque (inner y=76.56..85.19, x=25.13..83.33) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={
                rolling
                  ? { opacity: 0, scale: 1.12 }
                  : { opacity: 1, scale: hovered ? 1.05 : 1 }
              }
              transition={{ duration: rolling ? 0.35 : 0.35, ease: "easeOut" }}
              className="absolute top-[80.7%] left-[54.2%] z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            >
              <span className="gold-text font-calligraphy text-[length:calc(5.8*var(--u))] leading-[1.1] whitespace-nowrap">
                Tap to Enter
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle readability vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(4,7,22,0.42)_100%)]"
      />

      {/* Real-light atmospheric glows aligned onto marquee bulbs, reel flares, water ripples & candles */}
      <Glow x="17%" y="14.5%" size="20cqw" color="rgba(255,205,110,0.72)" kind="flicker" duration={2.8} />
      <Glow x="19.5%" y="29.4%" size="32cqw" color="rgba(255,195,95,0.42)" duration={4.2} />
      <Glow x="88.5%" y="26.2%" size="22cqw" color="rgba(255,220,130,0.65)" kind="flicker" duration={2.5} />
      <Glow x="54.2%" y="76.6%" size="22cqw" color="rgba(255,220,130,0.7)" kind="flicker" duration={2.4} />
      <Glow x="25.1%" y="80.9%" size="14cqw" color="rgba(255,205,110,0.55)" kind="flicker" duration={2.9} delay={0.4} />
      <Glow x="83.3%" y="80.9%" size="14cqw" color="rgba(255,205,110,0.55)" kind="flicker" duration={2.7} delay={0.9} />
      <Glow x="54.2%" y="86.2%" size="16cqw" color="rgba(255,225,140,0.68)" duration={1.8} />
      <Glow x="54.2%" y="93%" size="24cqw" color="rgba(255,205,110,0.45)" duration={2.4} />
      <Glow x="93.5%" y="84%" size="20cqw" color="rgba(255,190,90,0.8)" kind="flicker" duration={2.3} delay={0.5} />

      {/* Animated stars, golden floating sparkles & real photographic falling petals/golden leaves */}
      <FxCanvas layers={["stars", "sparkles", "leaves"]} density={1.2} />

      {/* Twinkle glints on the stardust star burst & filmstrip */}
      <motion.div animate={rolling ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: 0.25 }}>
        <Twinkle x="17%" y="14.5%" size={15} delay={0.2} duration={2.6} />
        <Twinkle x="88.5%" y="26.2%" size={17} delay={0.5} duration={2.4} />
        <Twinkle x="54.2%" y="76.6%" size={14} delay={0.3} duration={2.3} />
        <Twinkle x="83.3%" y="80.9%" size={11} delay={1.0} duration={2.8} />
        <Twinkle x="94%" y="83.5%" size={11} delay={0.8} duration={2.9} />
      </motion.div>

      {/* Golden portal burst on tap */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.3 }}
        animate={rolling ? { opacity: [0, 0.95, 0], scale: [0.3, 1.8, 2.8] } : { opacity: 0, scale: 0.3 }}
        transition={{ duration: 0.95, ease: "easeOut" }}
        className="pointer-events-none absolute top-[55%] left-1/2 z-30 h-[calc(76*var(--u))] w-[calc(76*var(--u))] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,235,170,0.88)_0%,rgba(243,210,122,0.28)_45%,transparent_72%)] blur-xl"
      />
    </motion.div>
  );
}
