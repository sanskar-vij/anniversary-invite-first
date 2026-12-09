import { motion } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import entryBg from "@/assets/scene/entry-bg.webp";
import entryFilm from "@/assets/scene/entry-film.webp";
import hangingLantern from "@/assets/scene/hanging-lantern.webp";
import FxCanvas from "@/components/FxCanvas";
import { Glow, SceneFrame, Twinkle } from "@/components/Effects";
import { HeartDivider } from "@/components/Ornament";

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
  // Continuous helical wave so the 35mm spiral breathes & ripples smoothly like film.webm
  float wave1 = sin(v_uv.y * 10.5 - u_time * 1.9);
  float wave2 = cos(v_uv.y * 6.0 - u_time * 1.25);
  float rollFactor = 1.0 + u_roll * 2.8;

  float dx = (wave1 * 0.020 + wave2 * 0.010) * rollFactor;
  float dy = sin(v_uv.y * 8.0 - u_time * 2.15) * (0.008 + u_roll * 0.018);

  // Sample inside 86% horizontal & 94% vertical inner box so waves never clip at canvas borders
  vec2 uv = vec2((v_uv.x - 0.5) / 0.86 + 0.5 + dx, (v_uv.y - 0.5) / 0.94 + 0.5 + dy);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    gl_FragColor = vec4(0.0);
    return;
  }

  vec4 tex = texture2D(u_tex, uv);

  // Two golden projector shimmer waves traveling continuously up the spiral coils
  float bandA = exp(-pow(fract(uv.y * 0.72 - u_time * 0.36) * 3.0 - 1.4, 2.0) * 3.2);
  float bandB = exp(-pow(fract(uv.y * 0.72 - u_time * 0.36 + 0.5) * 3.0 - 1.4, 2.0) * 4.2);
  float shimmer = bandA * 0.36 + bandB * 0.22 + u_roll * 0.25;

  // Keep sunset silhouettes deep dark while making gold borders & warm sunset highlights glow
  float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
  vec3 goldBloom = vec3(1.0, 0.82, 0.42) * shimmer * smoothstep(0.16, 0.82, lum);
  vec3 rgb = tex.rgb + goldBloom * tex.a;

  gl_FragColor = vec4(rgb * tex.a, tex.a);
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

