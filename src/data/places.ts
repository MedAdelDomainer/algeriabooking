import type { Locale } from './i18n';
import { LEGACY_ROUTES } from './legacyRoutes.ts';

type L3 = Record<Locale, string>;
export type Market = 'fr' | 'eu' | 'na' | 'me' | 'tm' | 'as' | 'dz';
export interface Place {
  key: string; code: string; market: Market;
  slug: L3; name: L3; lat: number; lon: number;
  airports: [string, string][];
  /** pays dont le départ ouvre droit à une indemnisation (EU261 / UK261) */
  comp?: 'eu' | 'uk';
}

const p = (key: string, code: string, market: Market, en: string, fr: string, ar: string, lat: number, lon: number, airports: [string, string][], slugFr = key, comp?: 'eu' | 'uk'): Place =>
  ({ key, code, market, slug: { en: key, fr: slugFr, ar: key }, name: { en, fr, ar }, lat, lon, airports, comp });

export const ORIGINS: Place[] = [
  p('paris', 'PAR', 'fr', 'Paris', 'Paris', 'باريس', 48.86, 2.35, [['Charles de Gaulle', 'CDG'], ['Orly', 'ORY'], ['Beauvais', 'BVA']], 'paris', 'eu'),
  p('marseille', 'MRS', 'fr', 'Marseille', 'Marseille', 'مرسيليا', 43.30, 5.37, [['Marseille Provence', 'MRS']], 'marseille', 'eu'),
  p('lyon', 'LYS', 'fr', 'Lyon', 'Lyon', 'ليون', 45.76, 4.84, [['Lyon-Saint-Exupéry', 'LYS']], 'lyon', 'eu'),
  p('nice', 'NCE', 'fr', 'Nice', 'Nice', 'نيس', 43.70, 7.27, [["Nice Côte d'Azur", 'NCE']], 'nice', 'eu'),
  p('toulouse', 'TLS', 'fr', 'Toulouse', 'Toulouse', 'تولوز', 43.60, 1.44, [['Toulouse-Blagnac', 'TLS']], 'toulouse', 'eu'),
  p('bordeaux', 'BOD', 'fr', 'Bordeaux', 'Bordeaux', 'بوردو', 44.84, -0.58, [['Bordeaux-Mérignac', 'BOD']], 'bordeaux', 'eu'),
  p('montpellier', 'MPL', 'fr', 'Montpellier', 'Montpellier', 'مونبلييه', 43.61, 3.88, [['Montpellier Méditerranée', 'MPL']], 'montpellier', 'eu'),
  p('lille', 'LIL', 'fr', 'Lille', 'Lille', 'ليل', 50.63, 3.06, [['Lille-Lesquin', 'LIL']], 'lille', 'eu'),
  p('basel-mulhouse', 'MLH', 'fr', 'Basel-Mulhouse', 'Bâle-Mulhouse', 'بازل-مولوز', 47.59, 7.53, [['EuroAirport Basel-Mulhouse', 'MLH']], 'bale-mulhouse', 'eu'),
  p('london', 'LON', 'eu', 'London', 'Londres', 'لندن', 51.50, -0.12, [['Heathrow', 'LHR'], ['Gatwick', 'LGW'], ['Stansted', 'STN'], ['Luton', 'LTN']], 'londres', 'uk'),
  p('brussels', 'BRU', 'eu', 'Brussels', 'Bruxelles', 'بروكسل', 50.85, 4.35, [['Brussels Airport', 'BRU'], ['Charleroi', 'CRL']], 'bruxelles', 'eu'),
  p('geneva', 'GVA', 'eu', 'Geneva', 'Genève', 'جنيف', 46.20, 6.14, [['Geneva Airport', 'GVA']], 'geneve', 'eu'),
  p('frankfurt', 'FRA', 'eu', 'Frankfurt', 'Francfort', 'فرانكفورت', 50.11, 8.68, [['Frankfurt Airport', 'FRA']], 'francfort', 'eu'),
  p('madrid', 'MAD', 'eu', 'Madrid', 'Madrid', 'مدريد', 40.42, -3.70, [['Madrid-Barajas', 'MAD']], 'madrid', 'eu'),
  p('barcelona', 'BCN', 'eu', 'Barcelona', 'Barcelone', 'برشلونة', 41.39, 2.17, [['Barcelona-El Prat', 'BCN']], 'barcelone', 'eu'),
  p('rome', 'ROM', 'eu', 'Rome', 'Rome', 'روما', 41.90, 12.50, [['Fiumicino', 'FCO'], ['Ciampino', 'CIA']], 'rome', 'eu'),
  p('milan', 'MIL', 'eu', 'Milan', 'Milan', 'ميلانو', 45.46, 9.19, [['Malpensa', 'MXP'], ['Bergamo', 'BGY'], ['Linate', 'LIN']], 'milan', 'eu'),
  p('montreal', 'YMQ', 'na', 'Montreal', 'Montréal', 'مونتريال', 45.50, -73.57, [['Montréal-Trudeau', 'YUL']], 'montreal'),
  p('new-york', 'NYC', 'na', 'New York', 'New York', 'نيويورك', 40.71, -74.00, [['JFK', 'JFK'], ['Newark', 'EWR']], 'new-york'),
  p('washington', 'WAS', 'na', 'Washington', 'Washington', 'واشنطن', 38.90, -77.04, [['Washington Dulles', 'IAD']], 'washington'),
  p('toronto', 'YTO', 'na', 'Toronto', 'Toronto', 'تورونتو', 43.65, -79.38, [['Toronto Pearson', 'YYZ']], 'toronto'),
  p('dubai', 'DXB', 'me', 'Dubai', 'Dubaï', 'دبي', 25.20, 55.27, [['Dubai International', 'DXB']], 'dubai'),
  p('doha', 'DOH', 'me', 'Doha', 'Doha', 'الدوحة', 25.29, 51.53, [['Hamad International', 'DOH']], 'doha'),
  p('jeddah', 'JED', 'me', 'Jeddah', 'Djeddah', 'جدة', 21.49, 39.19, [['King Abdulaziz', 'JED']], 'djeddah'),
  p('cairo', 'CAI', 'me', 'Cairo', 'Le Caire', 'القاهرة', 30.04, 31.24, [['Cairo International', 'CAI']], 'le-caire'),
  p('istanbul', 'IST', 'tm', 'Istanbul', 'Istanbul', 'إسطنبول', 41.01, 28.98, [['Istanbul Airport', 'IST'], ['Sabiha Gökçen', 'SAW']], 'istanbul'),
  p('tunis', 'TUN', 'tm', 'Tunis', 'Tunis', 'تونس', 36.80, 10.18, [['Tunis-Carthage', 'TUN']], 'tunis'),
  p('casablanca', 'CAS', 'tm', 'Casablanca', 'Casablanca', 'الدار البيضاء', 33.57, -7.59, [['Mohammed V', 'CMN']], 'casablanca'),
  p('beijing', 'BJS', 'as', 'Beijing', 'Pékin', 'بكين', 39.90, 116.40, [['Beijing Capital', 'PEK'], ['Daxing', 'PKX']], 'pekin'),
  p('shanghai', 'SHA', 'as', 'Shanghai', 'Shanghai', 'شنغهاي', 31.23, 121.47, [['Pudong', 'PVG']], 'shanghai'),
];

