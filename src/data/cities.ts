import type { Locale } from './i18n';

export interface City {
  key: string;
  slug: Record<Locale, string>;
  name: Record<Locale, string>;
  iata: string;
  intro: Record<Locale, string>;
  areas: Record<Locale, { name: string; text: string }[]>;
  tip: Record<Locale, string>;
}

export const CITIES: City[] = [
  {
    key: 'alger', slug: { fr: 'alger', en: 'algiers', ar: 'algiers' }, iata: 'ALG',
    name: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' },
    intro: {
      fr: "Capitale et premier pôle d'affaires du pays, Alger concentre la plus grande offre hôtelière d'Algérie : grands hôtels internationaux, hôtels d'affaires près des institutions et petites adresses dans le centre historique.",
      en: 'The capital and business hub, Algiers has the widest hotel choice in the country: international chains, business hotels and small places in the historic centre.',
      ar: 'العاصمة والقطب الاقتصادي الأول، تضم الجزائر العاصمة أكبر عرض فندقي في البلاد: فنادق عالمية وفنادق أعمال وعناوين صغيرة في الوسط التاريخي.',
    },
    areas: {
      fr: [
        { name: 'Alger-Centre / Didouche-Mourad', text: "Idéal pour une première visite : la Grande Poste, la Casbah et les rues commerçantes à pied." },
        { name: 'Hydra / El Biar', text: "Quartiers résidentiels et d'affaires, ambassades, restaurants ; calmes et plus chics." },
        { name: 'Bab Ezzouar / Pins Maritimes', text: "Près de l'aéroport et du centre des congrès : pratique pour un voyage d'affaires court." },
      ],
      en: [
        { name: 'Downtown / Didouche Mourad', text: 'Best for a first visit: Grande Poste, the Casbah and shopping streets on foot.' },
        { name: 'Hydra / El Biar', text: 'Upscale residential and business districts with embassies and restaurants.' },
        { name: 'Bab Ezzouar / Pins Maritimes', text: 'Close to the airport and convention centre — handy for short business trips.' },
      ],
      ar: [
        { name: 'وسط المدينة / ديدوش مراد', text: 'مثالي للزيارة الأولى: البريد المركزي والقصبة والشوارع التجارية سيراً على الأقدام.' },
        { name: 'حيدرة / الأبيار', text: 'أحياء سكنية وأعمال راقية وهادئة، قريبة من السفارات والمطاعم.' },
        { name: 'باب الزوار / الصنوبر البحري', text: 'قريبة من المطار ومركز المؤتمرات، عملية لرحلات العمل القصيرة.' },
      ],
    },
    tip: {
      fr: "L'aéroport Houari-Boumediene est relié au centre par le train (gare d'Agha) et par la route ; aux heures de pointe, comptez large.",
      en: 'Houari Boumediene airport is linked to downtown by train (Agha station) and road; allow extra time at rush hour.',
      ar: 'مطار هواري بومدين مرتبط بوسط المدينة بالقطار (محطة آغا) والطريق، فخصص وقتاً إضافياً في ساعات الذروة.',
    },
  },
  {
    key: 'oran', slug: { fr: 'oran', en: 'oran', ar: 'oran' }, iata: 'ORN',
    name: { fr: 'Oran', en: 'Oran', ar: 'وهران' },
    intro: {
      fr: "Oran, « El Bahia », est la grande ville de l'Ouest : front de mer, vie nocturne, raï et plages de la corniche. L'offre hôtelière s'est fortement modernisée ces dernières années.",
      en: 'Oran, “El Bahia”, is the great city of the west: seafront, nightlife, raï music and beaches along the corniche.',
      ar: 'وهران «الباهية» عاصمة الغرب: واجهة بحرية وحياة ليلية وموسيقى الراي وشواطئ الكورنيش.',
    },
    areas: {
      fr: [
        { name: 'Front de mer / centre-ville', text: "Pour se balader à pied, près de la place du 1er-Novembre et du boulevard de l'ALN." },
        { name: 'Corniche (Aïn El Turck)', text: 'Hôtels et résidences en bord de mer, parfaits en été.' },
        { name: 'Es Senia', text: "À proximité de l'aéroport, pour les arrivées tardives et départs matinaux." },
      ],
      en: [
        { name: 'Seafront / downtown', text: 'Walkable, near Place du 1er Novembre.' },
        { name: 'Corniche (Aïn El Turck)', text: 'Beachfront hotels and residences, perfect in summer.' },
        { name: 'Es Senia', text: 'Near the airport for late arrivals and early departures.' },
      ],
      ar: [
        { name: 'الواجهة البحرية / وسط المدينة', text: 'مناسب للتجول سيراً قرب ساحة أول نوفمبر.' },
        { name: 'الكورنيش (عين الترك)', text: 'فنادق وإقامات على البحر، مثالية صيفاً.' },
        { name: 'السانية', text: 'قرب المطار للوصول المتأخر والمغادرة المبكرة.' },
      ],
    },
    tip: { fr: "En juillet-août, les hôtels de la corniche affichent complet : réservez tôt.", en: 'Corniche hotels sell out in July–August: book early.', ar: 'فنادق الكورنيش ممتلئة في جويلية وأوت، فاحجز مبكراً.' },
  },
  {
    key: 'constantine', slug: { fr: 'constantine', en: 'constantine', ar: 'constantine' }, iata: 'CZL',
    name: { fr: 'Constantine', en: 'Constantine', ar: 'قسنطينة' },
    intro: {
      fr: "La « ville des ponts suspendus », perchée au-dessus des gorges du Rhumel, est la capitale culturelle de l'Est. Idéale pour un séjour de deux ou trois jours.",
      en: 'The “city of bridges”, perched above the Rhumel gorge, is the cultural capital of the east.',
      ar: '«مدينة الجسور المعلقة» فوق وادي الرمال، العاصمة الثقافية للشرق الجزائري.',
    },
    areas: {
      fr: [
        { name: 'Centre historique', text: 'Près des ponts, du palais du Bey et de la médina.' },
        { name: 'Ali Mendjeli', text: 'Ville nouvelle, hôtels récents et plus abordables, mais excentrés.' },
      ],
      en: [
        { name: 'Historic centre', text: 'Near the bridges, the Bey’s palace and the medina.' },
        { name: 'Ali Mendjeli', text: 'New town: recent, cheaper hotels, but out of the centre.' },
      ],
      ar: [
        { name: 'الوسط التاريخي', text: 'قرب الجسور وقصر الباي والمدينة القديمة.' },
        { name: 'علي منجلي', text: 'المدينة الجديدة: فنادق حديثة وأرخص لكنها بعيدة عن الوسط.' },
      ],
    },
    tip: { fr: 'Le tramway relie le centre à Ali Mendjeli.', en: 'The tramway links downtown and Ali Mendjeli.', ar: 'الترامواي يربط الوسط بعلي منجلي.' },
  },
  {
    key: 'annaba', slug: { fr: 'annaba', en: 'annaba', ar: 'annaba' }, iata: 'AAE',
    name: { fr: 'Annaba', en: 'Annaba', ar: 'عنابة' },
    intro: {
      fr: "Annaba, l'antique Hippone, combine plages, site romain et proximité de la Tunisie. C'est une base idéale pour l'Est côtier (El Kala, Seraïdi).",
      en: 'Annaba, ancient Hippo Regius, combines beaches, Roman ruins and proximity to Tunisia.',
      ar: 'عنابة، هيبون القديمة، تجمع بين الشواطئ والآثار الرومانية والقرب من تونس.',
    },
    areas: {
      fr: [
        { name: 'Cours de la Révolution', text: "Le cœur animé de la ville, cafés et commerces." },
        { name: 'Corniche / Saint-Cloud', text: 'Hôtels en bord de mer pour les vacances.' },
      ],
      en: [
        { name: 'Cours de la Révolution', text: 'The lively heart of the city.' },
        { name: 'Corniche / Saint-Cloud', text: 'Seafront hotels for a beach holiday.' },
      ],
      ar: [
        { name: 'ساحة الثورة', text: 'قلب المدينة النابض بالمقاهي والمحلات.' },
        { name: 'الكورنيش / سانت كلو', text: 'فنادق على البحر لقضاء العطلة.' },
      ],
    },
    tip: { fr: "Montez à Seraïdi pour la vue sur le golfe, à 15 km.", en: 'Drive up to Seraïdi (15 km) for the view over the bay.', ar: 'اصعد إلى سرايدي (15 كم) للاستمتاع بإطلالة على الخليج.' },
  },
  {
    key: 'tlemcen', slug: { fr: 'tlemcen', en: 'tlemcen', ar: 'tlemcen' }, iata: 'TLM',
    name: { fr: 'Tlemcen', en: 'Tlemcen', ar: 'تلمسان' },
    intro: {
      fr: "Tlemcen, la « perle du Maghreb », est la ville d'art andalou de l'Algérie : Grande Mosquée, Mansourah, plateau de Lalla Setti et cascades d'El Ourit.",
      en: 'Tlemcen, the “pearl of the Maghreb”, is Algeria’s Andalusian art city.',
      ar: 'تلمسان «لؤلؤة المغرب العربي» مدينة الفن الأندلسي في الجزائر.',
    },
    areas: {
      fr: [
        { name: 'Centre / Grande Mosquée', text: 'Tout est accessible à pied dans la vieille ville.' },
        { name: 'Lalla Setti', text: 'Plateau dominant la ville, hôtels avec vue et calme.' },
      ],
      en: [
        { name: 'Centre / Great Mosque', text: 'The old town is walkable.' },
        { name: 'Lalla Setti', text: 'Plateau above the city with views and calm.' },
      ],
      ar: [
        { name: 'الوسط / الجامع الكبير', text: 'المدينة القديمة يمكن زيارتها سيراً.' },
        { name: 'لالة ستي', text: 'هضبة مطلة على المدينة، هادئة وبإطلالة رائعة.' },
      ],
    },
    tip: { fr: "L'aéroport de Zenata est à environ 25 km : réservez votre transfert.", en: 'Zenata airport is about 25 km away: pre-book a transfer.', ar: 'مطار زناتة على بعد نحو 25 كم، فاحجز النقل مسبقاً.' },
  },
];
