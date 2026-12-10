// Envoi d'un événement vers Google Analytics (gtag), uniquement si l'utilisateur
// a accepté les cookies (gtag n'existe pas sinon). Ne fait rien côté serveur.
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
}
