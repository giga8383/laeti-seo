'use client';

import { useEffect, useRef } from 'react';

/*
  Neige : des flocons tombent sur tout le site et s'accumulent
  en bas de l'écran (fine couche qui monte doucement, plafonnée).

  - Canvas fixe, pointer-events: none : ne gêne jamais les clics ni le défilement.
  - Désactivée si « réduire les animations » est activé.
  - Mise en pause quand l'onglet n'est pas visible.
  - Aucun script externe : compatible avec la CSP du site.
*/

const MAX_PILE = 34; // hauteur max du tas de neige (px)
const COL_W = 4; // largeur d'une colonne du tas (px)

type Flake = { x: number; y: number; r: number; vy: number; drift: number; phase: number; blue: boolean };

export default function SnowFall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let flakes: Flake[] = [];
    let pile: number[] = [];
    let raf = 0;
    let last = 0;

    const spawn = (anywhere: boolean): Flake => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r: 1.2 + Math.random() * 2.4,
      vy: 28 + Math.random() * 45,
      drift: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      blue: Math.random() < 0.4, // ~4 flocons sur 10 sont bleutés brillants
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(w / COL_W) + 1;
      const old = pile;
      pile = Array.from({ length: cols }, (_, i) => old[i] ?? 0);
      const count = Math.min(140, Math.max(40, Math.round(w / 13)));
      while (flakes.length < count) flakes.push(spawn(true));
      flakes.length = count;
    };

    const addSnow = (x: number, amount: number) => {
      const c = Math.min(pile.length - 1, Math.max(0, Math.floor(x / COL_W)));
      // le tas s'étale : on dépose au centre et un peu sur les voisines
      for (let k = -3; k <= 3; k++) {
        const i = c + k;
        if (i < 0 || i >= pile.length) continue;
        const share = amount * (1 - Math.abs(k) / 4);
        pile[i] = Math.min(MAX_PILE, pile[i] + share);
      }
    };

    const smooth = () => {
      // lissage léger pour éviter les pics : la neige s'affaisse vers les voisines
      for (let i = 1; i < pile.length - 1; i++) {
        const avg = (pile[i - 1] + pile[i + 1]) / 2;
        if (pile[i] > avg + 2.5) {
          const d = (pile[i] - avg) * 0.15;
          pile[i] -= d;
          pile[i - 1] += d / 2;
          pile[i + 1] += d / 2;
        }
      }
    };

    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      ctx.clearRect(0, 0, w, h);

      // « sol » = bas réel de la page (visible seulement quand on arrive en bas)
      const base = document.documentElement.scrollHeight - window.scrollY;

      // mélange de flocons blancs et bleutés, avec fin contour bleu : visibles sur fonds sombres comme clairs
      ctx.lineWidth = 0.8;
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.phase += dt * 1.3;
        f.x += Math.sin(f.phase) * f.drift * dt;
        if (f.x < -5) f.x = w + 5;
        if (f.x > w + 5) f.x = -5;

        const col = Math.min(pile.length - 1, Math.max(0, Math.floor(f.x / COL_W)));
        const ground = base - pile[col];
        if (f.y + f.r >= ground) {
          // le flocon se pose sur le tas, au bas de la page
          addSnow(f.x, f.r * 1.5);
          Object.assign(f, spawn(false));
          continue;
        }
        if (f.y > h + 10) {
          // le sol est plus bas que l'écran : la neige s'y accumule quand même, hors de vue
          if (Math.random() < 0.5) addSnow(f.x, f.r * 1.5);
          Object.assign(f, spawn(false));
          continue;
        }
        if (f.blue) {
          // bleuté brillant : légère lueur, un peu transparent
          ctx.fillStyle = 'rgba(160,200,255,0.62)';
          ctx.strokeStyle = 'rgba(70,110,230,0.4)';
          ctx.shadowColor = 'rgba(120,170,255,0.75)';
          ctx.shadowBlur = 6;
        } else {
          ctx.fillStyle = 'rgba(255,255,255,0.6)';
          ctx.strokeStyle = 'rgba(59,63,196,0.32)';
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.shadowBlur = 0;

      smooth();

      // le tas de neige
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = 'rgba(59,63,196,0.35)';
      ctx.lineWidth = 1.5;
      if (base - MAX_PILE < h) {
        ctx.beginPath();
        ctx.moveTo(0, base);
        for (let i = 0; i < pile.length; i++) ctx.lineTo(i * COL_W, base - pile[i]);
        ctx.lineTo(w + COL_W, base);
        ctx.closePath();
        ctx.fill();
        // seule la crête du tas est cernée
        ctx.beginPath();
        for (let i = 0; i < pile.length; i++) {
          const y = base - pile[i] - 0.75;
          if (i === 0) ctx.moveTo(0, y);
          else ctx.lineTo(i * COL_W, y);
        }
        ctx.stroke();
      }

      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    />
  );
}
