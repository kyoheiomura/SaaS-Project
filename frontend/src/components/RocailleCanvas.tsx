"use client";

import { useEffect, useRef } from "react";

/* ── Rococo Color Palette (gold / pink / cream on dark bg) ── */
const PALETTE: [number, number, number][] = [
  [201, 168, 76],   // Antique gold
  [212, 180, 100],  // Light gold
  [178, 140, 70],   // Dark gold
  [220, 190, 170],  // Dusty rose
  [235, 200, 190],  // Soft pink
  [240, 225, 200],  // Cream
  [165, 130, 80],   // Bronze
  [230, 210, 180],  // Warm ivory
];

/* ── Types ── */
interface CurveData {
  cp1x: number; cp1y: number;
  cp2x: number; cp2y: number;
  ex: number; ey: number;
  w: number;
  ci: number;
}

interface DotData {
  dx: number; dy: number;
  r: number;
  ci: number;
}

interface Flourish {
  x: number; y: number;
  curves: CurveData[];
  dots: DotData[];
  birth: number;
  sc: number;
}

/* ── Config ── */
const LIFE = 3000;
const MAX = 80;
const GAP = 22;

/* ── Generate a Rocaille flourish cluster ── */
function mkFlourish(x: number, y: number, dir: number): Flourish {
  const curves: CurveData[] = [];
  const dots: DotData[] = [];
  const nMain = 2 + Math.floor(Math.random() * 3);
  const nTendril = 3 + Math.floor(Math.random() * 3);

  // Main C-scrolls / S-scrolls
  for (let i = 0; i < nMain; i++) {
    const a = dir + (i / nMain) * Math.PI * 2 + (Math.random() - 0.5) * 1.0;
    const reach = 28 + Math.random() * 48;
    const curlD = Math.random() > 0.5 ? 1 : -1;
    const curlS = 1.0 + Math.random() * 1.8;
    const pa = a + (Math.PI / 2) * curlD;

    const cp1x = Math.cos(a) * reach * 0.38 + Math.cos(pa) * reach * 0.18;
    const cp1y = Math.sin(a) * reach * 0.38 + Math.sin(pa) * reach * 0.18;
    const cp2x = Math.cos(a) * reach * 0.72 + Math.cos(pa) * reach * 0.38;
    const cp2y = Math.sin(a) * reach * 0.72 + Math.sin(pa) * reach * 0.38;
    const ex = Math.cos(a + curlS * curlD * 0.45) * reach * 0.52;
    const ey = Math.sin(a + curlS * curlD * 0.45) * reach * 0.52;

    curves.push({
      cp1x, cp1y, cp2x, cp2y, ex, ey,
      w: 0.6 + Math.random() * 1.4,
      ci: Math.floor(Math.random() * PALETTE.length),
    });

    dots.push({
      dx: ex, dy: ey,
      r: 0.7 + Math.random() * 1.4,
      ci: Math.floor(Math.random() * PALETTE.length),
    });
  }

  // Fine tendrils
  for (let i = 0; i < nTendril; i++) {
    const a = dir + Math.random() * Math.PI * 2;
    const reach = 8 + Math.random() * 22;
    const curl = (Math.random() - 0.5) * 3.5;

    curves.push({
      cp1x: Math.cos(a + curl * 0.3) * reach * 0.4,
      cp1y: Math.sin(a + curl * 0.3) * reach * 0.4,
      cp2x: Math.cos(a + curl * 0.7) * reach * 0.75,
      cp2y: Math.sin(a + curl * 0.7) * reach * 0.75,
      ex: Math.cos(a + curl) * reach,
      ey: Math.sin(a + curl) * reach,
      w: 0.2 + Math.random() * 0.5,
      ci: Math.floor(Math.random() * PALETTE.length),
    });
  }

  return {
    x, y, curves, dots,
    birth: performance.now(),
    sc: 0.65 + Math.random() * 0.7,
  };
}

/* ── Component ── */
export function RocailleCanvas() {
  const cvRef = useRef<HTMLCanvasElement>(null);
  const dataRef = useRef<Flourish[]>([]);
  const rafRef = useRef(0);
  const lastRef = useRef<[number, number] | null>(null);

  useEffect(() => {
    const cv = cvRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
      cv.style.width = `${innerWidth}px`;
      cv.style.height = `${innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);

    const onMove = (cx: number, cy: number) => {
      const last = lastRef.current;
      let dir = Math.random() * Math.PI * 2;
      if (last) {
        const dx = cx - last[0];
        const dy = cy - last[1];
        if (dx * dx + dy * dy < GAP * GAP) return;
        dir = Math.atan2(dy, dx);
      }
      lastRef.current = [cx, cy];
      const arr = dataRef.current;
      arr.push(mkFlourish(cx, cy, dir));
      if (arr.length > MAX) arr.splice(0, arr.length - MAX);
    };

    const onMouse = (e: MouseEvent) => onMove(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) onMove(t.clientX, t.clientY);
    };

    addEventListener("mousemove", onMouse);
    addEventListener("touchmove", onTouch, { passive: true });

    const draw = (now: number) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const arr = dataRef.current;
      let i = arr.length;

      while (i--) {
        const f = arr[i];
        const age = now - f.birth;
        if (age > LIFE) { arr.splice(i, 1); continue; }

        const t = age / LIFE;
        const fadeIn = Math.min(age / 250, 1);
        const fadeOut = 1 - t * t;
        const a = fadeIn * fadeOut;

        const grow = Math.min(age / 350, 1);
        const s = f.sc * (grow * (2 - grow)) * (1 - t * 0.15);

        for (const c of f.curves) {
          const [r, g, b] = PALETTE[c.ci];
          ctx.beginPath();
          ctx.moveTo(f.x, f.y);
          ctx.bezierCurveTo(
            f.x + c.cp1x * s, f.y + c.cp1y * s,
            f.x + c.cp2x * s, f.y + c.cp2y * s,
            f.x + c.ex * s, f.y + c.ey * s,
          );
          ctx.strokeStyle = `rgba(${r},${g},${b},${a * 0.55})`;
          ctx.lineWidth = c.w * s;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        for (const d of f.dots) {
          const [r, g, b] = PALETTE[d.ci];
          ctx.beginPath();
          ctx.arc(
            f.x + d.dx * s, f.y + d.dy * s,
            d.r * s, 0, Math.PI * 2,
          );
          ctx.fillStyle = `rgba(${r},${g},${b},${a * 0.4})`;
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      removeEventListener("resize", resize);
      removeEventListener("mousemove", onMouse);
      removeEventListener("touchmove", onTouch);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={cvRef}
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
}
