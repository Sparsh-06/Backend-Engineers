"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

/*
 * An LRU cache as a tower. Each cycle the oldest entry (the bottom slab) breaks
 * into cubes, the rest drop one level, and the cubes swirl up and rebuild as the
 * newest entry on top. Every frame is a pure function of elapsed time.
 */

const VIEW = 560; // logical canvas size
const UNIT = 27; // one cube edge
const CELLS = 6; // cubes along each side of a slab
const LEVELS = 4;
const PITCH = 2; // vertical distance between slabs, in cubes
const THICK = 1.15; // slab height, in cubes
const CYCLE = 5200; // ms
const STILL = 0.05; // where in the cycle the tower rests when not animating
const KEYS = ["home", "cart", "feed", "user", "post", "chat"];

type Rgb = [number, number, number];
type Faces = { top: Rgb; left: Rgb; right: Rgb };

const INK: Faces = { top: [52, 49, 46], left: [20, 19, 18], right: [0, 0, 0] };
const HOT: Faces = { top: [255, 128, 81], left: [255, 77, 0], right: [212, 62, 0] };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => {
  const c = clamp(t);
  return c * c * c * (c * (c * 6 - 15) + 10);
};
const span = (p: number, from: number, to: number) => ease((p - from) / (to - from));
const mix = (a: Rgb, b: Rgb, t: number) =>
  `rgb(${a.map((value, i) => Math.round(lerp(value, b[i], t))).join(" ")})`;
const noise = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

const CUBES = Array.from({ length: CELLS * CELLS }, (_, index) => {
  const x = index % CELLS;
  const y = Math.floor(index / CELLS);
  const dx = x + 0.5 - CELLS / 2;
  const dy = y + 0.5 - CELLS / 2;
  return {
    angle: Math.atan2(dy, dx),
    radius: Math.hypot(dx, dy),
    orbit: 5.6 + noise(index + 1) * 2.2,
    drift: (noise(index + 50) - 0.5) * 2.4,
    // The crack travels across the slab from the corner nearest the viewer.
    delay: ((CELLS - 1 - x + (CELLS - 1 - y)) / (2 * CELLS - 2)) * 0.08 + noise(index + 99) * 0.03,
  };
});

const project = (x: number, y: number, z: number): [number, number] => [
  VIEW / 2 + (x - y) * 0.866 * UNIT,
  395 + ((x + y - CELLS) * 0.5 - z) * UNIT,
];

function drawBox(
  ctx: CanvasRenderingContext2D,
  [x, y, z]: [number, number, number],
  [w, d, h]: [number, number, number],
  heat: number,
) {
  const face = (points: [number, number][], color: string) => {
    ctx.beginPath();
    points.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.strokeStyle = color; // hides hairline seams between neighbouring faces
    ctx.fill();
    ctx.stroke();
  };
  const near = project(x + w, y + d, z);
  const nearTop = project(x + w, y + d, z + h);
  const leftTop = project(x, y + d, z + h);
  const rightTop = project(x + w, y, z + h);
  face([project(x, y + d, z), near, nearTop, leftTop], mix(INK.left, HOT.left, heat));
  face([project(x + w, y, z), near, nearTop, rightTop], mix(INK.right, HOT.right, heat));
  face([project(x, y, z + h), rightTop, nearTop, leftTop], mix(INK.top, HOT.top, heat));
}

