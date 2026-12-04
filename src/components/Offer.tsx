import { MagnifyingGlass, Package, Rocket, ChartLineUp } from '@phosphor-icons/react/dist/ssr';
import ScrollReveal from './ScrollReveal';
import OfferLamp from './OfferLamp';
import OfferLampDrum from './OfferLampDrum';
import { inter } from '@/lib/fonts';

const diag = {
  analyzed: [
    'Votre fiche Google Business Profile',
    'Votre visibilité sur Google Maps',
    'Vos avis clients et signaux de confiance',
    'Votre site web sur les points qui freinent votre visibilité locale',
    'Vos concurrents directs dans votre secteur géographique',
    'Les opportunités concrètes à activer en priorité',
  ],
  received: [
    'Un diagnostic clair de votre situation actuelle',
    "Les blocages qui vous empêchent d'être mieux visible",
    'Une lecture simple de ce que vos concurrents font mieux',
    "Un plan d'action priorisé sur 30 jours",
    'Des recommandations classées par impact et urgence',
  ],
};

const sprint = {
  included: [
    'Diagnostic visibilité complet (point de départ inclus)',
    'Optimisation complète de votre fiche Google Business Profile',
    'Stratégie avis clients sur-mesure',
    '2 Google Posts par mois rédigés et publiés',
    'Cohérence locale : zone, services, messages, catégories',
    'Suivi de vos concurrents dans votre zone',
  ],
  received: [
    'Rapport mensuel clair sur vos avancées',
    'Appel de suivi mensuel pour ajuster le cap (30 min, une fois par mois)',
    'Corrections actionnées, pas seulement listées',
    'Présence locale structurée et active sur 3 mois',
    'Visibilité que Google comprend enfin qui vous êtes',
  ],
};

