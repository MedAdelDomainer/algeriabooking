// Chemins de la V1 (6 déc. 2026) — servent uniquement à générer les redirections vers la V2.
import type { Locale } from './i18n';
export const OLD_PATHS: Record<string, Record<Locale, string>> = {
  home: { fr: '/', en: '/en/', ar: '/ar/' },
  flights: { fr: '/vols/', en: '/en/flights/', ar: '/ar/flights/' },
  hotels: { fr: '/hotels/', en: '/en/hotels/', ar: '/ar/hotels/' },
  car: { fr: '/location-voiture/', en: '/en/car-rental/', ar: '/ar/car-rental/' },
  transfer: { fr: '/transferts-aeroport/', en: '/en/airport-transfers/', ar: '/ar/airport-transfers/' },
  esim: { fr: '/esim-algerie/', en: '/en/esim-algeria/', ar: '/ar/esim-algeria/' },
  insurance: { fr: '/assurance-voyage/', en: '/en/travel-insurance/', ar: '/ar/travel-insurance/' },
  claim: { fr: '/indemnisation-vol/', en: '/en/flight-compensation/', ar: '/ar/flight-compensation/' },
  business: { fr: '/voyage-affaires/', en: '/en/business-travel/', ar: '/ar/business-travel/' },
  activities: { fr: '/activites/', en: '/en/tours-activities/', ar: '/ar/tours-activities/' },
  blog: { fr: '/blog/', en: '/en/blog/', ar: '/ar/blog/' },
  about: { fr: '/about/', en: '/en/about/', ar: '/ar/about/' },
  contact: { fr: '/contact/', en: '/en/contact/', ar: '/ar/contact/' },
  partners: { fr: '/partenaires/', en: '/en/partners/', ar: '/ar/partners/' },
  legal: { fr: '/mentions-legales/', en: '/en/legal/', ar: '/ar/legal/' },
  privacy: { fr: '/confidentialite/', en: '/en/privacy/', ar: '/ar/privacy/' },
};
