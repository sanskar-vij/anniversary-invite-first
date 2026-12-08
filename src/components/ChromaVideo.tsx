import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";

export type ChromaKeyMode = "dark" | "green";

interface ChromaVideoProps {
  src: string;
  poster?: string;
  mode?: ChromaKeyMode;
  className?: string;
  onReady?: () => void;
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
uniform sampler2D u_mask;
uniform float u_hasMask;
uniform float u_greenOnly;
varying vec2 v_uv;

void main() {
  vec4 c = texture2D(u_tex, v_uv);
  float rbMax = max(c.r, c.b);
  float greenExcess = c.g - rbMax;

  float alpha;
  if (u_greenOnly > 0.5) {
    alpha = 1.0 - smoothstep(0.045, 0.18, greenExcess);
  } else {
    float lum = max(c.r, max(c.g, c.b));
    float lumaAlpha = smoothstep(0.035, 0.13, lum);
    float greenAlpha = 1.0 - smoothstep(0.02, 0.10, greenExcess);
    alpha = lumaAlpha * greenAlpha;

    if (u_hasMask > 0.5) {
      float maskA = texture2D(u_mask, v_uv).a;
      float inLowerBulb = step(0.28, v_uv.x) * step(v_uv.x, 0.68) * step(0.10, v_uv.y) * step(v_uv.y, 0.34);
      float rimCut = mix(smoothstep(0.015, 0.055, lum), 1.0, inLowerBulb);
      alpha = max(alpha, maskA * rimCut * greenAlpha);
    }
  }

  float g = min(c.g, rbMax);
  vec3 rgb = vec3(c.r, mix(c.g, g, smoothstep(0.01, 0.07, greenExcess)), c.b);
  gl_FragColor = vec4(rgb * alpha, alpha);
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

function createTexture(gl: WebGLRenderingContext) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return tex;
}

function initWebGL(canvas: HTMLCanvasElement, mode: ChromaKeyMode) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const loc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
  gl.activeTexture(gl.TEXTURE0);
  const tex = createTexture(gl);
  gl.activeTexture(gl.TEXTURE1);
  const maskTex = createTexture(gl);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1,
    1,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    new Uint8Array([0, 0, 0, 0]),
  );

  gl.useProgram(prog);
  gl.uniform1i(gl.getUniformLocation(prog, "u_tex"), 0);
  gl.uniform1i(gl.getUniformLocation(prog, "u_mask"), 1);
  const hasMaskLoc = gl.getUniformLocation(prog, "u_hasMask");
  gl.uniform1f(hasMaskLoc, 0);
  gl.uniform1f(gl.getUniformLocation(prog, "u_greenOnly"), mode === "green" ? 1 : 0);

  return {
    gl,
    tex,
    maskTex,
    setMask: (img: HTMLImageElement) => {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, maskTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.uniform1f(hasMaskLoc, 1);
    },
    dispose: () => {
      gl.deleteTexture(tex);
      gl.deleteTexture(maskTex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

function keyFrame2D(
  ctx: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  maskData: Uint8ClampedArray | null,
  mode: ChromaKeyMode,
  w: number,
  h: number,
) {
  ctx.drawImage(video, 0, 0, w, h);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const rbMax = r > b ? r : b;
    const excess = g - rbMax;

    let a: number;
    if (mode === "green") {
      a = excess <= 11 ? 1 : excess >= 46 ? 0 : 1 - (excess - 11) / 35;
    } else {
      const lum = r > g ? (r > b ? r : b) : g > b ? g : b;
      const lumaA = lum <= 9 ? 0 : lum >= 33 ? 1 : (lum - 9) / 24;
      const greenA = excess <= 5 ? 1 : excess >= 25 ? 0 : 1 - (excess - 5) / 20;
      a = lumaA * greenA;

      if (maskData) {
        const mA = maskData[i + 3] / 255;
        const px = (i / 4) % w;
        const py = Math.floor(i / 4 / w);
        const inLowerBulb = px / w >= 0.28 && px / w <= 0.68 && py / h >= 0.66 && py / h <= 0.9;
        const rimCut = inLowerBulb ? 1 : lum <= 4 ? 0 : lum >= 14 ? 1 : (lum - 4) / 10;
        const maskedInterior = mA * rimCut * greenA;
        if (maskedInterior > a) a = maskedInterior;
      }
    }

    if (excess > 4) d[i + 1] = rbMax;
    d[i + 3] = Math.round(a * 255);
  }
  ctx.putImageData(img, 0, 0);
}

/** Plays a dark-keyed or green-screen looping video with transparent background. */
export function ChromaVideo({ src, poster, mode = "dark", className, onReady }: ChromaVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const webgl = initWebGL(canvas, mode);
    const ctx2d = webgl ? null : canvas.getContext("2d", { willReadFrequently: true });
    if (!webgl && !ctx2d) return;

    let raf = 0;
    let lastTime = -1;
    let firstFrameDrawn = false;
    let cancelled = false;
    let maskImg: HTMLImageElement | null = null;
    let maskData2D: Uint8ClampedArray | null = null;

    if (poster && mode === "dark") {
      maskImg = new Image();
      maskImg.onload = () => {
        if (cancelled || !maskImg) return;
        if (webgl) {
          webgl.setMask(maskImg);
          lastTime = -1;
        }
      };
      maskImg.src = poster;
    }

    const tryPlay = () => {
      video.play().catch(() => {});
    };

    const syncSize = () => {
      if (!video.videoWidth || !video.videoHeight) return;
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        if (webgl) {
          webgl.gl.viewport(0, 0, canvas.width, canvas.height);
        } else if (mode === "dark" && maskImg?.complete && maskImg.naturalWidth > 0) {
          const mc = document.createElement("canvas");
          mc.width = canvas.width;
          mc.height = canvas.height;
          const mctx = mc.getContext("2d");
          if (mctx) {
            mctx.drawImage(maskImg, 0, 0, mc.width, mc.height);
            maskData2D = mctx.getImageData(0, 0, mc.width, mc.height).data;
          }
        }
      }
    };

    const render = () => {
      if (video.readyState >= 2 && video.videoWidth > 0) {
        syncSize();
        if (!firstFrameDrawn || video.currentTime !== lastTime) {
          lastTime = video.currentTime;
          if (webgl) {
            const { gl, tex } = webgl;
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          } else if (ctx2d) {
            keyFrame2D(ctx2d, video, maskData2D, mode, canvas.width, canvas.height);
          }
          if (!firstFrameDrawn) {
            firstFrameDrawn = true;
            setReady(true);
            onReadyRef.current?.();
          }
        }
      }
      raf = requestAnimationFrame(render);
    };

    video.addEventListener("canplay", tryPlay);
    window.addEventListener("pointerdown", tryPlay, { once: true });
    tryPlay();
    raf = requestAnimationFrame(render);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      video.removeEventListener("canplay", tryPlay);
      window.removeEventListener("pointerdown", tryPlay);
      video.pause();
      webgl?.dispose();
    };
  }, [src, poster, mode]);

  return (
    <div className={cn("pointer-events-none relative", className)}>
      {poster && !ready && (
        <img
          src={poster}
          alt=""
          aria-hidden
          className="h-full w-full object-contain"
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn("h-full w-full object-contain", !ready && "opacity-0")}
      />
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-hidden
        className="pointer-events-none absolute h-0 w-0 opacity-0"
      />
    </div>
  );
}
