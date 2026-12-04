'use client';

import { useEffect, useRef, useState } from 'react';

/* Éclats de terre projetés à l'impact du pin : [décalage x, hauteur du jet, taille, jaune ?] */
const debris = [
  [-52, -34, 4, false], [-34, -54, 3, true], [-18, -44, 5, false], [-6, -64, 3, false],
  [8, -60, 4, true], [22, -46, 3, false], [38, -52, 5, false], [54, -32, 3, true],
] as const;

export default function OffreHeroIllustration() {
  const root = useRef<HTMLDivElement>(null);
  const pinWrap = useRef<HTMLDivElement>(null);
  const pinDrop = useRef<HTMLDivElement>(null);
  /* Classements affichés : « Avant » remonte de 50 à 9, « Après » de 100 à 1 (le 1 brille en arrivant) */
  const [avant, setAvant] = useState(50);
  const [apres, setApres] = useState(100);
  const [oneLanded, setOneLanded] = useState(false);

  /* Tout démarre quand l'illustration devient visible (sur ordinateur : dès l'ouverture ; sur
     mobile : quand on arrive dessus). Le pin part alors du haut de l'écran : on mesure la distance
     jusqu'à son emplacement final et on la donne à l'animation (variable CSS --drop). */
  useEffect(() => {
    const el = root.current;
    if (!el || !pinWrap.current || !pinDrop.current) return;
    const timers: number[] = [];
    let raf = 0;

    /* Compte de `from` à `to` (en ralentissant à l'arrivée) après `delay` ms, sur `dur` ms */
    const count = (from: number, to: number, delay: number, dur: number, set: (n: number) => void, done?: () => void) => {
      timers.push(window.setTimeout(() => {
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / dur, 1);
          set(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
          else done?.();
        };
        raf = requestAnimationFrame(tick);
      }, delay));
    };

    const play = () => {
      const top = pinWrap.current!.getBoundingClientRect().top;
      pinDrop.current!.style.setProperty('--drop', `${-Math.max(top + 40, 300)}px`);
      el.classList.add('is-playing');
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setAvant(9); setApres(1); setOneLanded(true);
        return;
      }
      /* Le pin touche la carte à ~1,65 s : « Avant » démarre à l'impact, « Après » juste derrière */
      count(50, 9, 1650, 1700, setAvant);
      count(100, 1, 3000, 2400, setApres, () => setOneLanded(true));
    };
    if (typeof IntersectionObserver === 'undefined') play();
    const io = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { play(); io!.disconnect(); }
    }, { threshold: 0.5 });
    if (io) io.observe(el);
    return () => { io?.disconnect(); timers.forEach(clearTimeout); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={root} className="offre-root relative w-full select-none" style={{ height: '420px' }}>

      {/* Animations 100 % CSS : vrille de la fiche, chute du pin, impact, dérive de la carte.
          Chronologie : le pin part à 0,7 s, tombe en ~0,95 s et touche la carte à ~1,65 s. */}
      <style>{`
        @keyframes offre-card-spin {
          from { transform: rotateY(1440deg); }
          to   { transform: rotateY(0deg); }
        }
        @keyframes offre-map-drift {
          0%   { transform: translate3d(0, 0, 0) scale(1.04); }
          50%  { transform: translate3d(-12px, 8px, 0) scale(1.04) rotate(0.6deg); }
          100% { transform: translate3d(0, 0, 0) scale(1.04); }
        }
        @keyframes offre-map-jolt {
          0%   { transform: translate(0, 0); }
          12%  { transform: translate(0, 6px); }
          28%  { transform: translate(-4px, -2px); }
          44%  { transform: translate(3px, 2px); }
          60%  { transform: translate(-2px, -1px); }
          76%  { transform: translate(1px, 1px); }
          100% { transform: translate(0, 0); }
        }
        /* Chute depuis le haut de la page, écrasement à l'impact, puis tremblements qui s'amortissent */
        @keyframes offre-pin-drop {
          0%   { transform: translateY(var(--drop, -600px)) rotate(0deg) scale(1, 1); opacity: 0; animation-timing-function: cubic-bezier(0.55, 0, 0.9, 0.5); }
          1%   { opacity: 1; }
          34%  { transform: translateY(0) rotate(0deg) scale(1, 1); animation-timing-function: ease-out; }
          36%  { transform: translateY(3px) rotate(0deg) scale(1.22, 0.76); animation-timing-function: ease-out; }
          42%  { transform: translateY(3px) rotate(-11deg) scale(1, 1); animation-timing-function: ease-in-out; }
          50%  { transform: translateY(3px) rotate(9deg); animation-timing-function: ease-in-out; }
          58%  { transform: translateY(3px) rotate(-7deg); animation-timing-function: ease-in-out; }
          66%  { transform: translateY(3px) rotate(5deg); animation-timing-function: ease-in-out; }
          74%  { transform: translateY(3px) rotate(-3.5deg); animation-timing-function: ease-in-out; }
          82%  { transform: translateY(3px) rotate(2.2deg); animation-timing-function: ease-in-out; }
          90%  { transform: translateY(3px) rotate(-1deg); animation-timing-function: ease-in-out; }
          100% { transform: translateY(3px) rotate(0deg); opacity: 1; }
        }
        @keyframes offre-crater-open {
          0%   { transform: scale(0, 0); opacity: 0; }
          8%   { opacity: 1; }
          45%  { transform: scale(1.3, 1.25); }
          100% { transform: scale(1, 1); opacity: 1; }
        }
        @keyframes offre-pin-ripple {
          0%   { transform: translate(-50%, -50%) scale(0.2, 0.08); opacity: 0; }
          4%   { opacity: 0.85; }
          100% { transform: translate(-50%, -50%) scale(3.4, 1.15); opacity: 0; }
        }
        @keyframes offre-one-glow {
          0%, 100% { text-shadow: 0 0 6px rgba(255,212,38,0.9), 0 0 14px rgba(255,212,38,0.7), 0 0 28px rgba(255,212,38,0.45); }
          50%      { text-shadow: 0 0 10px rgba(255,236,140,1), 0 0 26px rgba(255,212,38,0.95), 0 0 54px rgba(255,212,38,0.7); }
        }
        @keyframes offre-one-pop {
          0%   { transform: scale(1); }
          35%  { transform: scale(1.35); }
          100% { transform: scale(1); }
        }
        @keyframes offre-debris {
          0%   { transform: translate(0, 0) scale(1); opacity: 0; }
          6%   { opacity: 1; }
          45%  { transform: translate(calc(var(--dx) * 0.7), var(--dy)); opacity: 1; }
          100% { transform: translate(var(--dx), calc(var(--dy) + 36px)) scale(0.4); opacity: 0; }
        }
        .offre-one { display: inline-block; color: #ffd426; transform-origin: 30% 60%;
                     animation: offre-one-pop 0.7s ease-out both, offre-one-glow 2.2s 0.7s ease-in-out infinite; }
        .offre-card-spin  { animation: offre-card-spin 2.6s 0.25s cubic-bezier(0.1, 0.75, 0.2, 1) both; transform-origin: 50% 50%; will-change: transform; }
        .offre-map-drift  { animation: offre-map-drift 16s ease-in-out infinite; will-change: transform; }
        .offre-map-jolt   { animation: offre-map-jolt 0.65s 1.65s ease-out both; }
        .offre-pin-drop   { animation: offre-pin-drop 2.8s 0.7s both; transform-origin: 50% 100%; }
        .offre-crater     { animation: offre-crater-open 0.5s 1.65s ease-out both; }
        .offre-pin-ripple { animation: offre-pin-ripple 1.3s 1.65s ease-out both; }
        .offre-debris     { animation: offre-debris 0.95s ease-out both; animation-delay: calc(1.65s + var(--d)); }
        /* En attente tant que l'illustration n'est pas à l'écran */
        .offre-root .offre-card-spin, .offre-root .offre-map-jolt, .offre-root .offre-pin-drop,
        .offre-root .offre-crater, .offre-root .offre-pin-ripple, .offre-root .offre-debris { animation-play-state: paused; }
        .offre-root.is-playing .offre-card-spin, .offre-root.is-playing .offre-map-jolt, .offre-root.is-playing .offre-pin-drop,
        .offre-root.is-playing .offre-crater, .offre-root.is-playing .offre-pin-ripple, .offre-root.is-playing .offre-debris { animation-play-state: running; }
        @media (prefers-reduced-motion: reduce) {
          .offre-card-spin, .offre-map-drift, .offre-map-jolt, .offre-pin-drop { animation: none; }
          .offre-pin-drop { transform: translateY(3px); }
          .offre-crater, .offre-pin-ripple, .offre-debris { display: none; }
          .offre-one { animation: none; text-shadow: 0 0 8px rgba(255,212,38,0.9), 0 0 20px rgba(255,212,38,0.6); }
        }
      `}</style>

      {/* ── Carte : grille, routes, halo, trou et pins dérivent doucement (le pin reste planté dedans) ── */}
      <div className="offre-map-jolt absolute inset-0">
      <div className="offre-map-drift absolute inset-0">

      {/* ── Grille de fond façon map ── */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 480 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Grid lines */}
        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={i * 53} y1="0" x2={i * 53} y2="420"
            stroke="rgba(255,255,255,0.04)" strokeWidth="1"
          />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1="0" y1={i * 53} x2="480" y2={i * 53}
            stroke="rgba(255,255,255,0.04)" strokeWidth="1"
          />
        ))}

        {/* Routes stylisées */}
        <path d="M0 210 Q120 190 240 215 Q360 240 480 210" stroke="rgba(255,255,255,0.07)" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M160 0 Q175 105 165 210 Q155 315 170 420" stroke="rgba(255,255,255,0.07)" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M320 0 Q335 140 310 280 Q295 360 330 420" stroke="rgba(255,255,255,0.05)" strokeWidth="5" fill="none" strokeLinecap="round" />

        {/* Zone de chaleur / halo */}
        <circle cx="240" cy="210" r="100" fill="rgba(255,212,38,0.04)" />
        <circle cx="240" cy="210" r="60" fill="rgba(255,212,38,0.06)" />
      </svg>

      {/* ── Point d'impact (pointe du pin) : trou dans la carte, onde et éclats ── */}
      <div className="absolute" aria-hidden="true" style={{ top: '264px', left: '50%', width: 0, height: 0, pointerEvents: 'none' }}>
        <div
          className="offre-crater"
          style={{
            position: 'absolute', left: '-36px', top: '-12px', width: '72px', height: '24px', borderRadius: '50%',
            background: 'radial-gradient(ellipse at 50% 55%, rgba(6,6,40,0.98) 0%, rgba(12,12,62,0.9) 48%, rgba(27,27,94,0) 74%)',
            boxShadow: 'inset 0 3px 7px rgba(0,0,0,0.65), 0 0 0 2px rgba(255,255,255,0.16), 0 -2px 0 2px rgba(255,255,255,0.10)',
          }}
        />
        <div
          className="offre-pin-ripple"
          style={{
            position: 'absolute', left: 0, top: 0, width: '60px', height: '60px', borderRadius: '50%',
            border: '2px solid rgba(255,212,38,0.7)',
            background: 'radial-gradient(circle, rgba(255,212,38,0.28), rgba(255,212,38,0) 70%)',
          }}
        />
        {debris.map(([dx, dy, size, yellow], i) => (
          <span
            key={i}
            className="offre-debris"
            style={{
              position: 'absolute', left: `${-size / 2}px`, top: `${-size / 2}px`, width: `${size}px`, height: `${size}px`,
              borderRadius: '50%', background: yellow ? '#ffd426' : 'rgba(255,255,255,0.7)',
              ['--dx' as string]: `${dx}px`, ['--dy' as string]: `${dy}px`, ['--d' as string]: `${i * 0.012}s`,
            }}
          />
        ))}
      </div>

      {/* ── Pin principal (le vôtre) : tombe du haut de la page et se plante dans la carte ── */}
      <div ref={pinWrap} className="absolute" style={{ top: '220px', left: '50%', transform: 'translateX(-50%)' }}>
        <div ref={pinDrop} className="offre-pin-drop" style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50% 50% 50% 0',
            transform: 'rotate(-45deg)',
            background: '#ffd426',
            boxShadow: '0 0 0 4px rgba(255,212,38,0.25), 0 0 20px rgba(255,212,38,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ transform: 'rotate(45deg)', width: '10px', height: '10px', borderRadius: '50%', background: '#27279a' }} />
          </div>
          <div style={{ width: '2px', height: '12px', background: 'rgba(255,212,38,0.4)', marginTop: '2px' }} />
        </div>
      </div>

      {/* ── Petits pins concurrents ── */}
      {[
        { top: '195px', left: '25%', opacity: 0.3 },
        { top: '260px', left: '72%', opacity: 0.25 },
        { top: '175px', left: '68%', opacity: 0.2 },
      ].map((pin, i) => (
        <div key={i} className="absolute" style={{ top: pin.top, left: pin.left, opacity: pin.opacity }}>
          <div style={{
            width: '18px', height: '18px', borderRadius: '50% 50% 50% 0',
            transform: 'rotate(-45deg)',
            background: 'rgba(255,255,255,0.6)',
          }} />
        </div>
      ))}

      </div>{/* fin de la carte qui dérive */}
      </div>{/* fin du choc */}

      {/* ── Fiche Google Business : pancarte qui tourne ── */}
      <div
        className="absolute"
        style={{ top: '32px', left: '50%', transform: 'translateX(-50%)', width: '320px', perspective: '900px' }}
      >
      <div
        className="offre-card-spin"
        style={{
          width: '320px',
          borderRadius: '16px',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.12)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.10), 0 20px 60px -12px rgba(0,0,0,0.3)',
          padding: '16px',
        }}
      >
        {/* Header fiche */}
        <div className="flex items-start gap-3 mb-3">
          {/* Photo miniature */}
          <div style={{
            width: '44px', height: '44px', borderRadius: '10px', flexShrink: 0,
            background: 'linear-gradient(135deg, rgba(255,212,38,0.25), rgba(255,212,38,0.08))',
            border: '1px solid rgba(255,212,38,0.20)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke="#ffd426" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 22V12h6v10" stroke="#ffd426" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            {/* Nom */}
            <div style={{ height: '10px', width: '140px', borderRadius: '4px', background: 'rgba(255,255,255,0.55)', marginBottom: '6px' }} />
            {/* Catégorie */}
            <div style={{ height: '8px', width: '90px', borderRadius: '4px', background: 'rgba(255,255,255,0.20)' }} />
          </div>
        </div>

        {/* Étoiles + avis */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(i => (
              <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill={i <= 4 ? '#ffd426' : 'rgba(255,255,255,0.2)'}>
                <path d="M6 1l1.35 2.73L10.5 4.2l-2.25 2.19.53 3.1L6 8l-2.78 1.5.53-3.1L1.5 4.2l3.15-.47L6 1z"/>
              </svg>
            ))}
          </div>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', fontFamily: 'Inter, sans-serif' }}>4.8 · 47 avis</span>
          <span style={{
            marginLeft: 'auto', fontSize: '10px', fontWeight: 600,
            color: '#ffd426', background: 'rgba(255,212,38,0.12)',
            border: '1px solid rgba(255,212,38,0.25)',
            padding: '2px 8px', borderRadius: '999px', fontFamily: 'Inter, sans-serif',
          }}>Ouvert</span>
        </div>

        {/* Ligne position */}
        <div className="flex items-center gap-2 mb-3">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="rgba(255,212,38,0.6)"/>
          </svg>
          <div style={{ height: '8px', width: '160px', borderRadius: '4px', background: 'rgba(255,255,255,0.18)' }} />
        </div>

        {/* Barre de séparation */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', marginBottom: '12px' }} />

        {/* Badge #1 */}
        <div className="flex items-center gap-2">
          <div style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            background: 'rgba(255,212,38,0.12)', border: '1px solid rgba(255,212,38,0.22)',
            borderRadius: '8px', padding: '5px 10px',
          }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#ffd426">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#ffd426', fontFamily: 'Inter, sans-serif' }}>#1 sur Google Maps</span>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: '8px', padding: '5px 10px',
          }}>
            <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif' }}>Votre secteur</span>
          </div>
        </div>
      </div>

      </div>{/* fin de la pancarte */}

      {/* ── Encadré flottant "Avant" : le classement descend jusqu'à sa valeur de départ ── */}
      <div
        className="absolute"
        style={{
          bottom: '20px', left: '12px',
          borderRadius: '16px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.14)',
          backdropFilter: 'blur(10px)',
          padding: '14px 18px',
          width: 'min(210px, 46%)',
          boxShadow: '0 12px 30px -10px rgba(0,0,0,0.4)',
        }}
      >
        <p style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'rgba(255,100,100,0.8)', flexShrink: 0 }} />
          Avant diagnostic
        </p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', fontFamily: 'Inter, sans-serif', fontVariantNumeric: 'tabular-nums' }}>
          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)' }}>position</span>
          <span style={{ fontSize: '30px', lineHeight: '34px', fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>
            #{avant}
          </span>
        </div>
      </div>

      {/* ── Encadré flottant "Après" : le classement remonte jusqu'à 1, qui brille ── */}
      <div
        className="absolute"
        style={{
          bottom: '20px', right: '12px',
          borderRadius: '16px',
          background: 'rgba(255,212,38,0.09)',
          border: '1px solid rgba(255,212,38,0.28)',
          backdropFilter: 'blur(10px)',
          padding: '14px 18px',
          width: 'min(210px, 46%)',
          boxShadow: oneLanded
            ? '0 10px 28px -8px rgba(255,212,38,0.4), 0 0 34px 3px rgba(255,212,38,0.4)'
            : '0 10px 28px -8px rgba(255,212,38,0.18)',
          transition: 'box-shadow 0.6s ease',
        }}
      >
        <p style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '11px', color: 'rgba(255,212,38,0.75)', fontFamily: 'Inter, sans-serif', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffd426', flexShrink: 0 }} />
          Après sprint
        </p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', fontFamily: 'Inter, sans-serif', fontVariantNumeric: 'tabular-nums' }}>
          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)' }}>position</span>
          <span style={{ fontSize: '30px', lineHeight: '34px', fontWeight: 800, color: oneLanded ? '#ffd426' : 'rgba(255,255,255,0.92)', transition: 'color 0.4s ease' }}>
            #<span className={oneLanded ? 'offre-one' : undefined}>{apres}</span>
          </span>
        </div>
      </div>

    </div>
  );
}