function OfferCard({
  icon: Icon,
  iconBg,
  iconColor,
  title,
  items,
}: {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  title: string;
  items: string[];
}) {
  return (
    <div
      className="h-full rounded-2xl p-6"
      style={{
        background: 'rgba(255,255,255,0.70)',
        border: '1px solid rgba(59,63,196,0.12)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9)',
      }}
    >
      <div className="mb-4 flex items-center gap-3">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
          style={{ background: iconBg }}
        >
          <Icon size={17} weight="bold" style={{ color: iconColor }} />
        </span>
        <h4
          className="font-semibold"
          style={{ fontFamily: inter.style.fontFamily, color: '#27279a' }}
        >
          {title}
        </h4>
      </div>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-3 leading-relaxed"
            style={{
              fontFamily: inter.style.fontFamily,
              fontSize: '14px',
              lineHeight: '22px',
              color: '#3b3fc4',
              opacity: 0.85,
            }}
          >
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: iconColor, opacity: 0.7 }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ══════════════════════════════════════════
   Déco habitat — silhouettes de meubles, plante, lampe, motifs architecturaux
   pointer-events-none, positionnés en absolute autour des cartes
   ══════════════════════════════════════════ */
function OfferHabitatAccents() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">

      {/* ── Fauteuil scandinave — coin bas gauche ── */}
      <svg
        className="absolute hidden md:block"
        style={{ bottom: '5%', left: '1.5%', opacity: 0.30 }}
        width="150" height="135" viewBox="0 0 120 110" fill="none"
      >
        {/* Dossier */}
        <path d="M25 60 Q25 25 50 22 Q75 20 95 28 Q97 45 92 65" stroke="#3b3fc4" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        {/* Assise */}
        <path d="M22 62 Q22 70 30 72 L88 72 Q96 70 96 62" stroke="#3b3fc4" strokeWidth="1.4" fill="none" />
        <line x1="22" y1="62" x2="96" y2="62" stroke="#3b3fc4" strokeWidth="1.2" />
        {/* Coussin */}
        <path d="M30 60 Q30 50 40 50 L78 50 Q88 50 88 60" stroke="#3b3fc4" strokeWidth="0.9" fill="none" opacity="0.6" />
        {/* Pieds en bois */}
        <line x1="30" y1="72" x2="22" y2="98" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="88" y1="72" x2="96" y2="98" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="45" y1="72" x2="42" y2="95" stroke="#92400e" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <line x1="75" y1="72" x2="78" y2="95" stroke="#92400e" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      </svg>

      {/* ── Plante monstera grand format — bord droit, bas ── */}
      <svg
        className="absolute hidden md:block"
        style={{ bottom: '5%', right: '1.5%', opacity: 0.32 }}
        width="110" height="160" viewBox="0 0 70 110" fill="none"
      >
        {/* Feuilles élargies */}
        <path d="M35 70 Q12 58 5 32 Q22 36 30 56" stroke="#65a30d" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        <path d="M35 70 Q58 58 65 32 Q48 36 40 56" stroke="#65a30d" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        <path d="M35 70 Q35 38 30 12 Q42 18 38 48" stroke="#65a30d" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        <path d="M35 70 Q20 48 10 20" stroke="#65a30d" strokeWidth="1.1" fill="none" opacity="0.75" />
        <path d="M35 70 Q50 48 60 20" stroke="#65a30d" strokeWidth="1.1" fill="none" opacity="0.75" />
        {/* Pot terre cuite */}
        <path d="M22 70 L48 70 L44 100 L26 100 Z" stroke="#b45309" strokeWidth="1.7" fill="none" strokeLinejoin="round" />
        <line x1="23" y1="78" x2="47" y2="78" stroke="#b45309" strokeWidth="1" opacity="0.75" />
      </svg>

      {/* ── Luminaire suspendu : s'allume en grésillant quand on arrive dessus ── */}
      <OfferLamp>
        <OfferLampDrum />
      </OfferLamp>

      {/* ── Vase amphore sur table d'appoint — haut droit, entre lampe et bord ── */}
      <svg
        className="absolute hidden lg:block"
        style={{ top: '32%', left: '4%', opacity: 0.26 }}
        width="100" height="140" viewBox="0 0 90 120" fill="none"
      >
        {/* Vase */}
        <path d="M30 38 L60 38 Q60 50 64 60 Q66 70 62 80 L28 80 Q24 70 26 60 Q30 50 30 38 Z"
          stroke="#5a5fe0" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        <line x1="30" y1="38" x2="60" y2="38" stroke="#5a5fe0" strokeWidth="1.2" />
        {/* Branches eucalyptus */}
        <path d="M45 38 Q45 22 52 12" stroke="#65a30d" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        <path d="M45 38 Q42 26 34 16" stroke="#65a30d" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        <path d="M45 38 Q48 28 58 22" stroke="#65a30d" strokeWidth="0.9" fill="none" strokeLinecap="round" opacity="0.85" />
        <ellipse cx="52" cy="12" rx="2.5" ry="4" stroke="#65a30d" strokeWidth="0.9" fill="none" transform="rotate(20 52 12)" />
        <ellipse cx="34" cy="16" rx="2.5" ry="4" stroke="#65a30d" strokeWidth="0.9" fill="none" transform="rotate(-20 34 16)" />
        <ellipse cx="58" cy="22" rx="2" ry="3" stroke="#65a30d" strokeWidth="0.8" fill="none" transform="rotate(40 58 22)" opacity="0.8" />
        {/* Table d'appoint */}
        <line x1="14" y1="82" x2="76" y2="82" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
        <line x1="22" y1="82" x2="20" y2="112" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="68" y1="82" x2="70" y2="112" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="20" y1="112" x2="70" y2="112" stroke="#92400e" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
      </svg>

      {/* ── Parquet arête de poisson — bas centre ── */}
      <svg
        className="absolute hidden md:block"
        style={{ bottom: '0%', left: '50%', opacity: 0.22, transform: 'translateX(-50%)' }}
        width="280" height="50" viewBox="0 0 280 50" fill="none"
      >
        {Array.from({ length: 7 }).map((_, col) => (
          <g key={col} transform={`translate(${col * 40}, 0)`}>
            <rect x="2" y="8" width="14" height="22" stroke="#92400e" strokeWidth="1" fill="none" transform="rotate(-45 9 19)" />
            <rect x="20" y="8" width="14" height="22" stroke="#92400e" strokeWidth="1" fill="none" transform="rotate(45 27 19)" />
          </g>
        ))}
      </svg>

    </div>
  );
}

