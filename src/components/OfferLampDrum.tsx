/* Luminaire drum dessiné à l'encre : composant SERVEUR (pas de 'use client').
   Les hachures utilisent Math.sin : calculées côté serveur seulement, elles ne peuvent pas
   différer entre serveur et navigateur. Le scintillement est géré par OfferLamp (enveloppe client). */
export default function OfferLampDrum() {
  return (
      <svg
        className="absolute"
        style={{ top: '0%', left: '50%', transform: 'translateX(-50%)' }}
        width="280" height="220" viewBox="0 0 280 220" fill="none"
      >
        {/* ── Câble ── */}
        <line x1="140" y1="0" x2="140" y2="58"
          stroke="#0a1a2e" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="141.3" y1="2" x2="141.3" y2="56"
          stroke="#0a1a2e" strokeWidth="0.6" opacity="0.5" />

        {/* ── Bandeau supérieur — hachures sans fond solide ── */}
        {Array.from({ length: 32 }).map((_, i) => {
          const seed = ((Math.sin((i + 5) * 73.1) * 10000) % 1 + 1) % 1;
          const x = 84 + i * 1.8;
          return (
            <line key={`top-${i}`}
              x1={x + seed * 1.5} y1={53 + seed * 3}
              x2={x - 2 + seed * 3} y2={67 - seed * 2}
              stroke="#1e3a6e" strokeWidth={0.55 + seed * 0.4}
              opacity={0.65 + seed * 0.30} strokeLinecap="round" />
          );
        })}
        {/* Quelques croisements sur le bandeau */}
        {Array.from({ length: 14 }).map((_, i) => {
          const seed = ((Math.sin((i + 30) * 41.7) * 10000) % 1 + 1) % 1;
          const x = 86 + i * 4 + seed * 2;
          return (
            <line key={`tc-${i}`}
              x1={x} y1={56 + seed * 4}
              x2={x + 5 + seed * 4} y2={64 - seed * 2}
              stroke="#0a1a2e" strokeWidth="0.45" opacity="0.6" strokeLinecap="round" />
          );
        })}

        {/* ── Très léger fond pour donner volume sans masquer le sketch ── */}
        <path
          d="M78 60 Q75 95 80 134 L200 134 Q205 95 202 60 Z"
          fill="#1e3a6e" opacity="0.10"
        />

        {/* ── HACHURES VERTICALES principales (corps) ── */}
        {Array.from({ length: 130 }).map((_, i) => {
          const seed1 = ((Math.sin((i + 1) * 12.9898) * 43758.5453) % 1 + 1) % 1;
          const seed2 = ((Math.sin((i + 1) * 78.233) * 43758.5453) % 1 + 1) % 1;
          const seed3 = ((Math.sin((i + 1) * 39.7411) * 43758.5453) % 1 + 1) % 1;
          const x1 = 80 + seed1 * 122;
          const y1 = 62 + seed2 * 70;
          const len = 8 + seed3 * 22;
          const angle = -100 + seed3 * 32;
          const rad = (angle * Math.PI) / 180;
          const x2 = x1 + len * Math.cos(rad);
          const y2 = y1 + len * Math.sin(rad);
          // Mélange de couleurs pour donner profondeur
          const colors = ['#0a1a2e', '#1e3a6e', '#142036', '#0a1a2e'];
          const color = colors[i % 4];
          return (
            <line key={`h-${i}`}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={color}
              strokeWidth={0.5 + seed2 * 0.6}
              opacity={0.55 + seed1 * 0.35}
              strokeLinecap="round"
            />
          );
        })}

        {/* ── Hachures diagonales croisées (couche moins dense) ── */}
        {Array.from({ length: 50 }).map((_, i) => {
          const seed1 = ((Math.sin((i + 50) * 22.4) * 43758.5453) % 1 + 1) % 1;
          const seed2 = ((Math.sin((i + 50) * 91.2) * 43758.5453) % 1 + 1) % 1;
          const x1 = 82 + seed1 * 118;
          const y1 = 64 + seed2 * 66;
          const len = 10 + seed2 * 16;
          const angle = -50 + seed1 * 25;
          const rad = (angle * Math.PI) / 180;
          return (
            <line key={`d-${i}`}
              x1={x1} y1={y1}
              x2={x1 + len * Math.cos(rad)} y2={y1 + len * Math.sin(rad)}
              stroke={i % 2 === 0 ? '#1e3a6e' : '#0a1a2e'}
              strokeWidth={0.4 + seed2 * 0.3} opacity={0.45 + seed1 * 0.3}
              strokeLinecap="round"
            />
          );
        })}

        {/* ── Boucles de griffonnage (style "stylo qui revient") ── */}
        {Array.from({ length: 18 }).map((_, i) => {
          const seed1 = ((Math.sin((i + 300) * 31.7) * 43758.5453) % 1 + 1) % 1;
          const seed2 = ((Math.sin((i + 300) * 17.4) * 43758.5453) % 1 + 1) % 1;
          const cx = 90 + i * 7 + seed1 * 4;
          const cy = 75 + seed2 * 50;
          const w = 4 + seed1 * 3;
          const h = 8 + seed2 * 4;
          return (
            <path key={`s-${i}`}
              d={`M${cx} ${cy} q${w} ${-h} ${w * 2} 0 q${-w} ${h} ${-w * 2} 0`}
              stroke="#0a1a2e" strokeWidth="0.6" fill="none"
              opacity={0.55 + seed1 * 0.30} strokeLinecap="round"
            />
          );
        })}

        {/* ── Quelques zébrures plus longues qui traversent ── */}
        {Array.from({ length: 18 }).map((_, i) => {
          const seed = ((Math.sin((i + 200) * 55.7) * 43758.5453) % 1 + 1) % 1;
          const x = 86 + i * 6 + seed * 3;
          return (
            <line key={`z-${i}`}
              x1={x} y1={64 + seed * 4}
              x2={x - 5 + seed * 10} y2={128 - seed * 5}
              stroke="#1e3a6e" strokeWidth={0.55 + seed * 0.35}
              opacity={0.55 + seed * 0.25} strokeLinecap="round"
            />
          );
        })}

        {/* ── Contour droit et gauche du drum (renfort encre, plus fin) ── */}
        <path d="M78 60 Q75 95 80 134"
          stroke="#0a1a2e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M202 60 Q205 95 200 134"
          stroke="#0a1a2e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Contour fantôme légèrement décalé */}
        <path d="M79 62 Q76 95 81 132"
          stroke="#1e3a6e" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.6" />
        <path d="M201 62 Q204 95 199 132"
          stroke="#1e3a6e" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.6" />

        {/* ── Bord supérieur du drum (ligne d'horizon) ── */}
        <ellipse cx="140" cy="60" rx="62" ry="9.5"
          stroke="#0a1a2e" strokeWidth="1.8" fill="none" />

        {/* ── OUVERTURE INFÉRIEURE ── */}
        {/* Ampoule éteinte : l'intérieur est pâle */}
        <ellipse cx="140" cy="138" rx="58" ry="11" fill="#e3e6ee" />
        <ellipse cx="140" cy="135" rx="55" ry="9" fill="#cfd4e0" opacity="0.65" />
        {/* Ampoule allumée : l'intérieur jaune vif, qui grésille puis éclaire (animé en CSS) */}
        <g className="lamp-glow">
          <ellipse cx="140" cy="138" rx="58" ry="11" fill="#fde047" />
          <ellipse cx="140" cy="135" rx="55" ry="9" fill="#facc15" opacity="0.65" />
        </g>
        {/* Cerne du bord intérieur supérieur (arrière de l'ouverture) */}
        <path d="M84 134 Q140 122 196 134"
          stroke="#0a1a2e" strokeWidth="1.4" fill="none" />
        {/* Cerne du bord d'ouverture (encre épaisse) */}
        <ellipse cx="140" cy="138" rx="58" ry="11"
          stroke="#0a1a2e" strokeWidth="2.2" fill="none" />

        {/* ── Petites hachures sous l'ouverture (épaisseur du bord) ── */}
        {Array.from({ length: 20 }).map((_, i) => {
          const x = 86 + i * 5.5;
          const seed = ((Math.sin((i + 100) * 17.3) * 1000) % 1 + 1) % 1;
          return (
            <line key={`bot-${i}`}
              x1={x} y1={148 + seed * 2}
              x2={x - 1 + seed * 2} y2={154 + seed * 2}
              stroke="#0a1a2e" strokeWidth="0.5" opacity="0.55"
              strokeLinecap="round" />
          );
        })}

        {/* ── Quelques griffures de marker jaune au-dessus de l'ouverture (peinture) : elles s'allument aussi ── */}
        <g className="lamp-glow">
        <line x1="92" y1="142" x2="118" y2="138" stroke="#ffd426" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
        <line x1="125" y1="141" x2="155" y2="137" stroke="#ffd426" strokeWidth="1.4" opacity="0.7" strokeLinecap="round" />
        <line x1="160" y1="139" x2="188" y2="142" stroke="#ffd426" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
        </g>
      </svg>
  );
}
