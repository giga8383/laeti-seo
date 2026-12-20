'use client';

import { useEffect, useState, useRef } from 'react';
import { List, X, CaretDown, CaretRight } from '@phosphor-icons/react';
import MagneticButton from './MagneticButton';
import { inter } from '@/lib/fonts';

const WA_URL =
  'https://wa.me/33626950750?text=' +
  encodeURIComponent('Bonjour Laetitia, je souhaite en savoir plus sur vos services SEO local.');

function WhatsAppIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const navLinks = [
  { label: 'Consultante SEO freelance', href: '/consultante-seo-freelance' },
  { label: 'Blog',                      href: '/blog'        },
  { label: 'À propos',                  href: '/#qui-suis-je' },
];

const offreItems = [
  { label: 'Audit SEO local', sub: 'Diagnostic Visibilité', href: '/audit-seo-local' },
  { label: 'Sprint local 3 mois', sub: 'Accompagnement complet', href: '/offre' },
];

/* Convertit n'importe quelle couleur CSS (rgb, oklab, lab…) en [r, g, b, alpha]. */
let colorCtx: CanvasRenderingContext2D | null = null;
function toRgba(css: string): [number, number, number, number] | null {
  if (!css) return null;
  if (!colorCtx) {
    const c = document.createElement('canvas');
    c.width = c.height = 1;
    colorCtx = c.getContext('2d', { willReadFrequently: true });
  }
  if (!colorCtx) return null;
  colorCtx.clearRect(0, 0, 1, 1);
  colorCtx.fillStyle = '#000';
  colorCtx.fillStyle = css;
  colorCtx.fillRect(0, 0, 1, 1);
  const d = colorCtx.getImageData(0, 0, 1, 1).data;
  return [d[0], d[1], d[2], d[3] / 255];
}

