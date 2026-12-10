'use client';

import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/track';
import { inter } from '@/lib/fonts';

// Lien à mettre dans l'e-mail : /merci-guide-trouvable?dl=1
// Le téléchargement démarre automatiquement à l'arrivée sur la page.
export default function MerciAutoDownload({ href }: { href: string }) {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('dl') !== '1') return;
    const a = document.createElement('a');
    a.href = href;
    a.download = '';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    trackEvent('guide_download', {
      link_url: href,
      page_location: 'merci-guide-trouvable-auto',
      guide: 'trouvable-seo-geo',
    });
    setStarted(true);
  }, [href]);

  if (!started) return null;
  return (
    <p
      className="mt-4 text-white/70"
      style={{ fontFamily: inter.style.fontFamily, fontSize: '14px' }}
      role="status"
    >
      Votre téléchargement démarre. Rien ne s’est passé ? Utilisez le bouton ci-dessus.
    </p>
  );
}
