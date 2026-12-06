import type { Locale } from './i18n';

export interface Route {
  key: string;
  slug: Record<Locale, string>;
  o: string; d: string;
  from: Record<Locale, string>; to: Record<Locale, string>;
  duration: string; // durée indicative vol direct
  airlines: string;
  /** Paragraphe spécifique à la ligne (évite le contenu dupliqué) */
  note: Record<Locale, string>;
  city?: string; // clé ville d'arrivée (maillage hôtels)
  /** true = ligne au départ de l'Algérie (public : Algériens résidents) */
  out?: boolean;
}

export const LEGACY_ROUTES: Route[] = [
  {
    key: 'paris-alger', slug: { fr: 'paris-alger', en: 'paris-algiers', ar: 'paris-algiers' }, o: 'PAR', d: 'ALG', city: 'alger',
    from: { fr: 'Paris', en: 'Paris', ar: 'باريس' }, to: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' },
    duration: '2 h 15', airlines: 'Air Algérie, Transavia, ASL Airlines France',
    note: {
      fr: "Paris–Alger est la ligne la plus fréquentée entre la France et l'Algérie : plusieurs départs par jour depuis Orly et Roissy-Charles-de-Gaulle. La concurrence entre Air Algérie et les compagnies françaises tire les prix vers le bas hors vacances scolaires, mais les tarifs s'envolent pour l'été, l'Aïd et les fêtes de fin d'année. Pour ces périodes, réservez 3 à 4 mois à l'avance et comparez les deux aéroports parisiens : l'écart dépasse souvent 50 € par billet.",
      en: 'Paris–Algiers is the busiest route between France and Algeria, with several daily departures from Orly and Charles de Gaulle. Competition keeps fares low outside school holidays, but prices jump for summer, Eid and Christmas. Book 3–4 months ahead for those periods and compare both Paris airports.',
      ar: 'خط باريس–الجزائر هو الأكثر ازدحاماً بين فرنسا والجزائر، مع عدة رحلات يومية من مطاري أورلي وشارل ديغول. تبقى الأسعار منخفضة خارج العطل المدرسية، لكنها ترتفع كثيراً في الصيف والأعياد ونهاية السنة، لذا احجز قبل 3 إلى 4 أشهر وقارن بين المطارين.',
    },
  },
  {
    key: 'paris-oran', slug: { fr: 'paris-oran', en: 'paris-oran', ar: 'paris-oran' }, o: 'PAR', d: 'ORN', city: 'oran',
    from: { fr: 'Paris', en: 'Paris', ar: 'باريس' }, to: { fr: 'Oran', en: 'Oran', ar: 'وهران' },
    duration: '2 h 20', airlines: 'Air Algérie, Transavia',
    note: {
      fr: "Oran, deuxième ville du pays, est desservie depuis Paris toute l'année. L'aéroport Ahmed-Ben-Bella est à une quinzaine de kilomètres du centre : prévoyez un transfert réservé à l'avance si vous arrivez tard le soir. En été, la demande de la diaspora de l'Ouest algérien fait grimper les prix dès le mois de mai.",
      en: 'Oran, Algeria’s second city, is served from Paris all year round. Ahmed Ben Bella airport is about 15 km from downtown, so pre-book a transfer for late arrivals. Summer demand pushes prices up from May.',
      ar: 'وهران، ثاني أكبر مدن البلاد، مرتبطة بباريس طوال السنة. يقع مطار أحمد بن بلة على بعد نحو 15 كم من وسط المدينة، لذا يُنصح بحجز النقل مسبقاً عند الوصول ليلاً.',
    },
  },
  {
    key: 'paris-constantine', slug: { fr: 'paris-constantine', en: 'paris-constantine', ar: 'paris-constantine' }, o: 'PAR', d: 'CZL', city: 'constantine',
    from: { fr: 'Paris', en: 'Paris', ar: 'باريس' }, to: { fr: 'Constantine', en: 'Constantine', ar: 'قسنطينة' },
    duration: '2 h 20', airlines: 'Air Algérie, ASL Airlines France',
    note: {
      fr: "La ligne Paris–Constantine (aéroport Mohamed-Boudiaf) dessert tout l'Est algérien : Mila, Sétif, Skikda, Batna. Les fréquences sont moins nombreuses que vers Alger : si les prix sont trop hauts, comparez avec un vol pour Alger suivi du train ou d'un vol intérieur, ou avec Annaba.",
      en: 'Paris–Constantine (Mohamed Boudiaf airport) serves the whole east of Algeria. With fewer frequencies than Algiers, compare with a flight to Algiers or Annaba when prices are high.',
      ar: 'يخدم خط باريس–قسنطينة (مطار محمد بوضياف) كامل الشرق الجزائري. الرحلات أقل من العاصمة، لذا قارن مع رحلة إلى الجزائر العاصمة أو عنابة عند ارتفاع الأسعار.',
    },
  },
  {
    key: 'marseille-alger', slug: { fr: 'marseille-alger', en: 'marseille-algiers', ar: 'marseille-algiers' }, o: 'MRS', d: 'ALG', city: 'alger',
    from: { fr: 'Marseille', en: 'Marseille', ar: 'مرسيليا' }, to: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' },
    duration: '1 h 35', airlines: 'Air Algérie, compagnies low-cost selon la saison',
    note: {
      fr: "Marseille–Alger est l'un des trajets les plus courts : à peine plus d'1 h 30 de vol. Le sud de la France offre beaucoup de fréquences, et l'alternative du ferry existe pour ceux qui voyagent avec leur véhicule. En avion, les petits prix se trouvent surtout en milieu de semaine.",
      en: 'Marseille–Algiers is one of the shortest hops, barely over 1h30. Southern France has many frequencies; midweek flights are usually cheapest.',
      ar: 'مرسيليا–الجزائر من أقصر الرحلات، بالكاد ساعة ونصف. تتوفر رحلات كثيرة من جنوب فرنسا، وأرخص الأسعار عادة في منتصف الأسبوع.',
    },
  },
  {
    key: 'marseille-oran', slug: { fr: 'marseille-oran', en: 'marseille-oran', ar: 'marseille-oran' }, o: 'MRS', d: 'ORN', city: 'oran',
    from: { fr: 'Marseille', en: 'Marseille', ar: 'مرسيليا' }, to: { fr: 'Oran', en: 'Oran', ar: 'وهران' },
    duration: '1 h 40', airlines: 'Air Algérie, compagnies low-cost selon la saison',
    note: {
      fr: "Marseille–Oran relie les deux grandes villes portuaires de la Méditerranée occidentale. C'est une ligne très « diaspora » : les prix restent raisonnables d'octobre à avril et explosent en juillet-août. Les bagages en soute sont souvent payants chez les low-cost : comparez le prix total, pas seulement le billet.",
      en: 'Marseille–Oran links the two great western Mediterranean ports. Fares stay reasonable from October to April and spike in July–August. Compare total price including checked bags.',
      ar: 'يربط خط مرسيليا–وهران بين ميناءين كبيرين في غرب المتوسط. الأسعار معقولة من أكتوبر إلى أبريل وترتفع بشدة في جويلية وأوت. قارن السعر الإجمالي مع الأمتعة.',
    },
  },
  {
    key: 'lyon-alger', slug: { fr: 'lyon-alger', en: 'lyon-algiers', ar: 'lyon-algiers' }, o: 'LYS', d: 'ALG', city: 'alger',
    from: { fr: 'Lyon', en: 'Lyon', ar: 'ليون' }, to: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' },
    duration: '1 h 55', airlines: 'Air Algérie, compagnies low-cost selon la saison',
    note: {
      fr: "Depuis Lyon-Saint-Exupéry, Alger est à moins de deux heures. Pour les habitants de la région Auvergne-Rhône-Alpes, c'est souvent moins cher que de monter à Paris. Si votre date est fixe, comparez aussi Genève, à une heure et demie de route.",
      en: 'From Lyon Saint-Exupéry, Algiers is under two hours away — often cheaper than travelling via Paris. With fixed dates, also compare Geneva.',
      ar: 'من مطار ليون سانت إكزوبيري، الجزائر العاصمة على بعد أقل من ساعتين، وغالباً أرخص من السفر عبر باريس.',
    },
  },
  {
    key: 'montreal-alger', slug: { fr: 'montreal-alger', en: 'montreal-algiers', ar: 'montreal-algiers' }, o: 'YMQ', d: 'ALG', city: 'alger',
    from: { fr: 'Montréal', en: 'Montreal', ar: 'مونتريال' }, to: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' },
    duration: '7 h 30', airlines: 'Air Algérie, Air Canada (selon saison), vols avec escale en Europe',
    note: {
      fr: "La communauté algérienne du Québec dispose de vols directs Montréal–Alger, complétés par de nombreuses options avec escale (Paris, Istanbul, Francfort…). Un vol avec escale bien choisi peut coûter plusieurs centaines de dollars de moins qu'un direct en haute saison : laissez le comparateur afficher les deux.",
      en: 'Montreal–Algiers has direct flights plus many one-stop options via Paris, Istanbul or Frankfurt. In peak season, a good one-stop can save hundreds of dollars.',
      ar: 'تتوفر رحلات مباشرة بين مونتريال والجزائر، إضافة إلى خيارات كثيرة بتوقف واحد عبر باريس أو إسطنبول أو فرانكفورت، قد توفر مئات الدولارات في موسم الذروة.',
    },
  },
  {
    key: 'londres-alger', slug: { fr: 'londres-alger', en: 'london-algiers', ar: 'london-algiers' }, o: 'LON', d: 'ALG', city: 'alger',
    from: { fr: 'Londres', en: 'London', ar: 'لندن' }, to: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' },
    duration: '2 h 45', airlines: 'Air Algérie, British Airways',
    note: {
      fr: "Depuis Londres, Alger est accessible en direct. Le Royaume-Uni applique son propre règlement d'indemnisation (UK261), équivalent au règlement européen : un retard de plus de 3 heures au départ de Londres peut ouvrir droit à une compensation.",
      en: 'London–Algiers has direct service. UK261 rules apply to departures from the UK: a delay over 3 hours may entitle you to compensation.',
      ar: 'تتوفر رحلات مباشرة من لندن إلى الجزائر. وتطبق المملكة المتحدة قواعد UK261: تأخر يتجاوز 3 ساعات عند الإقلاع من لندن قد يمنحك حق التعويض.',
    },
  },
  {
    key: 'dubai-alger', slug: { fr: 'dubai-alger', en: 'dubai-algiers', ar: 'dubai-algiers' }, o: 'DXB', d: 'ALG', city: 'alger',
    from: { fr: 'Dubaï', en: 'Dubai', ar: 'دبي' }, to: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' },
    duration: '7 h', airlines: 'Emirates, Air Algérie, vols avec escale',
    note: {
      fr: "Dubaï–Alger intéresse à la fois les Algériens expatriés dans le Golfe et les voyageurs qui font de Dubaï une escale vers l'Asie. Comparez le vol direct avec les correspondances via Doha ou Istanbul, souvent plus économiques.",
      en: 'Dubai–Algiers serves Algerians working in the Gulf and travellers using Dubai as a hub. Compare the direct flight with connections via Doha or Istanbul.',
      ar: 'يهم خط دبي–الجزائر الجالية الجزائرية في الخليج والمسافرين عبر دبي. قارن الرحلة المباشرة مع الرحلات عبر الدوحة أو إسطنبول.',
    },
  },
  {
    key: 'istanbul-alger', slug: { fr: 'istanbul-alger', en: 'istanbul-algiers', ar: 'istanbul-algiers' }, o: 'IST', d: 'ALG', city: 'alger',
    from: { fr: 'Istanbul', en: 'Istanbul', ar: 'إسطنبول' }, to: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' },
    duration: '3 h 30', airlines: 'Turkish Airlines, Air Algérie, Pegasus (selon saison)',
    note: {
      fr: "Istanbul est à la fois une destination très prisée des Algériens et un hub de correspondance vers l'Asie, l'Amérique et l'Europe de l'Est. Attention aux deux aéroports (IST et Sabiha-Gökçen, SAW) : vérifiez lequel est indiqué sur votre billet.",
      en: 'Istanbul is both a favourite destination for Algerians and a hub to Asia and the Americas. Check whether your ticket uses IST or Sabiha Gökçen (SAW).',
      ar: 'إسطنبول وجهة مفضلة لدى الجزائريين ومحطة عبور نحو آسيا وأمريكا. تحقق من المطار المذكور في تذكرتك: IST أو صبيحة كوكتشن (SAW).',
    },
  },
  {
    key: 'alger-paris', out: true, slug: { fr: 'alger-paris', en: 'algiers-paris', ar: 'algiers-paris' }, o: 'ALG', d: 'PAR',
    from: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' }, to: { fr: 'Paris', en: 'Paris', ar: 'باريس' },
    duration: '2 h 15', airlines: 'Air Algérie, Transavia, ASL Airlines France',
    note: {
      fr: "Alger–Paris est la ligne la plus demandée au départ de l'Algérie : études, famille, affaires, soins. Un visa Schengen est nécessaire pour les détenteurs du seul passeport algérien : réservez un billet modifiable tant que le visa n'est pas obtenu. Au départ d'Alger, le règlement européen d'indemnisation ne s'applique qu'aux vols opérés par une compagnie européenne. Pour réserver en ligne depuis l'Algérie, il faut une carte bancaire internationale (Visa ou Mastercard) : les cartes CIB et Edahabia ne sont généralement pas acceptées par les sites étrangers.",
      en: 'Algiers–Paris is the busiest route out of Algeria. Holders of an Algerian passport only need a Schengen visa: book a changeable fare until it is granted. Booking online from Algeria requires an international card (Visa or Mastercard); CIB and Edahabia cards are generally not accepted by foreign websites.',
      ar: 'خط الجزائر–باريس هو الأكثر طلباً انطلاقاً من الجزائر. يحتاج حاملو جواز السفر الجزائري فقط إلى تأشيرة شنغن، لذا احجز تذكرة قابلة للتعديل حتى الحصول عليها. للحجز عبر الإنترنت من الجزائر تحتاج إلى بطاقة بنكية دولية (فيزا أو ماستركارد)، إذ لا تقبل المواقع الأجنبية عادة بطاقات CIB والذهبية.',
    },
  },
  {
    key: 'alger-istanbul', out: true, slug: { fr: 'alger-istanbul', en: 'algiers-istanbul', ar: 'algiers-istanbul' }, o: 'ALG', d: 'IST',
    from: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' }, to: { fr: 'Istanbul', en: 'Istanbul', ar: 'إسطنبول' },
    duration: '3 h 30', airlines: 'Turkish Airlines, Air Algérie, Pegasus (selon saison)',
    note: {
      fr: "Istanbul est l'une des destinations préférées des Algériens : tourisme, shopping, soins et correspondances vers l'Asie et l'Amérique. Vérifiez les conditions d'entrée en vigueur pour le passeport algérien avant de réserver, et l'aéroport d'arrivée (IST ou Sabiha-Gökçen). Pour réserver en ligne depuis l'Algérie, il faut une carte bancaire internationale (Visa ou Mastercard) : les cartes CIB et Edahabia ne sont généralement pas acceptées par les sites étrangers.",
      en: 'Istanbul is a favourite destination for Algerians for tourism, shopping and onward connections. Check current entry rules for Algerian passport holders and your arrival airport (IST or SAW). Booking online from Algeria requires an international card (Visa or Mastercard); CIB and Edahabia cards are generally not accepted by foreign websites.',
      ar: 'إسطنبول من الوجهات المفضلة لدى الجزائريين للسياحة والتسوق والعبور. تحقق من شروط الدخول السارية لجواز السفر الجزائري ومن مطار الوصول (IST أو SAW). للحجز عبر الإنترنت من الجزائر تحتاج إلى بطاقة بنكية دولية (فيزا أو ماستركارد)، إذ لا تقبل المواقع الأجنبية عادة بطاقات CIB والذهبية.',
    },
  },
  {
    key: 'alger-tunis', out: true, slug: { fr: 'alger-tunis', en: 'algiers-tunis', ar: 'algiers-tunis' }, o: 'ALG', d: 'TUN',
    from: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' }, to: { fr: 'Tunis', en: 'Tunis', ar: 'تونس' },
    duration: '1 h 15', airlines: 'Air Algérie, Tunisair',
    note: {
      fr: "La Tunisie est la destination de vacances numéro un des Algériens, sans visa pour les ressortissants algériens. L'avion fait gagner beaucoup de temps par rapport à la route vers Tunis, Hammamet ou Sousse ; en été, réservez tôt car les vols se remplissent vite. Pour réserver en ligne depuis l'Algérie, il faut une carte bancaire internationale (Visa ou Mastercard) : les cartes CIB et Edahabia ne sont généralement pas acceptées par les sites étrangers.",
      en: 'Tunisia is Algerians’ top holiday destination and visa-free for Algerian citizens. Flying saves hours compared with driving; book early for summer. Booking online from Algeria requires an international card (Visa or Mastercard); CIB and Edahabia cards are generally not accepted by foreign websites.',
      ar: 'تونس الوجهة الأولى لعطل الجزائريين ودون تأشيرة للمواطنين الجزائريين. الطائرة توفر الكثير من الوقت مقارنة بالطريق، فاحجز مبكراً في الصيف. للحجز عبر الإنترنت من الجزائر تحتاج إلى بطاقة بنكية دولية (فيزا أو ماستركارد)، إذ لا تقبل المواقع الأجنبية عادة بطاقات CIB والذهبية.',
    },
  },
  {
    key: 'alger-dubai', out: true, slug: { fr: 'alger-dubai', en: 'algiers-dubai', ar: 'algiers-dubai' }, o: 'ALG', d: 'DXB',
    from: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' }, to: { fr: 'Dubaï', en: 'Dubai', ar: 'دبي' },
    duration: '7 h', airlines: 'Emirates, Air Algérie, vols avec escale',
    note: {
      fr: "Dubaï attire les Algériens pour le tourisme, le commerce et les correspondances vers l'Asie. Les conditions de visa pour le passeport algérien évoluent : vérifiez-les avant d'acheter le billet. Comparez le direct avec les escales via Doha ou Istanbul. Pour réserver en ligne depuis l'Algérie, il faut une carte bancaire internationale (Visa ou Mastercard) : les cartes CIB et Edahabia ne sont généralement pas acceptées par les sites étrangers.",
      en: 'Dubai draws Algerians for tourism, trade and Asian connections. Visa rules for Algerian passports change: check them before buying. Booking online from Algeria requires an international card (Visa or Mastercard); CIB and Edahabia cards are generally not accepted by foreign websites.',
      ar: 'تجذب دبي الجزائريين للسياحة والتجارة والعبور نحو آسيا. شروط التأشيرة لجواز السفر الجزائري تتغير، فتحقق منها قبل الشراء. للحجز عبر الإنترنت من الجزائر تحتاج إلى بطاقة بنكية دولية (فيزا أو ماستركارد)، إذ لا تقبل المواقع الأجنبية عادة بطاقات CIB والذهبية.',
    },
  },
  {
    key: 'alger-djeddah', out: true, slug: { fr: 'alger-djeddah', en: 'algiers-jeddah', ar: 'algiers-jeddah' }, o: 'ALG', d: 'JED',
    from: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' }, to: { fr: 'Djeddah', en: 'Jeddah', ar: 'جدة' },
    duration: '5 h 30', airlines: 'Air Algérie, Saudia, vols avec escale',
    note: {
      fr: "Djeddah est la porte d'entrée de la Omra et du Hajj, avec Médine (MED). Le visa de Omra passe généralement par une agence agréée. Les prix flambent pendant le Ramadan : réservez très tôt. Notre guide Omra détaille les démarches. Pour réserver en ligne depuis l'Algérie, il faut une carte bancaire internationale (Visa ou Mastercard) : les cartes CIB et Edahabia ne sont généralement pas acceptées par les sites étrangers.",
      en: 'Jeddah is the gateway for Umrah and Hajj, alongside Medina (MED). Umrah visas usually go through licensed agencies. Prices soar during Ramadan. Booking online from Algeria requires an international card (Visa or Mastercard); CIB and Edahabia cards are generally not accepted by foreign websites.',
      ar: 'جدة بوابة العمرة والحج إلى جانب المدينة المنورة (MED). تمر تأشيرة العمرة عادة عبر وكالة معتمدة، وترتفع الأسعار كثيراً في رمضان. للحجز عبر الإنترنت من الجزائر تحتاج إلى بطاقة بنكية دولية (فيزا أو ماستركارد)، إذ لا تقبل المواقع الأجنبية عادة بطاقات CIB والذهبية.',
    },
  },
  {
    key: 'alger-le-caire', out: true, slug: { fr: 'alger-le-caire', en: 'algiers-cairo', ar: 'algiers-cairo' }, o: 'ALG', d: 'CAI',
    from: { fr: 'Alger', en: 'Algiers', ar: 'الجزائر العاصمة' }, to: { fr: 'Le Caire', en: 'Cairo', ar: 'القاهرة' },
    duration: '4 h', airlines: 'Air Algérie, EgyptAir',
    note: {
      fr: "Le Caire attire les voyageurs algériens pour le tourisme, les études et les affaires, et sert de hub vers le Moyen-Orient et l'Afrique de l'Est. Vérifiez les formalités d'entrée en Égypte pour le passeport algérien avant de réserver. Pour réserver en ligne depuis l'Algérie, il faut une carte bancaire internationale (Visa ou Mastercard) : les cartes CIB et Edahabia ne sont généralement pas acceptées par les sites étrangers.",
      en: 'Cairo draws Algerian travellers for tourism, studies and business, and is a hub to the Middle East. Check Egypt’s entry rules for Algerian passports. Booking online from Algeria requires an international card (Visa or Mastercard); CIB and Edahabia cards are generally not accepted by foreign websites.',
      ar: 'تجذب القاهرة المسافرين الجزائريين للسياحة والدراسة والأعمال، وهي محطة نحو الشرق الأوسط. تحقق من شروط دخول مصر لجواز السفر الجزائري. للحجز عبر الإنترنت من الجزائر تحتاج إلى بطاقة بنكية دولية (فيزا أو ماستركارد)، إذ لا تقبل المواقع الأجنبية عادة بطاقات CIB والذهبية.',
    },
  },
];
