// Anciennes URL (site Atoms.dev) → nouvelles URL. GitHub Pages ne fait pas de 301 serveur :
// Astro génère une page avec meta refresh + canonical, que Google traite comme une redirection.
// Les entrées marquées "lot 2" disparaîtront quand l'article réécrit sera publié à son URL d'origine.
export const REDIRECTS = {
  // V2 : guide visa devenu page dédiée
  '/blog/e-visa-algerie-tourisme-2026/': '/fr/visa-algerie/',
  '/fr/blog/e-visa-algerie-tourisme-2026/': '/fr/visa-algerie/',
  '/en/blog/e-visa-algeria-tourism-2026/': '/algeria-visa/',
  '/blog/e-visa-algeria-tourism-2026/': '/algeria-visa/',
  '/ar/blog/e-visa-algeria-tourism-2026/': '/ar/algeria-visa/',
  // Structure
  '/calendrier-prix/': '/vols/',
  '/calendrier-prix/paris-alger/': '/vols/paris-alger/',
  '/calendrier-prix/marseille-oran/': '/vols/marseille-oran/',
  '/calendrier-prix/montreal-alger/': '/vols/montreal-alger/',
  '/calendrier-prix/dubai-alger/': '/vols/dubai-alger/',
  '/calendrier-prix/londres-alger/': '/vols/londres-alger/',
  '/guides/': '/blog/',
  '/en/vols/': '/en/flights/',
  '/en/calendrier-prix/': '/en/flights/',
  '/en/guides/': '/en/blog/',
  '/en/partenaires/': '/en/partners/',
  '/en/hotels/alger/': '/en/hotels/algiers/',
  '/ar/vols/': '/ar/flights/',
  '/ar/calendrier-prix/': '/ar/flights/',
  '/ar/guides/': '/ar/blog/',
  '/ar/partenaires/': '/ar/partners/',
  '/ar/hotels/alger/': '/ar/hotels/algiers/',
  // Anciens articles EN/AR rangés dans /blog/ → nouvelles URL traduites
  '/blog/algerian-dinar-exchange-guide-2026-en/': '/en/blog/algerian-dinar-exchange-guide-2026/',
  '/blog/algerian-sahara-adventure-2026-en/': '/en/blog/algerian-sahara-adventure-2026/',
  '/blog/e-visa-algeria-tourism-2026-en/': '/en/blog/e-visa-algeria-tourism-2026/',
  '/blog/esim-algeria-connection-guide-2026-en/': '/en/blog/esim-algeria-guide-2026/',
  '/blog/roman-ruins-algeria-guide-2026-en/': '/en/blog/roman-ruins-algeria-guide-2026/',
  '/blog/discover-algeria-foreign-tourists-2026/': '/en/blog/discover-algeria-foreign-tourists-2026/',
  '/blog/aathar-romania-jazair-dalil-2026-ar/': '/ar/blog/roman-ruins-algeria-guide-2026/',
  '/blog/change-dinar-algerien-guide-2026-ar/': '/ar/blog/algerian-dinar-exchange-guide-2026/',
  '/blog/e-visa-algerie-tourisme-2026-ar/': '/ar/blog/e-visa-algeria-tourism-2026/',
  '/blog/esim-algerie-guide-connexion-2026-ar/': '/ar/blog/esim-algeria-guide-2026/',
  '/blog/sahara-jazairia-moughamara-2026-ar/': '/ar/blog/algerian-sahara-adventure-2026/',
  // Anciens articles FR fusionnés (contenu en doublon)
  '/blog/algeriabooking-plateforme-trilingue/': '/about/',
  '/blog/vols-abordables-algerie-solution/': '/blog/vol-pas-cher-algerie-2026/',
  '/blog/voyager-algerie-sans-stress/': '/blog/preparer-voyage-algerie-2026/',
};