export interface Dest extends Place { city?: string; intro: L3 }
const d = (key: string, code: string, en: string, fr: string, ar: string, lat: number, lon: number, airport: string, slugFr: string, intro: L3, city?: string): Dest =>
  ({ ...p(key, code, 'dz', en, fr, ar, lat, lon, [[airport, code]], slugFr), city, intro });

export const DESTS: Dest[] = [
  d('algiers', 'ALG', 'Algiers', 'Alger', 'الجزائر العاصمة', 36.69, 3.21, 'Houari Boumediene', 'alger', {
    en: 'Algiers, “Alger la Blanche”, is the capital and main gateway to Algeria: the UNESCO-listed Casbah, Notre-Dame d’Afrique, the Great Mosque and the business districts of Hydra and Bab Ezzouar. Houari Boumediene airport is linked to the centre by train and road.',
    fr: "Alger, « la Blanche », est la capitale et la principale porte d'entrée du pays : Casbah classée par l'UNESCO, Notre-Dame d'Afrique, Grande Mosquée, quartiers d'affaires d'Hydra et Bab Ezzouar. L'aéroport Houari-Boumediene est relié au centre par le train et la route.",
    ar: 'الجزائر العاصمة «البيضاء» هي البوابة الرئيسية للبلاد: القصبة المصنفة لدى اليونسكو، كنيسة السيدة الإفريقية، الجامع الكبير وأحياء الأعمال في حيدرة وباب الزوار.',
  }, 'alger'),
  d('oran', 'ORN', 'Oran', 'Oran', 'وهران', 35.62, -0.62, 'Ahmed Ben Bella', 'oran', {
    en: 'Oran, “El Bahia”, is Algeria’s second city and the capital of the west: seafront boulevard, Santa Cruz fort, raï music and the beaches of the Corniche. Ahmed Ben Bella airport is about 15 km from downtown.',
    fr: "Oran, « El Bahia », est la deuxième ville du pays et la capitale de l'Ouest : front de mer, fort de Santa Cruz, raï et plages de la corniche. L'aéroport Ahmed-Ben-Bella est à une quinzaine de kilomètres du centre.",
    ar: 'وهران «الباهية» ثاني مدن الجزائر وعاصمة الغرب: الواجهة البحرية، حصن سانتا كروز، موسيقى الراي وشواطئ الكورنيش.',
  }, 'oran'),
  d('constantine', 'CZL', 'Constantine', 'Constantine', 'قسنطينة', 36.28, 6.62, 'Mohamed Boudiaf', 'constantine', {
    en: 'Constantine, the “city of bridges”, sits on a rock above the Rhumel gorge and is the cultural capital of eastern Algeria — and the gateway to the Roman sites of Djemila, Tiddis and Timgad.',
    fr: "Constantine, la « ville des ponts suspendus », domine les gorges du Rhumel. C'est la capitale culturelle de l'Est et la porte d'entrée vers Djemila, Tiddis et Timgad.",
    ar: 'قسنطينة «مدينة الجسور المعلقة» فوق وادي الرمال، العاصمة الثقافية للشرق وبوابة مواقع جميلة وتيديس وتيمقاد.',
  }, 'constantine'),
  d('annaba', 'AAE', 'Annaba', 'Annaba', 'عنابة', 36.82, 7.81, 'Rabah Bitat', 'annaba', {
    en: 'Annaba, ancient Hippo Regius, combines a lively seafront, beaches, the Basilica of St Augustine and the green hills of Seraïdi, close to the Tunisian border.',
    fr: "Annaba, l'antique Hippone, réunit corniche animée, plages, basilique Saint-Augustin et collines de Seraïdi, près de la frontière tunisienne.",
    ar: 'عنابة، هيبون القديمة، تجمع بين الكورنيش والشواطئ وكنيسة القديس أوغسطين وتلال سرايدي.',
  }, 'annaba'),
  d('tlemcen', 'TLM', 'Tlemcen', 'Tlemcen', 'تلمسان', 35.02, -1.46, 'Messali El Hadj (Zenata)', 'tlemcen', {
    en: 'Tlemcen, the “pearl of the Maghreb”, is Algeria’s Andalusian art city: the Great Mosque, Mansourah, Sidi Boumediene and the Lalla Setti plateau.',
    fr: "Tlemcen, la « perle du Maghreb », est la ville d'art arabo-andalou : Grande Mosquée, Mansourah, Sidi Boumediene et plateau de Lalla Setti.",
    ar: 'تلمسان «لؤلؤة المغرب العربي» مدينة الفن الأندلسي: الجامع الكبير، المنصورة، سيدي بومدين وهضبة لالة ستي.',
  }, 'tlemcen'),
  d('bejaia', 'BJA', 'Béjaïa', 'Béjaïa', 'بجاية', 36.71, 5.07, 'Soummam–Abane Ramdane', 'bejaia', {
    en: 'Béjaïa, between sea and mountains, is the gateway to Kabylia’s coast: Gouraya National Park, Cape Carbon and the beaches of Tichy and Aokas.',
    fr: "Béjaïa, entre mer et montagne, est la porte de la côte kabyle : parc national de Gouraya, cap Carbon et plages de Tichy et d'Aokas.",
    ar: 'بجاية بين البحر والجبل، بوابة الساحل القبائلي: حديقة قورايا، رأس كاربون وشواطئ تيشي وأوقاس.',
  }),
  d('setif', 'QSF', 'Sétif', 'Sétif', 'سطيف', 36.18, 5.32, '8 Mai 1945', 'setif', {
    en: 'Sétif, the busy capital of the High Plateaus, is famous for the Aïn El Fouara fountain and is 50 km from the UNESCO Roman site of Djemila.',
    fr: "Sétif, capitale animée des Hauts-Plateaux, est célèbre pour la fontaine d'Aïn El Fouara et se trouve à 50 km du site romain de Djemila.",
    ar: 'سطيف عاصمة الهضاب العليا، مشهورة بعين الفوارة وتبعد 50 كم عن موقع جميلة الروماني.',
  }),
  d('hassi-messaoud', 'HME', 'Hassi Messaoud', 'Hassi Messaoud', 'حاسي مسعود', 31.67, 6.14, 'Oued Irara–Krim Belkacem', 'hassi-messaoud', {
    en: 'Hassi Messaoud is the hub of Algeria’s oil and gas industry. Most international business travellers connect through Algiers, with frequent domestic flights.',
    fr: "Hassi Messaoud est le cœur de l'industrie pétrolière et gazière algérienne. La plupart des voyageurs d'affaires internationaux transitent par Alger, avec de nombreux vols intérieurs.",
    ar: 'حاسي مسعود قلب صناعة النفط والغاز في الجزائر، ويمر معظم المسافرين الدوليين عبر العاصمة برحلات داخلية متكررة.',
  }),
];