function draw(ctx: CanvasRenderingContext2D, elapsed: number, font: string) {
  const cycle = Math.floor(elapsed / CYCLE);
  const p = (elapsed % CYCLE) / CYCLE;
  const scale = ctx.canvas.width / VIEW;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, VIEW, VIEW);
  ctx.lineWidth = 0.75;
  ctx.lineJoin = "round";

  const [shadowX, shadowY] = project(CELLS / 2, CELLS / 2, 0);
  ctx.save();
  ctx.translate(shadowX, shadowY + 10);
  ctx.scale(1, 0.55);
  const shadow = ctx.createRadialGradient(0, 0, 60, 0, 0, 215);
  shadow.addColorStop(0, "rgb(0 0 0 / .28)");
  shadow.addColorStop(1, "rgb(0 0 0 / 0)");
  ctx.fillStyle = shadow;
  ctx.fillRect(-220, -220, 440, 440);
  ctx.restore();

  const slab = (z: number, heat: number, key: string, label: number, shake = 0) => {
    drawBox(ctx, [shake, -shake, z], [CELLS, CELLS, THICK], heat);
    if (label <= 0) return;
    const [x, y] = project(shake + 0.45, CELLS - shake, z + THICK * 0.24);
    ctx.save();
    ctx.transform(0.866, 0.5, 0, 1, x, y);
    ctx.font = `600 ${UNIT * 0.92}px ${font}`;
    ctx.globalAlpha = label;
    ctx.fillStyle = heat > 0.5 ? "#000" : "#eee9e3";
    ctx.fillText(key, 0, 0);
    ctx.restore();
  };
  const keyAt = (offset: number) => KEYS[(cycle + offset + KEYS.length) % KEYS.length];

  const broken = p >= 0.2 && p < 0.94;
  const cubes = broken
    ? CUBES.map(({ angle, radius, orbit, drift, delay }) => {
        const q = clamp((p - 0.2 - delay) / 0.62);
        const out = ease(q / 0.26) * ease((1 - q) / 0.3);
        const r = lerp(radius, orbit, out);
        const a = angle + ease(q) * Math.PI * 2;
        const z =
          lerp(0, (LEVELS - 1) * PITCH, ease((q - 0.1) / 0.66)) +
          drift * out +
          1.8 * Math.sin(Math.PI * clamp((q - 0.4) / 0.6));
        const size = 1 - 0.3 * out;
        const inset = (1 - size) / 2;
        return {
          x: CELLS / 2 + Math.cos(a) * r - 0.5 + inset,
          y: CELLS / 2 + Math.sin(a) * r - 0.5 + inset,
          z: Math.max(0, z),
          size,
          // Cubes behind or underneath the tower are painted before it.
          behind: q < 0.12 || (out > 0.3 && Math.cos(a) + Math.sin(a) < 0),
        };
      }).sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z))
    : [];
  const paintCubes = (behind: boolean) => {
    for (const cube of cubes) {
      if (cube.behind !== behind) continue;
      drawBox(ctx, [cube.x, cube.y, cube.z], [cube.size, cube.size, cube.size * THICK], 1);
    }
  };

  paintCubes(true);
  if (p < 0.2) {
    const tremble = Math.sin(elapsed / 14) * 0.05 * span(p, 0.12, 0.2);
    slab(0, span(p, 0.06, 0.15), keyAt(-LEVELS), 1 - span(p, 0.13, 0.19), tremble);
  }
  for (let level = 1; level < LEVELS; level++) {
    // The survivors fall one after another, lowest first.
    const start = 0.44 + (level - 1) * 0.035;
    const z = level * PITCH - span(p, start, start + 0.16) * PITCH;
    slab(z, level === LEVELS - 1 ? 1 - span(p, 0, 0.12) : 0, keyAt(level - LEVELS), 1);
  }
  paintCubes(false);
  if (p >= 0.94) slab((LEVELS - 1) * PITCH, 1, keyAt(0), span(p, 0.94, 1));
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCED_MOTION);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

export default function HeroMotion() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elapsedRef = useRef(CYCLE * STILL);
  const playing = !useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const font = getComputedStyle(canvas).fontFamily;
    const render = () => draw(ctx, elapsedRef.current, font);
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      // Cap the step so returning to the tab doesn't jump the animation.
      if (last) elapsedRef.current += Math.min(now - last, 50);
      last = now;
      render();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 2));
      if (canvas.width !== size) canvas.width = canvas.height = size;
      render();
    });
    const visibility = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      last = 0;
      // Changes can arrive batched; only the latest one is current.
      if (entries[entries.length - 1].isIntersecting && playing) frame = requestAnimationFrame(tick);
    });
    resize.observe(canvas);
    visibility.observe(canvas);
    document.fonts.ready.then(render);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
    };
  }, [playing]);

  return (
    <div className="mx-auto w-full max-w-80 sm:max-w-md lg:max-w-[min(32rem,100svh-11rem)]">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A tower of cached items. The oldest one at the bottom breaks into cubes that swirl up and rebuild as the newest item on top."
        className="block aspect-square w-full"
      />
    </div>
  );
}
