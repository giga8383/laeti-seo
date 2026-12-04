'use client';

import { useEffect, useRef, useState } from 'react';

/* Luminaire suspendu de la section « Deux offres » : éteint au départ ; quand on arrive dessus en
   descendant, il grésille un petit peu (1,6 s), puis s'allume franchement et RESTE allumé : il éclaire
   les deux offres sans clignoter en boucle. Tout est de l'opacité animée en CSS (fluide, léger). */
export default function OfferLamp({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setLit(true); return; }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) { setLit(true); io.disconnect(); }
      },
      // La lampe est tout en haut de la section : on l'allume quand elle est déjà bien entrée dans l'écran
      { threshold: 0, rootMargin: '0px 0px -30% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className={`offer-lamp absolute inset-0${lit ? ' is-lit' : ''}`} aria-hidden="true">
      <style>{`
        .offer-lamp .lamp-glow { opacity: 0; will-change: opacity; }
        /* Allumage : un petit grésillement (quelques étincelles), puis la lumière tient pour de bon */
        @keyframes lamp-ignite {
          0%   { opacity: 0; }
          8%   { opacity: 0.8; }
          11%  { opacity: 0.05; }
          24%  { opacity: 0.55; }
          28%  { opacity: 0; }
          42%  { opacity: 0.9; }
          46%  { opacity: 0.15; }
          60%  { opacity: 1; }
          100% { opacity: 1; }
        }
        .offer-lamp.is-lit .lamp-glow { animation: lamp-ignite 1.6s linear both; }

        /* ── Ambiance : toute la zone sous la lampe est plongée dans le noir quand elle est éteinte,
              et la lumière l'éclaire quand elle brille. Ces calques passent PAR-DESSUS le contenu. ── */
        .offer-lamp .lamp-shade, .offer-lamp .lamp-warm {
          position: absolute; left: 0; right: 0; top: 0; height: 1150px; z-index: 20; pointer-events: none;
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 60%, transparent 100%);
                  mask-image: linear-gradient(to bottom, #000 0%, #000 60%, transparent 100%);
        }
        /* Obscurité totale (lampe éteinte) : bleu nuit de la marque */
        .offer-lamp .lamp-dim { background: rgba(10,12,52,0.86); opacity: 1; will-change: opacity; }
        /* Lampe allumée : les deux offres sont bien éclairées ; seule une ombre très légère reste tout au bord */
        .offer-lamp .lamp-vignette {
          background: radial-gradient(ellipse 1100px 900px at 50% 150px,
            rgba(10,12,52,0) 0%, rgba(10,12,52,0) 55%, rgba(10,12,52,0.07) 80%, rgba(10,12,52,0.14) 100%);
        }
        /* Lumière chaude qui teinte le contenu éclairé (se multiplie avec ce qu'il y a dessous) */
        .offer-lamp .lamp-warm {
          background: radial-gradient(ellipse 820px 640px at 50% 150px,
            rgba(255,226,110,0.55) 0%, rgba(255,226,110,0.30) 45%, rgba(255,226,110,0.10) 75%, rgba(255,226,110,0) 100%);
          mix-blend-mode: multiply;
        }
        /* L'obscurité est l'inverse de la lumière : mêmes étincelles, à l'envers, puis elle disparaît pour de bon */
        @keyframes lamp-dim-ignite {
          0%   { opacity: 1; }
          8%   { opacity: 0.2; }
          11%  { opacity: 0.95; }
          24%  { opacity: 0.45; }
          28%  { opacity: 1; }
          42%  { opacity: 0.1; }
          46%  { opacity: 0.85; }
          60%  { opacity: 0; }
          100% { opacity: 0; }
        }
        .offer-lamp.is-lit .lamp-dim { animation: lamp-dim-ignite 1.6s linear both; }
        @media (prefers-reduced-motion: reduce) {
          .offer-lamp .lamp-glow, .offer-lamp.is-lit .lamp-glow { opacity: 1; animation: none; }
          .offer-lamp .lamp-dim, .offer-lamp .lamp-vignette { display: none; }
        }
      `}</style>

      {/* ══════════════════════════════════════════
          LUMINAIRE SUSPENDU — style esquisse marker/encre
          Drum dense hachuré + halo jaune marker
      ══════════════════════════════════════════ */}

      {/* ── Halo lumineux glowy doux qui éclaire vers le bas ── */}

      {/* Couche 1 — halo large très diffus (ambiance) */}
      <div
        className="lamp-glow absolute"
        style={{
          top: '140px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1200px',
          height: '760px',
          maxWidth: '95vw',
          background:
            'radial-gradient(ellipse 55% 70% at 50% 0%, rgba(255,212,38,0.22) 0%, rgba(255,212,38,0.12) 25%, rgba(255,212,38,0.05) 50%, transparent 75%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }}
      />

      {/* Couche 2 — cœur du halo (plus intense, proche de la lampe) */}
      <div
        className="lamp-glow absolute"
        style={{
          top: '160px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '450px',
          maxWidth: '90vw',
          background:
            'radial-gradient(ellipse 50% 60% at 50% 0%, rgba(254,243,199,0.55) 0%, rgba(255,212,38,0.30) 20%, rgba(255,212,38,0.12) 50%, transparent 80%)',
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      {/* Couche 3 — point d'intensité juste sous l'ampoule */}
      <div
        className="lamp-glow absolute"
        style={{
          top: '155px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '300px',
          height: '200px',
          background:
            'radial-gradient(ellipse 50% 60% at 50% 0%, rgba(254,243,199,0.55) 0%, rgba(255,212,38,0.20) 40%, transparent 80%)',
          filter: 'blur(12px)',
          pointerEvents: 'none',
        }}
      />

      {children}

      {/* ── Ombre et lumière par-dessus la section ── */}
      <div className="lamp-shade lamp-dim" />
      <div className="lamp-shade lamp-vignette lamp-glow" />
      <div className="lamp-warm lamp-glow" />
    </div>
  );
}