export interface Route {
  key: string; o: Place; d: Place; out: boolean;
  slug: L3; legacyEn?: string; note?: L3; km: number;
}

const PAIRS: Record<string, string[]> = {
  paris: ['algiers', 'oran', 'constantine', 'annaba', 'tlemcen', 'bejaia', 'setif', 'hassi-messaoud'],
  marseille: ['algiers', 'oran', 'constantine', 'annaba', 'bejaia', 'tlemcen'],
  lyon: ['algiers', 'oran', 'constantine', 'annaba'],
  nice: ['algiers', 'oran'], toulouse: ['algiers', 'oran'], montpellier: ['algiers', 'oran'],
  bordeaux: ['algiers'], lille: ['algiers'], 'basel-mulhouse': ['algiers'],
  london: ['algiers', 'oran', 'constantine'], brussels: ['algiers', 'oran', 'constantine'],
  geneva: ['algiers'], frankfurt: ['algiers'], madrid: ['algiers', 'oran'], barcelona: ['algiers', 'oran'], rome: ['algiers'], milan: ['algiers'],
  montreal: ['algiers', 'oran', 'constantine'], 'new-york': ['algiers'], washington: ['algiers'], toronto: ['algiers'],
  dubai: ['algiers', 'oran'], doha: ['algiers'], jeddah: ['algiers', 'oran'], cairo: ['algiers'],
  istanbul: ['algiers', 'oran', 'constantine'], tunis: ['algiers'], casablanca: ['algiers'],
  beijing: ['algiers'], shanghai: ['algiers'],
};
/** Lignes au départ d'Alger (public secondaire : résidents algériens) */
const OUT = ['paris', 'istanbul', 'tunis', 'dubai', 'jeddah', 'cairo'];

