import { useEffect, useRef } from 'react';
import styles from '../styles/home.module.css';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  glyph: string;
  zapped: number;
}

const CHAOS_GLYPHS = ['!', '?', '#', '*', '~'];

export const AsciiField = () => {
  const chaosRef = useRef<HTMLPreElement>(null);
  const dimRef = useRef<HTMLPreElement>(null);
  const hiRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const chaosEl = chaosRef.current;
    const dimEl = dimRef.current;
    const hiEl = hiRef.current;
    if (!chaosEl || !dimEl || !hiEl) return;

    const CW = 8.6;
    const CH = 18;
    let cols = 0;
    let rows = 0;
    let energy = new Float32Array(0);
    let vxGrid = new Float32Array(0);
    let vyGrid = new Float32Array(0);
    let sparks: Spark[] = [];
    let rafId = 0;
    let disposed = false;

    const getSafeRects = () => {
      const nodes = document.querySelectorAll('[data-safe-zone]');
      const rects: DOMRect[] = [];
      nodes.forEach((n) => rects.push(n.getBoundingClientRect()));
      return rects;
    };

    const inSafe = (px: number, py: number, rects: DOMRect[]) => {
      const pad = 22;
      for (let i = 0; i < rects.length; i++) {
        const r = rects[i];
        if (
          px >= r.left - pad &&
          px <= r.right + pad &&
          py >= r.top - pad &&
          py <= r.bottom + pad
        ) {
          return true;
        }
      }
      return false;
    };

    const seedSparks = () => {
      const count = window.innerWidth < 768 ? 8 : 20;
      const rects = getSafeRects();
      sparks = [];
      for (let i = 0; i < count; i++) {
        let sx = ((i * 137) % 97) / 97;
        let sy = ((i * 251 + 19) % 89) / 89;
        sx = sx * window.innerWidth;
        sy = sy * window.innerHeight;
        if (inSafe(sx, sy, rects)) {
          sy = (i % 2 === 0 ? 0.06 : 0.93) * window.innerHeight;
        }
        sparks.push({
          x: sx,
          y: sy,
          vx: ((i % 5) - 2) * 0.14 || 0.12,
          vy: (((i * 3) % 5) - 2) * 0.1 || -0.09,
          glyph: CHAOS_GLYPHS[i % CHAOS_GLYPHS.length],
          zapped: 0,
        });
      }
    };

    const resize = () => {
      cols = Math.max(12, Math.ceil(window.innerWidth / CW));
      rows = Math.max(12, Math.ceil(window.innerHeight / CH));
      energy = new Float32Array(cols * rows);
      vxGrid = new Float32Array(cols * rows);
      vyGrid = new Float32Array(cols * rows);
      seedSparks();
    };

    const injectWake = (
      x: number,
      y: number,
      dx: number,
      dy: number,
      strengthOverride?: number,
    ) => {
      if (!cols) return;
      const speed = Math.hypot(dx, dy);
      const strength =
        strengthOverride !== undefined
          ? strengthOverride
          : Math.min(1, 0.34 + speed / 30);
      const radius = Math.min(5.2, 2.1 + speed / 24);
      const steps = Math.max(1, Math.ceil(speed / 5));
      const norm = speed > 0.1 ? 1 / speed : 0;

      for (let s = 0; s <= steps; s++) {
        const px = x - dx * (s / steps);
        const py = y - dy * (s / steps);
        const cc = Math.floor(px / CW);
        const rr = Math.floor(py / CH);
        const rInt = Math.ceil(radius);

        for (let dr = -rInt; dr <= rInt; dr++) {
          const r = rr + dr;
          if (r < 0 || r >= rows) continue;
          for (let dc = -rInt; dc <= rInt; dc++) {
            const c = cc + dc;
            if (c < 0 || c >= cols) continue;
            const dist = Math.hypot(dc * 0.65, dr);
            if (dist > radius) continue;
            const falloff = Math.pow(1 - dist / radius, 1.45) * strength;
            const idx = r * cols + c;
            if (falloff > energy[idx]) {
              energy[idx] = Math.min(1, falloff);
            }
            vxGrid[idx] = vxGrid[idx] * 0.5 + dx * norm * 1.45 * 0.5;
            vyGrid[idx] = vyGrid[idx] * 0.5 + dy * norm * 1.45 * 0.5;
          }
        }
      }

      // Zap nearby chaos sparks into ordered green flow
      let zappedAny = false;
      for (let i = 0; i < sparks.length; i++) {
        const sp = sparks[i];
        if (sp.zapped <= 0 && Math.hypot(sp.x - x, sp.y - y) < 64) {
          sp.zapped = 1;
          zappedAny = true;
        }
      }
      if (zappedAny || speed > 22) {
        window.dispatchEvent(new CustomEvent('lele:boost'));
      }
    };

    const injectBurst = (x: number, y: number) => {
      const rays = 16;
      for (let i = 0; i < rays; i++) {
        const ang = (i / rays) * Math.PI * 2;
        const dx = Math.cos(ang) * 28;
        const dy = Math.sin(ang) * 28;
        injectWake(x + dx * 0.6, y + dy * 0.6, dx, dy, 0.92);
      }
      window.dispatchEvent(new CustomEvent('lele:boost'));
    };

    const pickGlyph = (vx: number, vy: number, e: number, c: number) => {
      if (e > 0.82) return '▓';
      if (e > 0.54) {
        const sp = Math.hypot(vx, vy);
        if (sp > 0.24) {
          const ang = Math.atan2(vy, vx);
          const a = ((ang + Math.PI) / Math.PI) * 4;
          if (a < 0.5 || a >= 3.5) return c % 6 === 0 ? '>' : '━';
          if (a < 1.5) return '╲';
          if (a < 2.5) return '┃';
          return '╱';
        }
        return '▒';
      }
      if (e > 0.34) return '░';
      if (e > 0.19) return '~';
      if (e > 0.09) return ':';
      return '·';
    };

    // Continuous subtle ambient comet + responsive pointer swoooosh
    let frame = 0;
    let lastPointerTime = -10000;
    let ambPrevX: number | null = null;
    let ambPrevY: number | null = null;

    const tick = () => {
      if (disposed) return;
      frame += 1;

      const now = performance.now();
      const idleMs = now - lastPointerTime;
      const w = window.innerWidth;
      const h = window.innerHeight;

      // When pointer is idle (>700ms), a sleek ambient stream glides around the outer margin
      if (idleMs > 700) {
        const angle = frame * 0.024;
        const ax = w * (0.5 + 0.44 * Math.cos(angle));
        const ay = h * (0.5 + 0.43 * Math.sin(angle * 1.25));
        if (ambPrevX !== null && ambPrevY !== null) {
          const strength = frame < 65 ? 0.72 : 0.48;
          injectWake(ax, ay, ax - ambPrevX, ay - ambPrevY, strength);
        }
        ambPrevX = ax;
        ambPrevY = ay;
      } else {
        ambPrevX = null;
        ambPrevY = null;
      }

      const rects = getSafeRects();
      const nextE = new Float32Array(cols * rows);
      const chaosMap = new Map<number, { ch: string; hi: boolean }>();
      for (let i = 0; i < sparks.length; i++) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        if (sp.x < 8) sp.x = w - 12;
        if (sp.x > w - 8) sp.x = 12;
        if (sp.y < 8) sp.y = h - 12;
        if (sp.y > h - 8) sp.y = 12;
        if (sp.zapped > 0) {
          sp.zapped = Math.max(0, sp.zapped - 0.025);
        }
        if (!inSafe(sp.x, sp.y, rects)) {
          const sc = Math.floor(sp.x / CW);
          const sr = Math.floor(sp.y / CH);
          if (sc >= 0 && sc < cols && sr >= 0 && sr < rows) {
            chaosMap.set(sr * cols + sc, {
              ch: sp.zapped > 0 ? '+' : sp.glyph,
              hi: sp.zapped > 0,
            });
          }
        }
      }

      const cLines = new Array<string>(rows);
      const dLines = new Array<string>(rows);
      const hLines = new Array<string>(rows);

      for (let r = 0; r < rows; r++) {
        let cRow = '';
        let dRow = '';
        let hRow = '';
        let hasC = false;
        let hasD = false;
        let hasH = false;
        const py = r * CH + CH * 0.5;

        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const e = energy[idx];
          const spark = chaosMap.get(idx);

          if (e >= 0.035) {
            const nc = Math.round(c + vxGrid[idx] * 0.45);
            const nr = Math.round(r + vyGrid[idx] * 0.45);
            if (nc >= 0 && nc < cols && nr >= 0 && nr < rows) {
              const nIdx = nr * cols + nc;
              const decayed = e * 0.935;
              if (decayed > nextE[nIdx]) nextE[nIdx] = decayed;
              vxGrid[nIdx] = vxGrid[idx] * 0.93;
              vyGrid[nIdx] = vyGrid[idx] * 0.93;
            }
          }

          const px = c * CW + CW * 0.5;
          if (inSafe(px, py, rects)) {
            cRow += ' ';
            dRow += ' ';
            hRow += ' ';
            continue;
          }

          if (e >= 0.045) {
            const g = pickGlyph(vxGrid[idx], vyGrid[idx], e, c);
            cRow += ' ';
            if (e > 0.46) {
              hRow += g;
              dRow += ' ';
              hasH = true;
            } else {
              dRow += g;
              hRow += ' ';
              hasD = true;
            }
          } else if (spark) {
            if (spark.hi) {
              hRow += spark.ch;
              dRow += ' ';
              cRow += ' ';
              hasH = true;
            } else {
              cRow += spark.ch;
              dRow += ' ';
              hRow += ' ';
              hasC = true;
            }
          } else {
            cRow += ' ';
            dRow += ' ';
            hRow += ' ';
          }
        }
        cLines[r] = hasC ? cRow : '';
        dLines[r] = hasD ? dRow : '';
        hLines[r] = hasH ? hRow : '';
      }

      chaosEl.textContent = cLines.join('\n');
      dimEl.textContent = dLines.join('\n');
      hiEl.textContent = hLines.join('\n');
      energy = nextE;

      rafId = requestAnimationFrame(tick);
    };

    let lastX: number | null = null;
    let lastY: number | null = null;

    const onMove = (ev: PointerEvent) => {
      lastPointerTime = performance.now();
      if (lastX !== null && lastY !== null) {
        injectWake(
          ev.clientX,
          ev.clientY,
          ev.clientX - lastX,
          ev.clientY - lastY,
        );
      }
      lastX = ev.clientX;
      lastY = ev.clientY;
    };

    const onDown = (ev: PointerEvent) => {
      lastPointerTime = performance.now();
      const target = ev.target as HTMLElement | null;
      if (target && target.closest('a, button, input, label')) return;
      injectBurst(ev.clientX, ev.clientY);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <div className={styles.fieldWrap} aria-hidden="true">
      <pre ref={chaosRef} className={styles.fieldChaos} />
      <pre ref={dimRef} className={styles.fieldDim} />
      <pre ref={hiRef} className={styles.fieldHi} />
    </div>
  );
};
