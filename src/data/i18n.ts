export const SITE = 'https://www.algeriabooking.com';
export const BRAND = 'AlgeriaBooking';
export type Locale = 'fr' | 'en' | 'ar';
export const LOCALES: Locale[] = ['fr', 'en', 'ar'];
export const HTML_LANG: Record<Locale, string> = { fr: 'fr', en: 'en', ar: 'ar' };
export const OG_LOCALE: Record<Locale, string> = { fr: 'fr_FR', en: 'en_US', ar: 'ar_DZ' };
export const DIR: Record<Locale, 'ltr' | 'rtl'> = { fr: 'ltr', en: 'ltr', ar: 'rtl' };

/** Chemins localisés des pages fixes (clé → chemin par langue). */
export const PATHS: Record<string, Record<Locale, string>> = {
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

export const UI = {
  fr: {
    nav: { flights: 'Vols', hotels: 'Hôtels', car: 'Voiture', transfer: 'Transferts', esim: 'eSIM', insurance: 'Assurance', claim: 'Retard de vol', activities: 'Activités', business: 'Affaires', blog: 'Guides & blog' },
    home: 'Accueil', search: 'Rechercher les vols', from: 'Départ', to: 'Arrivée', depart: 'Aller', ret: 'Retour (facultatif)', pax: 'Passagers',
    compare: 'Comparer les prix', seeOffers: 'Voir les offres', readMore: 'Lire la suite', faq: 'Questions fréquentes', related: 'À lire aussi',
    disclosure: "Certains liens sont des liens partenaires : si vous réservez, nous touchons une commission, sans surcoût pour vous. Cela finance le site, qui reste indépendant.",
    footerAbout: "Comparateur indépendant de vols, voitures, eSIM et services pour voyager en Algérie. Les réservations se font chez nos partenaires.",
    updated: 'Mis à jour le', minutes: 'min de lecture', allGuides: 'Tous les guides', services: 'Préparer son voyage', routes: 'Lignes populaires', cities: 'Villes',
    langName: 'Français', inbound: "Vols vers l'Algérie", outbound: "Vols au départ de l'Algérie", forWho: 'Pour qui ?', skip: 'Aller au contenu',
  },
  en: {
    nav: { flights: 'Flights', hotels: 'Hotels', car: 'Car rental', transfer: 'Transfers', esim: 'eSIM', insurance: 'Insurance', claim: 'Flight delay', activities: 'Tours', business: 'Business', blog: 'Guides & blog' },
    home: 'Home', search: 'Search flights', from: 'From', to: 'To', depart: 'Depart', ret: 'Return (optional)', pax: 'Passengers',
    compare: 'Compare prices', seeOffers: 'See deals', readMore: 'Read more', faq: 'FAQ', related: 'Related reading',
    disclosure: 'Some links are partner links: if you book, we earn a commission at no extra cost to you. This keeps the site independent.',
    footerAbout: 'Independent comparison site for flights, car rental, eSIM and travel services in Algeria. Bookings are made with our partners.',
    updated: 'Updated', minutes: 'min read', allGuides: 'All guides', services: 'Plan your trip', routes: 'Popular routes', cities: 'Cities',
    langName: 'English', inbound: 'Flights to Algeria', outbound: 'Flights from Algeria', forWho: 'Who is it for?', skip: 'Skip to content',
  },
  ar: {
    nav: { flights: 'رحلات الطيران', hotels: 'الفنادق', car: 'تأجير السيارات', transfer: 'النقل من المطار', esim: 'شريحة eSIM', insurance: 'تأمين السفر', claim: 'تأخر الرحلة', activities: 'الأنشطة', business: 'سفر الأعمال', blog: 'أدلة ومقالات' },
    home: 'الرئيسية', search: 'ابحث عن رحلات', from: 'من', to: 'إلى', depart: 'الذهاب', ret: 'العودة (اختياري)', pax: 'المسافرون',
    compare: 'قارن الأسعار', seeOffers: 'عرض العروض', readMore: 'اقرأ المزيد', faq: 'أسئلة شائعة', related: 'مقالات ذات صلة',
    disclosure: 'بعض الروابط روابط شركاء: إذا حجزت عبرها نحصل على عمولة دون أي تكلفة إضافية عليك، وهذا ما يضمن استقلالية الموقع.',
    footerAbout: 'موقع مستقل لمقارنة أسعار الطيران وتأجير السيارات وشرائح eSIM وخدمات السفر إلى الجزائر. تتم الحجوزات لدى شركائنا.',
    updated: 'آخر تحديث', minutes: 'دقائق قراءة', allGuides: 'كل الأدلة', services: 'جهّز رحلتك', routes: 'خطوط شائعة', cities: 'المدن',
    langName: 'العربية', inbound: 'رحلات إلى الجزائر', outbound: 'رحلات من الجزائر', forWho: 'لمن هذا الموقع؟', skip: 'انتقل إلى المحتوى',
  },
} as const;