export default function Navbar() {
  const [scrollY, setScrollY] = useState(0);
  const [isOverLight, setIsOverLight] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [offreOpen, setOffreOpen] = useState(false);
  const offreRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const check = () => {
      setScrollY(window.scrollY);

      // elementsFromPoint retourne tous les éléments empilés à ce point
      // on ignore la navbar elle-même et on cherche la 1ère couleur non transparente
      const stack = document.elementsFromPoint(window.innerWidth / 2, 40);
      for (const el of stack) {
        if (el.closest('[data-navbar]')) continue; // ignore la navbar
        let node: Element | null = el;
        while (node && node !== document.body) {
          const rgba = toRgba(window.getComputedStyle(node).backgroundColor);
          // on ignore les fonds transparents ou presque (voiles, cartes en verre) et on remonte
          if (rgba && rgba[3] > 0.5) {
            // luminosité perçue : fond clair (blanc, jaune, lavande…) => texte sombre
            const lum = (0.299 * rgba[0] + 0.587 * rgba[1] + 0.114 * rgba[2]) / 255;
            setIsOverLight(lum > 0.6);
            return;
          }
          node = node.parentElement;
        }
      }
      setIsOverLight(false); // fond sombre / transparent par défaut
    };

    window.addEventListener('scroll', check, { passive: true });
    check();
    return () => window.removeEventListener('scroll', check);
  }, []);

  // Ferme le dropdown Offre si clic en dehors
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (offreRef.current && !offreRef.current.contains(e.target as Node)) {
        setOffreOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Menu mobile : fermeture avec Échap, blocage du défilement de la page, fermeture automatique
  // si l'écran passe en mode desktop, focus sur le premier lien à l'ouverture.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.setAttribute('data-mobile-menu', 'open'); // masque le bouton WhatsApp (voir globals.css)
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => { if (mq.matches) setMenuOpen(false); };
    mq.addEventListener('change', onMq);
    firstLinkRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = prevOverflow;
      document.body.removeAttribute('data-mobile-menu');
      mq.removeEventListener('change', onMq);
    };
  }, [menuOpen]);

  const p = Math.min(scrollY / 80, 1);

  // Barre en verre translucide : les couleurs suivent le fond qui passe derrière.
  // Menu ouvert : fond assombri derrière, donc logo et burger restent clairs.
  const onLight   = isOverLight && !menuOpen;
  const linkColor = onLight ? 'rgba(27,27,94,0.85)' : 'rgba(255,255,255,0.88)';
  const logoTop   = onLight ? '#27279a' : '#ffffff';
  const logoBot   = onLight ? '#5a5fe0' : '#ffd426';

  return (
    <div
      className="fixed top-0 left-0 right-0 flex flex-col items-center px-6 pt-3 pointer-events-none"
      // Menu mobile ouvert : la barre, le voile et le panneau passent au-dessus de tout (bandeau de cookies,
      // bouton WhatsApp, etc.) pour que rien de la page ne reste cliquable à travers.
      style={{ zIndex: menuOpen ? 9980 : 50 }}
    >
      <nav
        data-navbar
        className="pointer-events-auto w-full"
        style={{
          maxWidth:             `${1280 - p * 360}px`,
          borderRadius:         `${p * 9999}px`,
          padding:              `${p * 6}px ${p * 18}px`,
          // sur fond clair, le verre prend un voile blanc plus dense pour que le texte derrière ne gêne pas la lecture
          background:           `rgba(255,255,255,${p * (onLight ? 0.68 : 0.12)})`,
          backdropFilter:       `blur(${p * 18}px)`,
          WebkitBackdropFilter: `blur(${p * 18}px)`,
          border:               `1px solid rgba(255,255,255,${p * 0.22})`,
          boxShadow: p > 0.05
            ? `inset 0 1px 0 rgba(255,255,255,${p * 0.25}), 0 8px 32px -8px rgba(0,0,0,${p * 0.15})`
            : 'none',
          transition: 'max-width 0.5s cubic-bezier(0.16,1,0.3,1), border-radius 0.5s cubic-bezier(0.16,1,0.3,1), padding 0.5s cubic-bezier(0.16,1,0.3,1), background 0.35s ease',
        }}
      >
        <div className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">

          {/* Logo */}
          <a href="/" style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 900, fontSize: '16px', lineHeight: '1', display: 'flex', flexDirection: 'column', gap: '0px', textDecoration: 'none' }}>
            <span style={{ color: logoTop, textTransform: 'uppercase', letterSpacing: '0.02em', transition: 'color 0.35s' }}>
              Laet<span style={{ position: 'relative', display: 'inline-block' }}>
                i
                <span style={{
                  position: 'absolute',
                  top: '-0.22em',
                  left: '55%',
                  width: '0.28em',
                  height: '0.28em',
                  borderRadius: '50%',
                  background: logoBot,
                  display: 'block',
                  boxShadow: `0 0 6px 1px ${logoBot}99`,
                  transition: 'background 0.35s, box-shadow 0.35s',
                }} />
              </span>
            </span>
            <span style={{ color: logoBot, textTransform: 'uppercase', letterSpacing: '0.02em', transition: 'color 0.35s' }}>SEO</span>
          </a>

          {/* Liens desktop */}
          <div className="hidden items-center gap-7 lg:flex">

            {/* Consultante SEO freelance en premier */}
            <a
              href="/consultante-seo-freelance"
              className="whitespace-nowrap hover:opacity-100"
              style={{
                fontFamily: 'Inter, "Inter Fallback"',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: '21px',
                color: linkColor,
                transition: 'color 0.35s',
              }}
            >
              Consultante SEO freelance
            </a>

            {/* Dropdown Offre */}
            <div ref={offreRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setOffreOpen((v) => !v)}
                className="flex items-center gap-1 whitespace-nowrap"
                style={{
                  fontFamily: 'Inter, "Inter Fallback"',
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '21px',
                  color: linkColor,
                  transition: 'color 0.35s',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Offre
                <CaretDown
                  size={12}
                  weight="bold"
                  style={{
                    transition: 'transform 0.2s',
                    transform: offreOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    color: linkColor,
                  }}
                />
              </button>

              {offreOpen && (
                  <div
                    className="nav-pop-in"
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 12px)',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      minWidth: '220px',
                      background: 'rgba(255,255,255,0.98)',
                      borderRadius: '16px',
                      boxShadow: '0 8px 32px -4px rgba(39,39,154,0.18), 0 2px 8px rgba(0,0,0,0.08)',
                      border: '1px solid rgba(39,39,154,0.10)',
                      padding: '8px',
                      zIndex: 100,
                    }}
                  >
                    {offreItems.map(({ label, sub, href }) => (
                      <a
                        key={href}
                        href={href}
                        onClick={() => setOffreOpen(false)}
                        style={{ textDecoration: 'none', display: 'block' }}
                      >
                        <div
                          className="rounded-xl px-4 py-3 transition-colors hover:bg-[rgba(39,39,154,0.06)]"
                        >
                          <p style={{ fontFamily: 'Inter, "Inter Fallback"', fontStyle: 'normal', fontWeight: 700, fontSize: '14px', lineHeight: '20px', color: '#3b3fc4', textTransform: 'uppercase' }}>
                            {label}
                          </p>
                          <p style={{ fontFamily: 'Inter, "Inter Fallback"', fontStyle: 'normal', fontWeight: 400, fontSize: '12px', lineHeight: '16px', color: 'lab(19.1245 51.5264 -84.3836 / 0.5)', marginTop: '2px' }}>
                            {sub}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
            </div>

            {navLinks.slice(1).map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="whitespace-nowrap hover:opacity-100"
                style={{
                  fontFamily: 'Inter, "Inter Fallback"',
                  fontStyle: 'normal',
                  fontWeight: 500,
                  fontSize: '14px',
                  lineHeight: '21px',
                  color: linkColor,
                  transition: 'color 0.35s',
                }}
              >
                {label}
              </a>
            ))}
          </div>

          {/* CTA + burger */}
          <div className="flex items-center justify-end gap-3">
            <MagneticButton
              as="a"
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discutons en direct sur WhatsApp"
              className="group hidden lg:flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-[#0b2e1a] active:scale-[0.98]"
              style={{ fontFamily: inter.style.fontFamily, fontWeight: 700, fontSize: '12px', lineHeight: '17px', whiteSpace: 'nowrap' }}
              strength={0.25}
            >
              <WhatsAppIcon size={16} />
              Discutons en direct
            </MagneticButton>

            {/* Burger mobile : zone tactile 44 x 44 px */}
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.22)',
                color: onLight ? '#27279a' : '#ffffff',
              }}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Menu mobile : voile + panneau pleine largeur (visible sous 1024 px, comme le burger) */}
      {menuOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              className="nav-fade-in pointer-events-auto fixed inset-0 -z-10 lg:hidden"
              style={{ background: 'rgba(14,14,64,0.60)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)', touchAction: 'none' }}
            />
            <div
              id="mobile-menu"
              className="nav-sheet-in pointer-events-auto mt-2 w-full overflow-y-auto rounded-3xl p-3 lg:hidden"
              style={{
                maxHeight: 'calc(100dvh - 96px)',
                overscrollBehavior: 'contain',
                background: 'linear-gradient(165deg, #16164f 0%, #1b1b5e 100%)',
                border: '1px solid rgba(255,255,255,0.14)',
                boxShadow: '0 24px 48px -12px rgba(0,0,0,0.45)',
              }}
            >
              <p
                className="px-3 pb-1 pt-2"
                style={{ fontFamily: inter.style.fontFamily, fontSize: '12px', fontWeight: 600, color: 'rgba(255,212,38,0.85)', textTransform: 'uppercase', letterSpacing: '0.12em' }}
              >
                Offre
              </p>
              <ul className="flex flex-col">
                {offreItems.map(({ label, sub, href }, i) => (
                  <li key={href}>
                    <a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[60px] items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-colors active:bg-white/10"
                    >
                      <span className="flex flex-col">
                        <span style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '18px', lineHeight: '24px', color: '#ffffff' }}>{label}</span>
                        <span style={{ fontFamily: inter.style.fontFamily, fontSize: '13px', lineHeight: '18px', color: 'rgba(255,255,255,0.65)' }}>{sub}</span>
                      </span>
                      <CaretRight size={16} weight="bold" color="rgba(255,255,255,0.45)" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mx-3 my-2 h-px" style={{ background: 'rgba(255,255,255,0.10)' }} />

              <ul className="flex flex-col">
                {navLinks.map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[52px] items-center justify-between gap-3 rounded-2xl px-3 transition-colors active:bg-white/10"
                      style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 700, fontSize: '18px', color: '#ffffff' }}
                    >
                      {label}
                      <CaretRight size={16} weight="bold" color="rgba(255,255,255,0.45)" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-3 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-[#0b2e1a] active:scale-[0.98]"
                style={{ fontFamily: inter.style.fontFamily, fontWeight: 700, fontSize: '15px' }}
              >
                <WhatsAppIcon size={20} />
                Discutons en direct sur WhatsApp
              </a>
            </div>
          </>
        )}
    </div>
  );
}
