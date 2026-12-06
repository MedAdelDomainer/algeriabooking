/**
 * TravelPayouts — configuration centrale de l'affiliation.
 *
 *  marker = ton ID partenaire TravelPayouts (identique pour tous tes sites)
 *  trs    = ID du PROJET algeriabooking.com dans TravelPayouts (un par site)
 *
 * Comment les liens deviennent affiliés (3 couches, de la plus sûre à la plus large) :
 *  1. `override` : un lien que tu as généré toi-même dans TravelPayouts (Outils > Liens).
 *     S'il est renseigné, il est utilisé tel quel.
 *  2. Au build (GitHub Actions), scripts/tp-links.mjs convertit chaque lien marqué
 *     data-tp via l'API Partner Links (secret TP_API_TOKEN).
 *  3. Travelpayouts Drive (script dans le <head>) convertit à la volée ce qui resterait.
 *
 * Aviasales est construit directement (format officiel tp.media/r, p=4114).
 */
/** White Label Aviasales sur search.algeriabooking.com — passer WL_LIVE à true quand le CNAME est actif. */
export const WL = { live: false, base: 'https://search.algeriabooking.com' };

/** Token Cloudflare Web Analytics (data-cf-beacon) */
export const CF_BEACON = 'd17190941d594f17a069c2621e882a14';

export const TP = {
  marker: '278558',
  trs: '612210', // projet "Algeriabooking" dans TravelPayouts
};

export type ProgramId =
  | 'aviasales' | 'kiwi' | 'tripcom'
  | 'discovercars' | 'economybookings' | 'qeeq' | 'getrentacar' | 'localrent'
  | 'airhelp' | 'compensair'
  | 'airalo' | 'yesim' | 'saily' | 'gigsky' | 'drimsim'
  | 'kiwitaxi' | 'intui' | 'gettransfer' | 'welcomepickups'
  | 'ekta'
  | 'getyourguide' | 'tiqets' | 'klook' | 'gocity' | 'wegotrip' | 'kkday'
  | 'radicalstorage' | 'booking';

export interface Program {
  name: string;
  /** URL de destination (page la plus pertinente pour l'Algérie) */
  url: string;
  /** Lien affilié généré manuellement (prioritaire). Laisser vide sinon. */
  override?: string;
  /** false = programme pas (encore) actif dans ton compte → masqué du site */
  active: boolean;
}

export const PROGRAMS: Record<ProgramId, Program> = {
  // Vols
  aviasales: { name: 'Aviasales', url: 'https://www.aviasales.com/', active: true },
  kiwi: { name: 'Kiwi.com', url: 'https://www.kiwi.com/', active: true },
  tripcom: { name: 'Trip.com', url: 'https://www.trip.com/hotels/', active: true },
  // Voiture
  discovercars: { name: 'DiscoverCars', url: 'https://www.discovercars.com/algeria', active: true },
  economybookings: { name: 'EconomyBookings', url: 'https://www.economybookings.com/', active: true },
  qeeq: { name: 'QEEQ', url: 'https://www.qeeq.com/', active: true },
  getrentacar: { name: 'GetRentacar', url: 'https://getrentacar.com/', active: true },
  localrent: { name: 'Localrent', url: 'https://localrent.com/', active: false },
  // Indemnisation
  airhelp: { name: 'AirHelp', url: 'https://www.airhelp.com/', active: true },
  compensair: { name: 'Compensair', url: 'https://www.compensair.com/', active: true },
  // eSIM
  airalo: { name: 'Airalo', url: 'https://www.airalo.com/algeria-esim', active: true },
  yesim: { name: 'Yesim', url: 'https://yesim.app/', active: true },
  saily: { name: 'Saily', url: 'https://saily.com/', active: true },
  gigsky: { name: 'GigSky', url: 'https://www.gigsky.com/', active: true },
  drimsim: { name: 'Drimsim', url: 'https://drimsim.com/', active: true },
  // Transferts
  kiwitaxi: { name: 'Kiwitaxi', url: 'https://kiwitaxi.com/', active: true },
  intui: { name: 'Intui.travel', url: 'https://intui.travel/', active: true },
  gettransfer: { name: 'GetTransfer', url: 'https://gettransfer.com/', active: true },
  welcomepickups: { name: 'Welcome Pickups', url: 'https://www.welcomepickups.com/', active: false },
  // Assurance
  ekta: { name: 'EKTA', url: 'https://ektatraveling.com/', active: false }, // introuvable dans le catalogue TP (déc. 2026)
  // En attente d'approbation TP (6 déc. 2026) : tripcom, discovercars, getyourguide, booking → liens directs, convertis automatiquement dès acceptation
  // Activités
  getyourguide: { name: 'GetYourGuide', url: 'https://www.getyourguide.com/', active: true },
  tiqets: { name: 'Tiqets', url: 'https://www.tiqets.com/', active: true },
  klook: { name: 'Klook', url: 'https://www.klook.com/', active: true },
  gocity: { name: 'Go City', url: 'https://gocity.com/', active: true },
  wegotrip: { name: 'WeGoTrip', url: 'https://wegotrip.com/', active: true },
  kkday: { name: 'KKday', url: 'https://www.kkday.com/', active: true },
  // Divers
  radicalstorage: { name: 'Radical Storage', url: 'https://radicalstorage.com/', active: true },
  // Booking.com via TravelPayouts (en attente d'approbation : lien direct tant que non accepté)
  booking: { name: 'Booking.com', url: 'https://www.booking.com/country/dz.html', active: true },
};

/** Script Travelpayouts Drive : colle ici le code fourni par Drive (Outils > Drive). */
export const DRIVE_SNIPPET = `<script nowprocket data-noptimize="1" data-cfasync="false" data-wpfc-render="false" seraph-accel-crit="1" data-no-defer="1" data-cmp-ab="2">
  (function () {
      var script = document.createElement("script");
      script.async = 1;
      script.setAttribute("data-cmp-ab","2");
      script.src = 'https://emrld.ltd/NjEyMjEw.js?t=612210';
      document.head.appendChild(script);
  })();
</script>`;

/** Clé d'accès Web3Forms pour le formulaire de contact */
export const WEB3FORMS_KEY = 'e9084dd8-284c-4785-be9e-1ee2cd95f772';

/** Balise de vérification Google Search Console (valeur content="...") */
export const GSC_VERIFICATION = '';