/** WebGL undulating & shimmering renderer that brings entry-film.webp to life like film.webm. */
function LivingFilmCanvas({ rolling, className }: { rolling: boolean; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rollingRef = useRef(rolling);
  rollingRef.current = rolling;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true });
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
      // Add extra horizontal/vertical padding in canvas backing size matching 0.86 / 0.94 inner box
      canvas.width = Math.round(img.naturalWidth / 0.86);
      canvas.height = Math.round(img.naturalHeight / 0.94);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      loaded = true;
      setReady(true);
    };
    img.src = entryFilm;

    const tick = (now: number) => {
      if (cancelled) return;
      if (loaded) {
        const targetRoll = rollingRef.current ? 1 : 0;
        rollVal += (targetRoll - rollVal) * 0.08;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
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
    <div className={className}>
      {!ready && (
        <img
          src={entryFilm}
          alt=""
          aria-hidden
          className="h-full w-auto scale-[0.94] drop-shadow-[0_14px_38px_rgba(0,0,0,0.85)]"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden
        className={`h-full w-auto drop-shadow-[0_14px_38px_rgba(0,0,0,0.85)] ${!ready ? "hidden" : ""}`}
      />
    </div>
  );
}

/** Mobile-stage entry page where the spiraling 35mm film reel moves continuously and rolls out on tap to reveal the website in place. */
export function ReelIntro({ onUnfold, onDone }: ReelIntroProps) {
  const [phase, setPhase] = useState<"idle" | "rolling">("idle");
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
    timersRef.current.push(window.setTimeout(onDone, 1380));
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
      initial={{ opacity: 1 }}
      animate={rolling ? { opacity: 0 } : { opacity: 1 }}
      transition={rolling ? { delay: 0.48, duration: 0.85, ease: "easeInOut" } : { duration: 0.2 }}
      className="absolute inset-0 z-50 cursor-pointer overflow-hidden bg-[#05081a] outline-none select-none [perspective:1100px]"
    >
      {/* Luxury illustrated midnight rose & lake backdrop (stationary fade-out on open) */}
      <SceneFrame bgSrc={entryBg}>
        <img
          src={hangingLantern}
          alt=""
          aria-hidden
          className="animate-sway absolute top-[5.5%] left-[74%] w-[9.5%] origin-top opacity-95 [animation-duration:5.4s]"
        />
      </SceneFrame>

      {/* Soft vignette + bottom lake scrim for crisp typography */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_54%,rgba(4,7,22,0.48)_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_62%_26%_at_50%_84%,rgba(4,7,22,0.8)_0%,rgba(4,7,22,0.42)_58%,transparent_100%)]"
      />

      {/* Ambient warm glows behind the lantern & spiral reel coils */}
      <Glow x="78.8%" y="19%" size="22cqw" color="rgba(255,190,90,0.75)" kind="flicker" duration={3.1} />
      <Glow x="50%" y="20%" size="44cqw" color="rgba(255,185,95,0.34)" duration={4.5} />
      <Glow x="50%" y="40%" size="48cqw" color="rgba(255,165,80,0.36)" duration={5.2} delay={0.8} />
      <Glow x="50%" y="58%" size="44cqw" color="rgba(255,175,90,0.28)" duration={4.8} delay={1.5} />

      <FxCanvas layers={["stars", "sparkles"]} density={1.25} />

      {/* Moving, shimmering 35mm spiral reel centered in the starry corridor; rolls out upward on tap */}
      <motion.div
        style={{ transformOrigin: "50% 34%" }}
        animate={
          rolling
            ? {
                rotate: [0, -8, 10],
                scale: [1, 1.12, 0.72],
                y: ["0%", "-8%", "-82%"],
                opacity: [1, 0.95, 0],
              }
            : {
                y: ["0%", "-1.5%", "0%"],
                rotate: [0, 1.3, 0, -1.3, 0],
              }
        }
        transition={
          rolling
            ? { duration: 1.05, ease: [0.45, 0, 0.2, 1], times: [0, 0.35, 1] }
            : { duration: 5.5, ease: "easeInOut", repeat: Infinity }
        }
        className="pointer-events-none absolute inset-x-0 top-[calc(11*var(--u))] z-10 flex justify-center"
      >
        <LivingFilmCanvas
          rolling={rolling}
          className="flex h-[calc(100*var(--u))] justify-center translate-x-[4%]"
        />
      </motion.div>

      {/* Soft golden aura bloom as the reel rolls out */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.4 }}
        animate={rolling ? { opacity: [0, 0.75, 0], scale: [0.4, 1.4, 2.2] } : { opacity: 0, scale: 0.4 }}
        transition={{ duration: 0.95, ease: "easeOut" }}
        className="pointer-events-none absolute top-[35%] left-1/2 z-10 h-[calc(70*var(--u))] w-[calc(70*var(--u))] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,220,130,0.65)_0%,rgba(243,210,122,0.18)_48%,transparent_72%)] blur-xl"
      />

      {/* Sparkling glints along the roses and reel spiral */}
      <motion.div animate={rolling ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: 0.25 }}>
        <Twinkle x="14%" y="12%" size={11} delay={0.3} />
        <Twinkle x="57%" y="16%" size={12} delay={0.2} />
        <Twinkle x="37%" y="28%" size={11} delay={0.9} duration={2.6} />
        <Twinkle x="62%" y="40%" size={13} delay={0.5} duration={2.9} />
        <Twinkle x="36%" y="52%" size={10} delay={1.3} duration={2.4} />
        <Twinkle x="88%" y="88%" size={11} delay={1.1} duration={3} />
      </motion.div>

      {/* Invitation title & ornate double-rimmed Tap-to-Open crest centered over the dark lake */}
      <motion.div
        animate={rolling ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 bottom-[calc(7*var(--u))] z-20 flex flex-col items-center px-[calc(6*var(--u))] text-center"
      >
        <p className="font-caps text-[length:calc(2.9*var(--u))] tracking-[0.34em] text-gold-200/95 uppercase text-glow">
          Rolling Our Story
        </p>
        <h1 className="gold-text mt-[calc(0.4*var(--u))] font-script text-[length:calc(11.8*var(--u))] leading-[1.12] whitespace-nowrap">
          First Anniversary
        </h1>
        <div className="-mt-[calc(0.8*var(--u))] flex w-full justify-center">
          <HeartDivider width="calc(46*var(--u))" delay={0} />
        </div>

        <span className="animate-ring mt-[calc(3.8*var(--u))] inline-flex items-center justify-center rounded-full border border-gold-300/85 bg-navy-950/82 p-[3px] shadow-[0_10px_30px_rgba(0,0,0,0.78)] backdrop-blur-md">
          <span className="inline-flex items-center gap-[calc(2*var(--u))] rounded-full border border-gold-400/40 px-[calc(6.8*var(--u))] py-[calc(2*var(--u))] font-caps text-[length:calc(3.1*var(--u))] tracking-[0.26em] text-gold-200 uppercase">
            Tap to Open
          </span>
        </span>
      </motion.div>
    </motion.div>
  );
}
