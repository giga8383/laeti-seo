'use client';

import { useEffect, useRef, useState } from 'react';
import { Cookie, X } from '@phosphor-icons/react';
import { inter } from '@/lib/fonts';

const crumbs = [
  { x: -6,  delay: 0,    size: 3   },
  { x:  2,  delay: 0.3,  size: 2   },
  { x:  7,  delay: 0.6,  size: 2.5 },
  { x: -2,  delay: 0.9,  size: 2   },
];

function CookieIcon() {
  return (
    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <Cookie size={22} weight="regular" />
      {crumbs.map((c, i) => (
        <span
          key={i}
          className="cookie-crumb"
          style={{
            position: 'absolute',
            bottom: '-2px',
            left: `calc(50% + ${c.x}px)`,
            width: `${c.size}px`,
            height: `${c.size}px`,
            borderRadius: '50%',
            background: 'currentColor',
            display: 'block',
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}
    </span>
  );
}

export default function CookieConsent() {
  const [visible, setVisible]   = useState(false);
  const [decided, setDecided]   = useState(true);
  const [onLight, setOnLight]   = useState(false); // true si fond blanc sous le bouton
  const barRef = useRef<HTMLDivElement>(null);

  // Publie la hauteur réelle du bandeau (variable CSS --cookie-banner-h) : sur smartphone le
  // texte passe sur plusieurs lignes, et le bouton WhatsApp doit se placer au-dessus.
  useEffect(() => {
    const root = document.documentElement;
    const el = barRef.current;
    if (!visible || !el) {
      root.style.removeProperty('--cookie-banner-h');
      return;
    }
    const update = () => root.style.setProperty('--cookie-banner-h', `${el.offsetHeight}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty('--cookie-banner-h');
    };
  }, [visible]);

  useEffect(() => {
    const stored = localStorage.getItem('cookie-consent');
    if (!stored) {
      setDecided(false);
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (visible) {
      document.body.setAttribute('data-cookie-banner', 'open');
    } else {
      document.body.removeAttribute('data-cookie-banner');
    }
  }, [visible]);

  useEffect(() => {
    const check = () => {
      // Détecte la couleur de fond au centre de l'écran
      const x = window.innerWidth / 2;
      const y = window.innerHeight / 2;
      const stack = document.elementsFromPoint(x, y);
      for (const el of stack) {
        let node: Element | null = el;
        while (node && node !== document.body) {
          const bg = window.getComputedStyle(node).backgroundColor;
          if (bg && bg !== 'rgba(0, 0, 0, 0)') {
            setOnLight(bg === 'rgb(255, 255, 255)');
            return;
          }
          node = node.parentElement;
        }
      }
      setOnLight(false);
    };

    window.addEventListener('scroll', check, { passive: true });
    check();
    return () => window.removeEventListener('scroll', check);
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
    setDecided(true);
  };

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setVisible(false);
    setDecided(true);
  };

  if (decided) return null;

  return (
    <>
      <style>{`
        @keyframes cookie-crumb { 0% { transform: translateY(0) scale(1); opacity: 0; } 27% { transform: translateY(10px) scale(0.9); opacity: 0.8; } 54%, 100% { transform: translateY(18px) scale(0.6); opacity: 0; } }
        .cookie-crumb { opacity: 0; animation: cookie-crumb 2.6s ease-in infinite; }
        @keyframes cookie-btn-in { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
        @keyframes cookie-bar-in { from { opacity: 0; transform: translateY(100px); } to { opacity: 1; transform: translateY(0); } }
        .cookie-btn-in { animation: cookie-btn-in 0.25s ease both; }
        .cookie-bar-in { animation: cookie-bar-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) both; }
        @media (prefers-reduced-motion: reduce) { .cookie-crumb, .cookie-btn-in, .cookie-bar-in { animation: none; } .cookie-crumb { opacity: 0; } }
      `}</style>
      {/* Bouton discret */}
        {!visible && (
          <button
            className="cookie-btn-in"
            onClick={() => setVisible(true)}
            aria-label="Gestion des cookies"
            style={{
              position: 'fixed',
              bottom: '24px',
              left: '24px',
              zIndex: 50,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: onLight ? 'rgba(39,39,154,0.08)' : 'rgba(255,255,255,0.08)',
              border: onLight ? '1px solid rgba(39,39,154,0.20)' : '1px solid rgba(255,255,255,0.15)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              boxShadow: onLight
                ? 'inset 0 1px 0 rgba(255,255,255,0.80), 0 2px 8px rgba(39,39,154,0.10)'
                : 'inset 0 1px 0 rgba(255,255,255,0.12)',
              cursor: 'pointer',
              color: onLight ? 'rgba(39,39,154,0.60)' : 'rgba(255,255,255,0.55)',
              transition: 'background 0.35s, color 0.35s, border-color 0.35s, box-shadow 0.35s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = onLight ? 'rgba(39,39,154,0.14)' : 'rgba(255,255,255,0.14)';
              (e.currentTarget as HTMLButtonElement).style.color = onLight ? 'rgba(39,39,154,1)' : 'rgba(255,255,255,0.9)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = onLight ? 'rgba(39,39,154,0.08)' : 'rgba(255,255,255,0.08)';
              (e.currentTarget as HTMLButtonElement).style.color = onLight ? 'rgba(39,39,154,0.60)' : 'rgba(255,255,255,0.55)';
            }}
          >
            <CookieIcon />
          </button>
        )}

      {/* Barre cookie */}
        {visible && (
          <div
            ref={barRef}
            className="cookie-bar-in"
            style={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 50,
              background: 'rgba(255,255,255,0.88)',
              borderTop: '1px solid rgba(39,39,154,0.12)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: '0 -4px 24px -4px rgba(0,0,0,0.08)',
              padding: '14px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            {/* Icône */}
            <span style={{ color: '#27279a', flexShrink: 0 }}>
              <Cookie size={20} weight="regular" />
            </span>

            {/* Texte */}
            <p style={{
              fontFamily: 'Inter, "Inter Fallback"',
              fontWeight: 400,
              fontSize: '13px',
              lineHeight: '20px',
              color: 'rgba(27,27,94,0.80)',
              flex: 1,
              margin: 0,
              minWidth: '180px',
            }}>
              Ce site utilise Google Analytics pour mesurer son audience. Vos données ne sont pas revendues et aucun cookie ne sera déposé si vous ne le voulez pas.{' '}
              <a
                href="/politique-de-confidentialite"
                style={{ color: '#27279a', fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: '2px' }}
              >
                Politique Cookies
              </a>
            </p>

            {/* Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              <button
                onClick={decline}
                style={{
                  fontFamily: 'Inter, "Inter Fallback"',
                  fontWeight: 500,
                  fontSize: '13px',
                  lineHeight: '20px',
                  color: 'rgba(27,27,94,0.70)',
                  background: '#ffffff',
                  border: '1px solid rgba(39,39,154,0.22)',
                  cursor: 'pointer',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  transition: 'border-color 0.2s, color 0.2s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(39,39,154,0.45)';
                  e.currentTarget.style.color = 'rgba(27,27,94,1)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(39,39,154,0.22)';
                  e.currentTarget.style.color = 'rgba(27,27,94,0.70)';
                }}
              >
                Pas la peine
              </button>
              <button
                onClick={accept}
                style={{
                  fontFamily: 'Inter, "Inter Fallback"',
                  fontWeight: 600,
                  fontSize: '13px',
                  lineHeight: '20px',
                  color: '#27279a',
                  background: '#ffd426',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '6px 16px',
                  borderRadius: '9999px',
                  transition: 'filter 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.filter = 'brightness(1.08)')}
                onMouseLeave={e => (e.currentTarget.style.filter = 'brightness(1)')}
              >
                Ok go !
              </button>
            </div>

            {/* Fermer sans choisir */}
            <button
              onClick={() => setVisible(false)}
              aria-label="Fermer"
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'rgba(27,27,94,0.30)',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                flexShrink: 0,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'rgba(27,27,94,0.70)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(27,27,94,0.30)')}
            >
              <X size={14} weight="bold" />
            </button>
          </div>
        )}
    </>
  );
}
