export const SITE = 'https://www.algeriabooking.com';
export const BRAND = 'AlgeriaBooking';
export type Locale = 'fr' | 'en' | 'ar';
export const LOCALES: Locale[] = ['en', 'fr', 'ar'];
export const DEFAULT_LOCALE: Locale = 'en';
export const HTML_LANG: Record<Locale, string> = { fr: 'fr', en: 'en', ar: 'ar' };
export const OG_LOCALE: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US', ar: 'ar_DZ' };
export const DIR: Record<Locale, 'ltr' | 'rtl'> = { fr: 'ltr', en: 'ltr', ar: 'rtl' };

/** Chemins localisés (V2 : anglais à la racine, français sur /fr/, arabe sur /ar/). */
export const PATHS: Record<string, Record<Locale, string>> = {
  home: { en: '/', fr: '/fr/', ar: '/ar/' },
  flights: { en: '/flights/', fr: '/fr/vols/', ar: '/ar/flights/' },
  flightsTo: { en: '/flights-to/', fr: '/fr/vols-vers/', ar: '/ar/flights-to/' },
  deals: { en: '/deals/', fr: '/fr/promos-vols/', ar: '/ar/deals/' },
  visa: { en: '/algeria-visa/', fr: '/fr/visa-algerie/', ar: '/ar/algeria-visa/' },
  hotels: { en: '/hotels/', fr: '/fr/hotels/', ar: '/ar/hotels/' },
  car: { en: '/car-rental/', fr: '/fr/location-voiture/', ar: '/ar/car-rental/' },
  transfer: { en: '/airport-transfers/', fr: '/fr/transferts-aeroport/', ar: '/ar/airport-transfers/' },
  esim: { en: '/esim-algeria/', fr: '/fr/esim-algerie/', ar: '/ar/esim-algeria/' },
  insurance: { en: '/travel-insurance/', fr: '/fr/assurance-voyage/', ar: '/ar/travel-insurance/' },
  claim: { en: '/flight-compensation/', fr: '/fr/indemnisation-vol/', ar: '/ar/flight-compensation/' },
  business: { en: '/business-travel/', fr: '/fr/voyage-affaires/', ar: '/ar/business-travel/' },
  activities: { en: '/tours-activities/', fr: '/fr/activites/', ar: '/ar/tours-activities/' },
  blog: { en: '/blog/', fr: '/fr/blog/', ar: '/ar/blog/' },
  about: { en: '/about/', fr: '/fr/a-propos/', ar: '/ar/about/' },
  contact: { en: '/contact/', fr: '/fr/contact/', ar: '/ar/contact/' },
  partners: { en: '/partners/', fr: '/fr/partenaires/', ar: '/ar/partners/' },
  legal: { en: '/legal/', fr: '/fr/mentions-legales/', ar: '/ar/legal/' },
  privacy: { en: '/privacy/', fr: '/fr/confidentialite/', ar: '/ar/privacy/' },
};

