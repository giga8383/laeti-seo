import type { Metadata } from "next";
import { GridBackground } from "@/components/ui/grid-background";
import HabitatAccents from "@/components/HabitatAccents";
import CookieConsent from "@/components/CookieConsent";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Footer from "@/components/Footer";
import PreFooter from "@/components/PreFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import PencilCursor from "@/components/PencilCursor";
import SnowFall from "@/components/SnowFall";
import { outfit, inter } from "@/lib/fonts";
import { siteJsonLd } from "@/lib/site-jsonld";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://laeti-seo.fr'),
  title: {
    default: "Diagnostic visibilité locale pour professionnels de l'habitat | Laeti SEO",
    template: "%s | Laeti SEO",
  },
  description:
    "Décorateur, cuisiniste, menuisier, artisan : vous n'apparaissez pas assez sur Google ? J'analyse votre fiche Google Business Profile, vos avis et votre présence locale, et vous remets un plan d'action priorisé. Diagnostic SEO local à 790 €.",
  keywords: [
    "diagnostic visibilité locale",
    "SEO local professionnels habitat",
    "référencement local artisan",
    "Google Business Profile optimisation",
    "fiche Google artisan",
    "visibilité Google Maps",
    "SEO local décorateur intérieur",
    "SEO local cuisiniste",
    "SEO local menuisier",
    "audit visibilité locale",
    "diagnostic SEO local",
    "demandes de devis Google",
  ],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
    other: [
      { rel: 'icon', url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
      { rel: 'icon', url: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  authors: [{ name: "Laeti SEO" }],
  creator: "Laeti SEO",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: 'https://laeti-seo.fr',
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: 'https://laeti-seo.fr',
    title: "Diagnostic visibilité locale pour professionnels de l'habitat | Laeti SEO",
    description:
      "Vous n'apparaissez pas assez sur Google ? J'analyse votre fiche Google Business Profile, vos concurrents et votre présence locale. Plan d'action priorisé livré sous 5 jours. 790 €.",
    siteName: "Laeti SEO",
    images: [{ url: 'https://laeti-seo.fr/og-image-2.jpg', width: 2400, height: 1260, alt: 'Laeti SEO, consultante SEO local pour artisans et professionnels de l’habitat' }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://laeti-seo.fr/og-image-2.jpg"],
    title: "Diagnostic visibilité locale | Laeti SEO",
    description:
      "Décorateur, cuisiniste, menuisier, artisan : comprenez pourquoi vous n'apparaissez pas assez sur Google. Diagnostic SEO local à 790 €.",
  },
  verification: {
    google: "DcYbOMnOtt1oMhlPULeAyJ3_Sf5joYz8nOuOoWgAON8",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${outfit.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Entités du site (WebSite, Person, LocalBusiness) : référencées par @id depuis toutes les pages. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        {/* Satoshi est auto-hébergée (voir globals.css) : preload direct des fichiers
            woff2 pour éviter le flash de police par défaut sur le texte au-dessus de la ligne de flottaison. */}
        <link rel="preload" href="/fonts/satoshi-black.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/satoshi-bold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full font-sans antialiased">
        <GridBackground />
        <HabitatAccents />
        <div className="relative">{children}</div>
        <PreFooter />
        <Footer />
        <WhatsAppButton />
        <PencilCursor />
        <SnowFall />
        <CookieConsent />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