const rad = (x: number) => (x * Math.PI) / 180;
export function distanceKm(a: Place, b: Place) {
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return Math.round(6371 * 2 * Math.asin(Math.sqrt(h)));
}
export const estMinutes = (km: number) => Math.round(((km / 780) + 0.5) * 60 / 5) * 5;

const O = Object.fromEntries(ORIGINS.map((x) => [x.key, x]));
const D = Object.fromEntries(DESTS.map((x) => [x.key, x]));
const legacy = (oFr: string, dFr: string) => LEGACY_ROUTES.find((r) => r.slug.fr === `${oFr}-${dFr}`);

export const ROUTES: Route[] = [
  ...Object.entries(PAIRS).flatMap(([ok, ds]) => ds.map((dk) => {
    const o = O[ok], dd = D[dk];
    const lr = legacy(o.slug.fr, dd.slug.fr);
    return {
      key: `${ok}-to-${dk}`, o, d: dd, out: false, km: distanceKm(o, dd),
      slug: { en: `${ok}-to-${dk}`, fr: `${o.slug.fr}-${dd.slug.fr}`, ar: `${ok}-to-${dk}` },
      legacyEn: lr ? lr.slug.en : undefined, note: lr?.note,
    };
  })),
  ...OUT.map((ok) => {
    const o = D.algiers, dd = O[ok];
    const lr = legacy('alger', dd.slug.fr === 'djeddah' ? 'djeddah' : dd.slug.fr);
    return {
      key: `algiers-to-${ok}`, o, d: dd, out: true, km: distanceKm(o, dd),
      slug: { en: `algiers-to-${ok}`, fr: `alger-${dd.slug.fr}`, ar: `algiers-to-${ok}` },
      legacyEn: lr ? lr.slug.en : undefined, note: lr?.note,
    };
  }),
];

export const MARKETS: Record<Exclude<Market, 'dz'>, L3> = {
  fr: { en: 'From France', fr: 'Depuis la France', ar: 'من فرنسا' },
  eu: { en: 'From the UK & Europe', fr: "Depuis le Royaume-Uni et l'Europe", ar: 'من بريطانيا وأوروبا' },
  na: { en: 'From North America', fr: "Depuis l'Amérique du Nord", ar: 'من أمريكا الشمالية' },
  me: { en: 'From the Gulf & Middle East', fr: 'Depuis le Golfe et le Moyen-Orient', ar: 'من الخليج والشرق الأوسط' },
  tm: { en: 'From Turkey & North Africa', fr: "Depuis la Turquie et le Maghreb", ar: 'من تركيا والمغرب العربي' },
  as: { en: 'From Asia', fr: "Depuis l'Asie", ar: 'من آسيا' },
};

/** Indemnisation retard (départ UE/Suisse = CE 261, départ Royaume-Uni = UK261) */
export function compensation(r: Route) {
  if (!r.o.comp) return null;
  const band = r.km <= 1500 ? 0 : r.km <= 3500 ? 1 : 2;
  return r.o.comp === 'uk' ? ['£220', '£350', '£520'][band] : ['250 €', '400 €', '600 €'][band];
}