export const UI = {
  fr: {
    nav: { flights: 'Vols', hotels: 'Hôtels', car: 'Voiture', transfer: 'Transferts', esim: 'eSIM', insurance: 'Assurance', claim: 'Retard de vol', activities: 'Activités', business: 'Affaires', visa: 'Visa', deals: 'Promos', blog: 'News & guides' },
    home: 'Accueil', search: 'Rechercher les vols', from: 'Départ', to: 'Arrivée', depart: 'Aller', ret: 'Retour (facultatif)', pax: 'Passagers',
    compare: 'Comparer les prix', seeOffers: 'Voir les offres', readMore: 'Lire la suite', faq: 'Questions fréquentes', related: 'À lire aussi',
    disclosure: "Certains liens sont des liens partenaires : si vous réservez, nous touchons une commission, sans surcoût pour vous. Cela finance le site, qui reste indépendant.",
    footerAbout: "Comparateur indépendant de vols, voitures, eSIM et services pour voyager en Algérie. Les réservations se font chez nos partenaires.",
    updated: 'Mis à jour le', minutes: 'min de lecture', allGuides: 'Tous les guides', services: 'Préparer son voyage', routes: 'Lignes populaires', cities: 'Villes',
    langName: 'Français', cheapest: "Vols les moins chers vers l'Algérie", fromP: 'dès', updatedPrices: 'Prix mis à jour le', markets: 'Par marché de départ', allRoutes: 'Toutes les lignes', destinations: "Destinations en Algérie", tools: 'Outils de voyage', inbound: "Vols vers l'Algérie", outbound: "Vols au départ de l'Algérie", forWho: 'Pour qui ?', skip: 'Aller au contenu',
  },
  en: {
    nav: { flights: 'Flights', hotels: 'Hotels', car: 'Car rental', transfer: 'Transfers', esim: 'eSIM', insurance: 'Insurance', claim: 'Flight delay', activities: 'Tours', business: 'Business travel', visa: 'Visa', deals: 'Deals', blog: 'News & guides' },
    home: 'Home', search: 'Search flights', from: 'From', to: 'To', depart: 'Depart', ret: 'Return (optional)', pax: 'Passengers',
    compare: 'Compare prices', seeOffers: 'See deals', readMore: 'Read more', faq: 'FAQ', related: 'Related reading',
    disclosure: 'Some links are partner links: if you book, we earn a commission at no extra cost to you. This keeps the site independent.',
    footerAbout: 'The Algeria travel platform: compare flights, plan your visa, transfers, car rental and eSIM, and read our guides. Independent — bookings are made with trusted partners.',
    updated: 'Updated', minutes: 'min read', allGuides: 'All guides', services: 'Plan your trip', routes: 'Popular routes', cities: 'Cities',
    langName: 'English', cheapest: 'Cheapest flights to Algeria right now', fromP: 'from', updatedPrices: 'Prices updated', markets: 'By departure market', allRoutes: 'All routes', destinations: 'Destinations in Algeria', tools: 'Travel tools', inbound: 'Flights to Algeria', outbound: 'Flights from Algeria', forWho: 'Who is it for?', skip: 'Skip to content',
  },
  ar: {
    nav: { flights: 'رحلات الطيران', hotels: 'الفنادق', car: 'تأجير السيارات', transfer: 'النقل من المطار', esim: 'شريحة eSIM', insurance: 'تأمين السفر', claim: 'تأخر الرحلة', activities: 'الأنشطة', business: 'سفر الأعمال', visa: 'التأشيرة', deals: 'العروض', blog: 'أخبار وأدلة' },
    home: 'الرئيسية', search: 'ابحث عن رحلات', from: 'من', to: 'إلى', depart: 'الذهاب', ret: 'العودة (اختياري)', pax: 'المسافرون',
    compare: 'قارن الأسعار', seeOffers: 'عرض العروض', readMore: 'اقرأ المزيد', faq: 'أسئلة شائعة', related: 'مقالات ذات صلة',
    disclosure: 'بعض الروابط روابط شركاء: إذا حجزت عبرها نحصل على عمولة دون أي تكلفة إضافية عليك، وهذا ما يضمن استقلالية الموقع.',
    footerAbout: 'موقع مستقل لمقارنة أسعار الطيران وتأجير السيارات وشرائح eSIM وخدمات السفر إلى الجزائر. تتم الحجوزات لدى شركائنا.',
    updated: 'آخر تحديث', minutes: 'دقائق قراءة', allGuides: 'كل الأدلة', services: 'جهّز رحلتك', routes: 'خطوط شائعة', cities: 'المدن',
    langName: 'العربية', cheapest: 'أرخص الرحلات إلى الجزائر الآن', fromP: 'ابتداءً من', updatedPrices: 'تحديث الأسعار', markets: 'حسب سوق الانطلاق', allRoutes: 'كل الخطوط', destinations: 'وجهات في الجزائر', tools: 'أدوات السفر', inbound: 'رحلات إلى الجزائر', outbound: 'رحلات من الجزائر', forWho: 'لمن هذا الموقع؟', skip: 'انتقل إلى المحتوى',
  },
} as const;