export default function Offer() {
  return (
    <section id="offre" className="relative isolate overflow-hidden bg-white" style={{ scrollMarginTop: '80px' }}>
      <OfferHabitatAccents />
      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">

        {/* ── header ── */}
        <ScrollReveal>
          <p
            className="mb-4 uppercase tracking-widest"
            style={{
              fontFamily: inter.style.fontFamily,
              fontWeight: 600,
              fontSize: '15px',
              lineHeight: '22px',
              color: '#3b3fc4',
              textShadow: '0 0 12px rgba(59,63,196,0.5), 0 0 28px rgba(59,63,196,0.25)',
            }}
          >
            Mes offres
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2
            className="mb-4 text-4xl font-bold tracking-tight md:text-5xl"
            style={{ fontFamily: 'Satoshi, sans-serif', color: '#1e3a6e' }}
          >
            Deux offres d&apos;accompagnement SEO local
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.14}>
          <p
            className="mb-14 max-w-[55ch]"
            style={{
              fontFamily: 'Inter, "Inter Fallback"',
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '26px',
              color: '#3b3fc4',
              opacity: 0.75,
            }}
          >
            Un diagnostic ponctuel pour comprendre ce qui bloque, ou un
            sprint de trois mois pour corriger, activer et suivre.
          </p>
        </ScrollReveal>

        {/* ── deux offres côte à côte ── */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {/* ── Offre 1 : Diagnostic — dégradé bleu ciel ── */}
          <ScrollReveal delay={0.18}>
            <div
              className="flex h-full flex-col rounded-[2rem] p-8 md:p-10"
              style={{
                background: 'linear-gradient(155deg, #cfd1ff 0%, #e9eaff 55%, #ffffff 100%)',
                border: '1px solid rgba(99,102,241,0.6)',
                boxShadow:
                  'inset 0 1px 0 rgba(255,255,255,0.80), 0 0 40px -4px rgba(99,102,241,0.40), 0 24px 60px -16px rgba(99,102,241,0.25)',
              }}
            >
              <div className="mb-7">
                <span
                  className="mb-3 inline-block rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-widest"
                  style={{
                    fontFamily: inter.style.fontFamily,
                    background: 'rgba(59,63,196,0.10)',
                    color: '#3b3fc4',
                    border: '1px solid rgba(59,63,196,0.18)',
                  }}
                >
                  Essentiel
                </span>
                <h3
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 700, color: '#1e3a6e' }}
                >
                  Diagnostic visibilité
                </h3>
                <p
                  className="mt-1 text-sm"
                  style={{ fontFamily: inter.style.fontFamily, color: '#3b3fc4', opacity: 0.9 }}
                >
                  790 € · livraison sous 5 jours ouvrés
                </p>
                <p
                  className="mt-4"
                  style={{
                    fontFamily: 'Inter, "Inter Fallback"',
                    fontWeight: 400,
                    fontSize: '15px',
                    lineHeight: '24px',
                    color: '#3b3fc4',
                    opacity: 0.80,
                  }}
                >
                  Vous ne savez pas pourquoi vous n&apos;apparaissez pas sur Google ?<br />
                  Le diagnostic répond à cette question en une semaine.<br />
                  J&apos;analyse votre présence, je la compare à vos concurrents, et je vous remets un rapport clair avec les points à corriger, dans l&apos;ordre.
                </p>
              </div>
              <div className="mt-auto grid grid-cols-1 gap-4 sm:grid-cols-2">
                <OfferCard icon={MagnifyingGlass} iconBg="rgba(59,63,196,0.10)" iconColor="#3b3fc4" title="Ce que j'analyse" items={diag.analyzed} />
                <OfferCard icon={Package} iconBg="rgba(59,63,196,0.12)" iconColor="#5a5fe0" title="Ce que vous recevez" items={diag.received} />
              </div>
            </div>
          </ScrollReveal>

          {/* ── Offre 2 : Sprint — dégradé ambre/jaune ── */}
          <ScrollReveal delay={0.26}>
            <div
              className="relative flex h-full flex-col rounded-[2rem] p-8 md:p-10"
              style={{
                background: 'linear-gradient(155deg, #fde68a 0%, #fef3c7 55%, #ffffff 100%)',
                border: '1px solid rgba(255,212,38,0.55)',
                boxShadow:
                  'inset 0 1px 0 rgba(255,255,255,0.80), 0 0 40px -4px rgba(255,212,38,0.35), 0 24px 60px -16px rgba(255,212,38,0.20)',
              }}
            >
              <div className="mb-7">
                <span
                  className="mb-3 inline-block rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-widest"
                  style={{
                    fontFamily: inter.style.fontFamily,
                    background: '#27279a',
                    color: '#ffd426',
                  }}
                >
                  3 mois minimum
                </span>
                <h3
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 700, color: '#1e3a6e' }}
                >
                  Sprint local 3 mois
                </h3>
                <p
                  className="mt-1 text-sm"
                  style={{ fontFamily: inter.style.fontFamily, color: '#92400e', opacity: 0.65 }}
                >
                  500 €/mois · diagnostic inclus
                </p>
                <p
                  className="mt-4"
                  style={{
                    fontFamily: 'Inter, "Inter Fallback"',
                    fontWeight: 400,
                    fontSize: '15px',
                    lineHeight: '24px',
                    color: '#78350f',
                    opacity: 0.80,
                  }}
                >
                  Le diagnostic est inclus. C&apos;est le point de départ. Ensuite on
                  corrige, on active et on suit : optimisation complète de votre fiche,
                  stratégie avis clients, deux Google Posts par mois, rapport mensuel
                  et un appel de suivi. Trois mois pour que Google sache enfin qui vous
                  êtes et ce que vous faites.
                </p>
              </div>
              <div className="mt-auto grid grid-cols-1 gap-4 sm:grid-cols-2">
                <OfferCard icon={Rocket} iconBg="rgba(180,83,9,0.10)" iconColor="#b45309" title="Ce qui est inclus" items={sprint.included} />
                <OfferCard icon={ChartLineUp} iconBg="rgba(234,88,12,0.10)" iconColor="#ea580c" title="Ce que vous recevez" items={sprint.received} />
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* ── Bouton feuille de route ── */}
        <ScrollReveal delay={0.32}>
          <div className="mt-10 flex justify-center">
            <a
              href="/feuille-de-route"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-300 hover:bg-[#3b3fc4]/10"
              style={{
                fontFamily: inter.style.fontFamily,
                color: '#3b3fc4',
                borderColor: 'rgba(59,63,196,0.35)',
              }}
            >
              Voir le déroulé étape par étape
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
