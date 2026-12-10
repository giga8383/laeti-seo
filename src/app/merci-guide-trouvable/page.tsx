import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import MerciTrackedLink from '@/components/MerciTrackedLink';
import MerciAutoDownload from '@/components/MerciAutoDownload';
import { inter } from '@/lib/fonts';
import { CalendarCheck, CheckCircle, DownloadSimple } from '@phosphor-icons/react/dist/ssr';

const PDF_PATH = '/ressources/trouvable-seo-geo.pdf';
const CALENDLY = 'https://calendly.com/laetitia_laghezza_seo_local/20min';

export const metadata: Metadata = {
  title: 'Merci ! Votre guide TROUVABLE est prêt',
  description: 'Téléchargez votre guide TROUVABLE SEO local & GEO.',
  alternates: { canonical: 'https://laeti-seo.fr/merci-guide-trouvable' },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

const BENEFITS = [
  'Un auto-diagnostic de 5 minutes pour voir où vous perdez vos futurs clients',
  '7 points à vérifier : fiche Google, avis, identité locale, pages locales, GEO, contenu citable et conversion',
  'Savoir si ChatGPT et les assistants IA parlent de vous, avec un test à faire dès aujourd’hui',
  'Une feuille de route sur 7 jours et un tableau de suivi pour mesurer vos demandes, pas seulement vos positions',
];

const yellowBtn =
  'inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#ffd426] px-7 py-4 font-bold text-[#1b1b5e] transition-all hover:brightness-105 active:scale-[0.98] sm:w-auto';

export default function MerciGuideTrouvable() {
  return (
    <>
      <Navbar />
      <main
        style={{
          background: 'linear-gradient(165deg, #23237f 0%, #1b1b5e 55%, #14144a 100%)',
          minHeight: '100vh',
        }}
      >
        {/* Remerciement + téléchargement */}
        <section style={{ paddingTop: '120px' }}>
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 pb-14 pt-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:pt-16">
            <div>
              <p
                className="mb-3 uppercase tracking-widest"
                style={{
                  fontFamily: inter.style.fontFamily,
                  fontWeight: 600,
                  fontSize: '12px',
                  color: '#ffd426',
                  textShadow: '0 0 12px rgba(255,212,38,0.6)',
                }}
              >
                Merci pour votre confiance
              </p>
              <h1
                className="mb-5 text-white"
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(32px, 5vw, 52px)',
                  lineHeight: '1.1',
                }}
              >
                Votre guide{' '}
                <span style={{ color: '#ffd426', textShadow: '0 0 18px rgba(255,212,38,0.45)' }}>
                  TROUVABLE
                </span>{' '}
                est prêt
              </h1>
              <p
                className="mb-8 max-w-[52ch] text-white/60"
                style={{ fontFamily: inter.style.fontFamily, fontSize: '16px', lineHeight: '27px' }}
              >
                Merci de m’avoir fait confiance. Le guide TROUVABLE SEO local &amp; GEO (12 pages) est à vous : commencez par
                l’auto-diagnostic de 5 minutes, puis suivez la feuille de route sur 7 jours.
              </p>

              <MerciTrackedLink
                href={PDF_PATH}
                event="guide_download"
                location="merci-guide-trouvable-hero"
                download
                className={yellowBtn}
                style={{ fontFamily: inter.style.fontFamily, fontSize: '15px', textDecoration: 'none' }}
              >
                <DownloadSimple size={18} weight="bold" />
                Télécharger le guide (PDF)
              </MerciTrackedLink>
              <MerciAutoDownload href={PDF_PATH} />
              <p
                className="mt-4 text-white/40"
                style={{ fontFamily: inter.style.fontFamily, fontSize: '13px' }}
              >
                Format PDF · 12 pages · lisible sur ordinateur, tablette et téléphone
              </p>
            </div>

            {/* Couverture */}
            <div className="mx-auto w-full max-w-[300px] md:max-w-none">
              <div
                className="overflow-hidden rounded-2xl"
                style={{
                  border: '1px solid rgba(255,212,38,0.35)',
                  boxShadow:
                    '0 0 40px -4px rgba(99,102,241,0.55), 0 30px 60px -20px rgba(0,0,0,0.55)',
                  transform: 'rotate(1.5deg)',
                }}
              >
                <Image
                  src="/ressources/trouvable-couverture.webp"
                  alt="Couverture du guide TROUVABLE, édition décembre 2026 : le guide SEO local + GEO"
                  width={720}
                  height={1019}
                  priority
                  sizes="(min-width: 768px) 340px, 300px"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bénéfices */}
        <section>
          <div className="mx-auto max-w-5xl px-6 py-10">
            <h2
              className="mb-8 text-white"
              style={{
                fontFamily: 'Satoshi, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(22px, 3vw, 32px)',
                lineHeight: '1.2',
              }}
            >
              Ce que ce guide va vous apporter
            </h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {BENEFITS.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 rounded-2xl p-5"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.10)',
                  }}
                >
                  <CheckCircle size={22} weight="fill" color="#ffd426" className="mt-0.5 shrink-0" />
                  <span
                    className="text-white/75"
                    style={{ fontFamily: inter.style.fontFamily, fontSize: '15px', lineHeight: '24px' }}
                  >
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Appel découverte */}
        <section>
          <div className="mx-auto max-w-5xl px-6 pb-20 pt-10">
            <div
              className="rounded-[2rem] px-6 py-12 text-center md:px-16 md:py-16"
              style={{
                background: 'linear-gradient(155deg, #cfd1ff 0%, #e9eaff 55%, #ffffff 100%)',
                border: '1px solid rgba(99,102,241,0.6)',
                boxShadow:
                  '0 0 40px -4px rgba(99,102,241,0.45), 0 24px 60px -16px rgba(99,102,241,0.30)',
              }}
            >
              <p
                className="mb-4 uppercase"
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: 700,
                  fontSize: '16px',
                  color: '#3b3fc4',
                  letterSpacing: '0.08em',
                }}
              >
                Pour aller plus loin
              </p>
              <h2
                className="mx-auto max-w-2xl text-[#27279a]"
                style={{
                  fontFamily: 'Satoshi, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(26px, 4vw, 38px)',
                  lineHeight: '1.15',
                }}
              >
                Un appel découverte gratuit de 20 minutes
              </h2>
              <p
                className="mx-auto mt-5 max-w-[52ch] text-[#3b3fc4]/70"
                style={{ fontFamily: inter.style.fontFamily, fontSize: '16px', lineHeight: '26px' }}
              >
                On regarde ensemble votre situation sur Google et je vous dis par quoi commencer. Sans
                engagement, sans jargon.
              </p>
              <div className="mt-8 flex justify-center">
                <MerciTrackedLink
                  href={CALENDLY}
                  event="calendly_click"
                  location="merci-guide-trouvable-cta"
                  external
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#27279a] px-8 py-4 text-sm font-semibold text-white transition-[filter] duration-300 hover:brightness-110 active:scale-[0.98] sm:w-auto"
                  style={{ fontFamily: inter.style.fontFamily, textDecoration: 'none' }}
                >
                  <CalendarCheck size={18} weight="bold" />
                  Réserver mon appel gratuit
                </MerciTrackedLink>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
