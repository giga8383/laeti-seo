import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

// Lien court pour les e-mails : laeti-seo.fr/telecharger-trouvable
// Renvoie vers la page de remerciement, avec téléchargement automatique du guide.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function TelechargerTrouvable() {
  redirect('/merci-guide-trouvable?dl=1');
}
