"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * The hero's watery cursor effect. Fuel does this with a full-bleed WebGL
 * canvas (confirmed: a 3456x2160 `webgl` context over its hero, no SVG
 * filters), so this is the same technique rather than a CSS approximation.
 *
 * The shader keeps a short trail of recent pointer positions as uniforms. Each
 * one contributes a radial sine ripple that decays with both age and distance,
 * and the sum displaces the texture lookup — so the image distorts along the
 * path the cursor took and settles again once it stops.
 *
 * Falls back to the plain <Image> underneath if WebGL is unavailable or the
 * reader prefers reduced motion; the canvas simply never mounts.
 */

/* ---- tuning ---------------------------------------------------------- */
/** Recent pointer positions contributing a ripple. */
const TRAIL = 18;
/** Reach of each ripple, in device pixels. */
const RADIUS = 520;
/** Peak displacement, in device pixels. */
const AMPLITUDE = 46;
/** Wave frequency — lower gives broader swells rather than tight rings. */
const FREQUENCY = 0.028;
/** Age multiplier per frame. Closer to 1 = lingers longer. */
const DECAY = 0.965;
/** Minimum gap between seeding new ripples, in ms. */
const EMIT_MS = 16;

/** Load-in overscale, resolved in the shader so it can't drift from the canvas. */
const ZOOM_FROM = 1.14;
const ZOOM_MS = 2400;

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec2 u_texRes;
uniform vec3 u_trail[${TRAIL}];   // xy = position (px), z = age 0..1 (1 = freshest)
uniform float u_zoom;             // load-in overscale, eases to 1

// cover-fit the texture into the viewport, matching object-fit: cover
vec2 coverUv(vec2 uv) {
  float rs = u_res.x / u_res.y;
  float ri = u_texRes.x / u_texRes.y;
  vec2 s = rs < ri ? vec2(ri / rs, 1.0) : vec2(1.0, rs / ri);
  vec2 c = (uv - 0.5) * vec2(1.0 / s.x, 1.0 / s.y) + 0.5;
  // zoom about the centre, in texture space, so the framing never shifts
  return (c - 0.5) / u_zoom + 0.5;
}

void main() {
  vec2 px = v_uv * u_res;
  vec2 offset = vec2(0.0);

  for (int i = 0; i < ${TRAIL}; i++) {
    vec3 p = u_trail[i];
    if (p.z <= 0.001) continue;
    vec2 d = px - p.xy;
    float dist = length(d);
    float radius = ${RADIUS}.0;
    if (dist > radius) continue;
    // rings travelling outward from the pointer, fading with age and distance
    float falloff = 1.0 - dist / radius;
    float wave = sin(dist * ${FREQUENCY} - (1.0 - p.z) * 9.0);
    offset += normalize(d + 0.0001) * wave * falloff * falloff * p.z * ${AMPLITUDE}.0;
  }

  vec2 uv = coverUv(v_uv + offset / u_res);
  // channel separation makes the distortion read as liquid rather than blur
  vec2 sep = offset / u_res * 0.05;
  float r = texture2D(u_tex, uv + sep).r;
  float b = texture2D(u_tex, uv - sep).b;
  float g = texture2D(u_tex, uv).g;
  // lift the crests slightly so the ripple catches light
  float sheen = clamp(length(offset) / 90.0, 0.0, 1.0) * 0.16;
  gl_FragColor = vec4(vec3(r, g, b) + sheen, 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function RippleImage({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTexRes = gl.getUniformLocation(prog, "u_texRes");
    const uTrail = gl.getUniformLocation(prog, "u_trail");
    const uZoom = gl.getUniformLocation(prog, "u_zoom");
    let zoomStart = 0;

    // pointer trail: [x, y, age]
    const trail = new Float32Array(TRAIL * 3);
    let last = { x: -9999, y: -9999 };
    let raf = 0;
    let disposed = false;

    const image = new window.Image();
    image.crossOrigin = "anonymous";
    image.src = src;

    image.onload = () => {
      if (disposed) return;
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      // Image data is top-row-first; GL texture space is bottom-up. Without
      // this the photograph uploads upside down.
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.uniform2f(uTexRes, image.naturalWidth, image.naturalHeight);
      setReady(true);
      raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      last = {
        x: (e.clientX - rect.left) * dpr,
        y: (rect.height - (e.clientY - rect.top)) * dpr, // GL origin is bottom-left
      };
    };

    let sinceEmit = 0;
    const frame = (t: number) => {
      if (disposed) return;
      if (!zoomStart) zoomStart = t;

      // easeOutExpo from ZOOM_FROM down to 1
      const p = Math.min((t - zoomStart) / ZOOM_MS, 1);
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      gl.uniform1f(uZoom, ZOOM_FROM + (1 - ZOOM_FROM) * eased);

      // age every ripple, then seed a fresh one at the pointer
      for (let i = 0; i < TRAIL; i++) trail[i * 3 + 2] *= DECAY;
      if (t - sinceEmit > EMIT_MS && last.x > -9000) {
        sinceEmit = t;
        // shift the trail and write the newest at the front
        trail.copyWithin(3, 0, (TRAIL - 1) * 3);
        trail[0] = last.x;
        trail[1] = last.y;
        trail[2] = 1;
      }
      gl.uniform3fv(uTrail, trail);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [src, reduceMotion]);

  if (reduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`${className} transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
}
