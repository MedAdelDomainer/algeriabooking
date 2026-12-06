import type { Locale } from './i18n';
import type { ProgramId } from './affiliates';

export interface ServiceContent {
  title: string; description: string; h1: string; lead: string;
  sections: { h2: string; html: string }[];
  faq: { q: string; a: string }[];
}
export interface Service {
  key: string;
  programs: ProgramId[];
  /** Lien de destination spécifique par programme */
  urls?: Partial<Record<ProgramId, string>>;
  content: Record<Locale, ServiceContent>;
}

export const SERVICES: Service[] = [
  /* ───────────── VOITURE ───────────── */
  {
    key: 'car',
    programs: ['discovercars', 'getrentacar', 'economybookings', 'qeeq'],
    content: {
      fr: {
        title: 'Location de voiture en Algérie : comparer les prix (2026)',
        description: "Louez une voiture à Alger, Oran, Constantine ou à l'aéroport. Comparez les loueurs, l'assurance et la caution avant de réserver.",
        h1: 'Location de voiture en Algérie',
        lead: "Louer une voiture est souvent le moyen le plus simple pour circuler en Algérie, surtout en dehors d'Alger : visites familiales, côte, Kabylie, Aurès ou Sahara. Comparez les loueurs en ligne pour éviter les mauvaises surprises au comptoir.",
        sections: [
          { h2: 'Où louer ?', html: "<p>Les loueurs sont présents dans les aéroports d'Alger (Houari-Boumediene), Oran, Constantine, Annaba et Tlemcen, ainsi qu'en centre-ville. Récupérer la voiture à l'aéroport évite un taxi supplémentaire ; pour un aller simple entre deux villes, vérifiez les frais d'abandon.</p>" },
          { h2: 'Conditions habituelles', html: "<ul><li><strong>Âge minimum :</strong> souvent 21 à 25 ans, avec un permis détenu depuis au moins 1 à 3 ans.</li><li><strong>Caution :</strong> bloquée sur une carte de crédit au nom du conducteur ; les cartes de débit sont souvent refusées.</li><li><strong>Permis :</strong> un permis français ou européen est généralement accepté pour un séjour touristique ; le permis international reste prudent.</li><li><strong>Carburant :</strong> politique « plein/plein » à privilégier.</li></ul>" },
          { h2: 'Assurance : ce qu\'il faut vérifier', html: "<p>Comparez le montant de la franchise, la couverture vol et bris de glace, et le kilométrage. Une franchise basse coûte plus cher à la réservation mais limite fortement la caution et le risque en cas d'accrochage, fréquent en circulation urbaine.</p>" },
          { h2: 'Conduire en Algérie', html: "<p>On roule à droite. Le réseau autoroutier Est-Ouest relie la frontière marocaine à la frontière tunisienne. Les contrôles de police et de gendarmerie sont fréquents : gardez toujours le contrat de location, le permis et le passeport à portée de main. Évitez de rouler de nuit sur les routes secondaires et dans le Grand Sud.</p><p>Arrivée en avion ? Voir aussi nos <a href=\"/vols/\">vols vers l'Algérie</a> et nos <a href=\"/transferts-aeroport/\">transferts aéroport</a>.</p>" },
        ],
        faq: [
          { q: 'Peut-on louer une voiture en Algérie avec un permis français ?', a: "Oui, la plupart des loueurs acceptent le permis français pour un séjour touristique. Le permis international est recommandé par précaution." },
          { q: 'Faut-il une carte de crédit ?', a: "Dans la grande majorité des cas, oui : la caution est bloquée sur une carte de crédit au nom du conducteur principal." },
          { q: 'Peut-on aller dans le Sahara avec une voiture de location ?', a: "Vérifiez les conditions du contrat : beaucoup de loueurs interdisent les pistes. Pour le Grand Sud, un circuit avec agence et chauffeur est la solution la plus sûre." },
        ],
      },
      en: {
        title: 'Car Rental in Algeria 2026: Compare Prices at Algiers, Oran & Constantine',
        description: 'Rent a car in Algeria: compare rental companies at Algiers, Oran, Constantine and other airports, with tips on deposits, insurance, licences and driving.',
        h1: 'Car rental in Algeria',
        lead: 'A rental car is the easiest way to explore Algeria beyond the capital — the coast, Kabylia, the Aurès, the Roman sites or a family visit. Compare rental companies online to avoid surprises at the desk.',
        sections: [
          { h2: 'Where to pick up your car', html: '<p>Rental desks operate at Algiers Houari Boumediene, Oran, Constantine, Annaba and Tlemcen airports, and in city centres. Picking up at the airport saves a taxi ride; for a one-way rental between cities, check the drop-off fee.</p>' },
          { h2: 'Usual requirements', html: '<ul><li><strong>Age:</strong> usually 21–25 minimum, with a licence held for 1–3 years.</li><li><strong>Deposit:</strong> held on a credit card in the main driver’s name; debit cards are often refused.</li><li><strong>Licence:</strong> most foreign licences are accepted for tourist stays; an International Driving Permit is a wise extra.</li><li><strong>Fuel:</strong> choose a full-to-full policy.</li></ul>' },
          { h2: 'Insurance: what to check', html: '<p>Compare the excess, theft and glass cover and mileage limits. A low excess costs more upfront but reduces the deposit and your risk in busy city traffic.</p>' },
          { h2: 'Driving in Algeria', html: '<p>Traffic drives on the right. The East–West motorway links the Moroccan and Tunisian borders. Police and gendarmerie checkpoints are frequent: keep your rental contract, licence and passport within reach. Avoid driving at night on minor roads and in the deep south, where an organised tour with a driver is the safer choice.</p><p>Flying in? Compare <a href="/flights/">flights to Algeria</a> and pre-book an <a href="/airport-transfers/">airport transfer</a> if you collect the car later.</p>' },
        ],
        faq: [
          { q: 'Can I rent a car in Algeria with a foreign licence?', a: 'Yes, most rental companies accept foreign licences for tourist stays. An International Driving Permit is recommended.' },
          { q: 'Do I need a credit card?', a: 'Yes, in most cases the deposit is blocked on a credit card in the main driver’s name.' },
          { q: 'Can I drive to the Sahara in a rental car?', a: 'Many contracts forbid off-road tracks. For the deep south, a tour with a licensed agency and driver is safer — and required for the visa-on-arrival scheme.' },
        ],
      },
      ar: {
        title: 'تأجير السيارات في الجزائر: قارن الأسعار (2026)',
        description: 'استأجر سيارة في الجزائر العاصمة أو وهران أو قسنطينة أو من المطار، وقارن الشركات والتأمين والضمان قبل الحجز.',
        h1: 'تأجير السيارات في الجزائر',
        lead: 'السيارة المستأجرة هي غالباً أسهل وسيلة للتنقل خارج العاصمة. قارن العروض عبر الإنترنت لتجنب المفاجآت عند الاستلام.',
        sections: [
          { h2: 'أين تستأجر؟', html: '<p>تتواجد شركات التأجير في مطارات الجزائر ووهران وقسنطينة وعنابة وتلمسان وفي وسط المدن.</p>' },
          { h2: 'الشروط المعتادة', html: '<ul><li>الحد الأدنى للسن غالباً بين 21 و25 سنة.</li><li>مبلغ ضمان يُحجز على بطاقة ائتمان باسم السائق.</li><li>يُنصح برخصة السياقة الدولية.</li></ul>' },
          { h2: 'نصائح القيادة', html: '<p>القيادة على اليمين، ونقاط التفتيش كثيرة: احتفظ بالعقد والرخصة وجواز السفر. اطلع أيضاً على <a href="/ar/flights/">رحلات الطيران إلى الجزائر</a>.</p>' },
        ],
        faq: [
          { q: 'هل أحتاج بطاقة ائتمان؟', a: 'نعم في أغلب الحالات، إذ يُحجز مبلغ الضمان على بطاقة ائتمان باسم السائق الرئيسي.' },
        ],
      },
    },
  },
  /* ───────────── TRANSFERTS ───────────── */
  {
    key: 'transfer',
    programs: ['kiwitaxi', 'intui', 'gettransfer', 'welcomepickups'],
    content: {
      fr: {
        title: "Transfert aéroport en Algérie : Alger, Oran, Constantine",
        description: "Réservez votre chauffeur depuis l'aéroport d'Alger, Oran, Constantine ou Annaba : prix fixe, accueil pancarte, idéal pour les arrivées tardives.",
        h1: 'Transferts aéroport en Algérie',
        lead: "Après un vol, surtout tard le soir ou en famille avec des bagages, un transfert réservé à l'avance évite la négociation avec les taxis et l'attente. Le prix est fixé à la réservation.",
        sections: [
          { h2: 'Pourquoi réserver un transfert ?', html: "<ul><li>Prix connu à l'avance, sans négociation.</li><li>Chauffeur qui attend en cas de retard du vol.</li><li>Véhicule adapté au nombre de passagers et de valises.</li></ul>" },
          { h2: 'Aéroports desservis', html: "<p>Alger Houari-Boumediene (ALG), Oran Ahmed-Ben-Bella (ORN), Constantine Mohamed-Boudiaf (CZL), Annaba Rabah-Bitat (AAE), Tlemcen Messali-El-Hadj (TLM), Béjaïa, Sétif… La disponibilité varie selon les plateformes : comparez.</p><p>Pour Alger, le train relie aussi l'aéroport au centre : pratique si vous voyagez léger. Voir notre <a href=\"/hotels/alger/\">guide des hôtels à Alger</a>.</p>" },
        ],
        faq: [
          { q: 'Le chauffeur attend-il si mon vol est en retard ?', a: "Oui, les plateformes suivent généralement le numéro de vol ; indiquez-le à la réservation." },
          { q: 'Combien de temps entre l\'aéroport d\'Alger et le centre ?', a: "Environ 30 à 45 minutes en voiture selon la circulation, davantage aux heures de pointe." },
        ],
      },
      en: {
        title: 'Airport Transfers in Algeria: Algiers, Oran, Constantine (Private Driver)',
        description: 'Book a private airport transfer in Algeria: fixed price, meet & greet and flight tracking at Algiers, Oran, Constantine and Annaba airports.',
        h1: 'Airport transfers in Algeria',
        lead: 'After a flight — especially a late arrival, a family trip or a first visit — a pre-booked transfer means no haggling and no waiting. The price is fixed when you book and your driver tracks your flight.',
        sections: [
          { h2: 'Why pre-book a transfer?', html: '<ul><li>Fixed price agreed in advance.</li><li>Driver waiting with a name sign, even if your flight is late.</li><li>Vehicle sized for your group and luggage.</li><li>Ideal for business travellers with tight schedules.</li></ul>' },
          { h2: 'Airports covered', html: '<p>Algiers Houari Boumediene (ALG), Oran Ahmed Ben Bella (ORN), Constantine Mohamed Boudiaf (CZL), Annaba Rabah Bitat (AAE), Tlemcen (TLM), Béjaïa, Sétif and more — availability varies by provider, so compare.</p><p>In Algiers, a train also links the airport to the centre (Agha station) if you travel light. See <a href="/hotels/algiers/">where to stay in Algiers</a>.</p>' },
        ],
        faq: [
          { q: 'How long from Algiers airport to the city centre?', a: 'About 30–45 minutes by car depending on traffic, longer at rush hour.' },
          { q: 'Will the driver wait if my flight is delayed?', a: 'Yes, providers usually track your flight number; enter it when booking.' },
        ],
      },
      ar: {
        title: 'النقل من المطار في الجزائر: العاصمة، وهران، قسنطينة',
        description: 'احجز سائقاً خاصاً من مطار الجزائر أو وهران أو قسنطينة أو عنابة بسعر ثابت واستقبال باللافتة.',
        h1: 'النقل من المطارات في الجزائر',
        lead: 'الحجز المسبق للنقل يجنبك التفاوض مع سيارات الأجرة، خاصة عند الوصول ليلاً أو مع العائلة والأمتعة.',
        sections: [
          { h2: 'لماذا الحجز المسبق؟', html: '<ul><li>سعر ثابت معروف مسبقاً.</li><li>السائق يتابع رحلتك وينتظرك عند التأخير.</li><li>سيارة مناسبة لعدد المسافرين.</li></ul>' },
        ],
        faq: [{ q: 'كم تستغرق الرحلة من مطار الجزائر إلى الوسط؟', a: 'بين 30 و45 دقيقة تقريباً حسب حركة المرور.' }],
      },
    },
  },
  /* ───────────── eSIM ───────────── */
  {
    key: 'esim',
    programs: ['airalo', 'yesim', 'saily', 'gigsky', 'drimsim'],
    content: {
      fr: {
        title: 'eSIM Algérie : internet mobile dès l\'atterrissage (guide 2026)',
        description: "Quelle eSIM pour l'Algérie ? Fonctionnement, compatibilité du téléphone, forfaits data et comparaison Airalo, Yesim et cartes SIM locales.",
        h1: 'eSIM pour l\'Algérie',
        lead: "Une eSIM permet d'avoir internet dès la sortie de l'avion, sans chercher une boutique ni présenter son passeport pour une puce locale. On l'installe avant le départ en scannant un QR code.",
        sections: [
          { h2: 'Comment ça marche', html: "<ol><li>Vérifiez que votre téléphone est compatible eSIM et désimlocké.</li><li>Achetez un forfait data pour l'Algérie et installez-le avant de partir (Wi-Fi nécessaire).</li><li>À l'arrivée, activez la ligne eSIM pour les données et gardez votre SIM habituelle pour les appels et SMS.</li></ol>" },
          { h2: 'eSIM ou carte SIM locale ?', html: "<p>Les opérateurs locaux (Mobilis, Djezzy, Ooredoo) proposent des forfaits très bon marché, mais l'achat demande une pièce d'identité, un passage en boutique et parfois un délai d'activation. L'eSIM coûte un peu plus cher au gigaoctet mais fonctionne immédiatement : idéale pour un séjour court, un voyage d'affaires ou pour appeler un taxi en arrivant.</p>" },
          { h2: 'Quel forfait choisir ?', html: "<p>Pour une semaine d'utilisation normale (cartes, messageries, réseaux sociaux), 3 à 5 Go suffisent. Pour les appels vidéo fréquents ou le partage de connexion, prenez davantage. Les eSIM régionales « Afrique » ou « Moyen-Orient et Afrique du Nord » sont utiles si vous combinez plusieurs pays.</p><p>Lire aussi : <a href=\"/blog/esim-algerie-guide-connexion-2026/\">notre guide complet de la connexion en Algérie</a>.</p>" },
        ],
        faq: [
          { q: 'Mon téléphone est-il compatible eSIM ?', a: "La plupart des iPhone depuis le XS et de nombreux Android récents (Samsung Galaxy S20+, Google Pixel…) le sont. Vérifiez dans les réglages « Ajouter une eSIM »." },
          { q: 'Puis-je garder mon numéro habituel ?', a: "Oui, l'eSIM data fonctionne en parallèle de votre SIM principale. Désactivez l'itinérance de celle-ci pour éviter des frais." },
        ],
      },
      en: {
        title: 'Best eSIM for Algeria 2026: Mobile Data from the Moment You Land',
        description: 'Which eSIM for Algeria? How it works, phone compatibility, data plans and a comparison of Airalo, Yesim, Saily, GigSky and Drimsim versus a local SIM.',
        h1: 'eSIM for Algeria',
        lead: 'An eSIM gives you mobile data as soon as you land in Algeria — no shop visit, no passport registration, no queue. Install it before you leave by scanning a QR code and keep your usual number for calls and SMS.',
        sections: [
          { h2: 'How it works', html: '<ol><li>Check your phone supports eSIM and is unlocked.</li><li>Buy an Algeria (or regional) data plan and install it before departure over Wi-Fi.</li><li>On arrival, switch mobile data to the eSIM line and turn data roaming on for that line only.</li></ol>' },
          { h2: 'eSIM or local SIM card?', html: '<p>Local operators Mobilis, Djezzy and Ooredoo sell very cheap data, but you need ID, a shop visit and sometimes activation time. An eSIM costs a little more per gigabyte but works instantly — ideal for short trips, business travel or booking a taxi on arrival.</p>' },
          { h2: 'How much data do I need?', html: '<p>For a week of maps, messaging and social media, 3–5 GB is usually enough. Frequent video calls or hotspotting need more. Regional plans covering North Africa or the Middle East help if you combine countries.</p><p>More tips in our <a href="/blog/esim-algeria-guide-2026/">guide to staying connected in Algeria</a>.</p>' },
        ],
        faq: [
          { q: 'Is my phone eSIM compatible?', a: 'Most iPhones since the XS and many recent Android phones (Samsung Galaxy S20 and later, Google Pixel) support eSIM. Look for “Add eSIM” in your settings.' },
          { q: 'Can I keep my usual number?', a: 'Yes. The data eSIM runs alongside your main SIM; turn off roaming on the main line to avoid charges.' },
          { q: 'Does WhatsApp work in Algeria?', a: 'Yes, WhatsApp, Messenger and social networks work normally with a data connection.' },
        ],
      },
      ar: {
        title: 'شريحة eSIM للجزائر: إنترنت فور الوصول (دليل 2026)',
        description: 'أي شريحة eSIM للجزائر؟ طريقة العمل وتوافق الهاتف وباقات الإنترنت ومقارنة مع الشريحة المحلية.',
        h1: 'شريحة eSIM للجزائر',
        lead: 'تمنحك شريحة eSIM الإنترنت فور نزولك من الطائرة دون الحاجة إلى متجر أو تسجيل بجواز السفر. تُثبَّت قبل السفر بمسح رمز QR.',
        sections: [
          { h2: 'كيف تعمل؟', html: '<ol><li>تأكد أن هاتفك يدعم eSIM وغير مقفل.</li><li>اشترِ باقة إنترنت للجزائر وثبّتها قبل السفر.</li><li>فعّل خط eSIM للبيانات عند الوصول.</li></ol>' },
          { h2: 'eSIM أم شريحة محلية؟', html: '<p>شرائح موبيليس وجازي وأوريدو رخيصة لكنها تتطلب وثيقة هوية وزيارة متجر، بينما تعمل eSIM فوراً.</p>' },
        ],
        faq: [{ q: 'هل أحتفظ برقمي المعتاد؟', a: 'نعم، تعمل eSIM للبيانات بالتوازي مع شريحتك الأساسية.' }],
      },
    },
  },
  /* ───────────── ASSURANCE ───────────── */
  {
    key: 'insurance',
    programs: ['ekta'],
    content: {
      fr: {
        title: 'Assurance voyage Algérie : visa, santé, rapatriement',
        description: "Assurance voyage pour l'Algérie : ce qu'elle doit couvrir, attestation pour la demande de visa, frais médicaux et rapatriement.",
        h1: 'Assurance voyage pour l\'Algérie',
        lead: "Les frais médicaux en clinique privée et un éventuel rapatriement peuvent coûter très cher. Une assurance voyage couvre ces risques pour quelques euros par jour, et une attestation est souvent demandée dans le dossier de visa.",
        sections: [
          { h2: 'Ce que l\'assurance doit couvrir', html: "<ul><li>Frais médicaux et hospitalisation à l'étranger (plafond élevé).</li><li>Assistance et rapatriement sanitaire.</li><li>Responsabilité civile ; en option bagages et annulation.</li></ul>" },
          { h2: 'Assurance et visa', html: "<p>Pour une demande de visa, les consulats algériens demandent en général une attestation d'assurance couvrant toute la durée du séjour. Vérifiez la liste exacte des pièces auprès du centre de visa dont vous dépendez avant de souscrire.</p>" },
          { h2: 'Carte bancaire : suffisante ?', html: "<p>Les cartes haut de gamme incluent une assistance, à condition d'avoir payé le voyage avec la carte, et avec des plafonds parfois bas. Lisez la notice ; une assurance dédiée reste plus simple pour obtenir l'attestation.</p>" },
        ],
        faq: [{ q: 'L\'assurance voyage est-elle obligatoire pour l\'Algérie ?', a: "Elle n'est pas exigée à l'entrée pour tous, mais elle est généralement demandée pour le visa et fortement recommandée." }],
      },
      en: {
        title: 'Travel Insurance for Algeria: Visa Requirements, Health & Repatriation',
        description: 'Travel insurance for Algeria: what it must cover, the certificate requested for visa applications, medical costs, repatriation and what card cover really includes.',
        h1: 'Travel insurance for Algeria',
        lead: 'Private clinic bills and medical repatriation can be very expensive. Travel insurance covers them for a few euros a day — and an insurance certificate is usually part of the Algerian visa application.',
        sections: [
          { h2: 'What your policy should cover', html: '<ul><li>Medical and hospital costs abroad, with a high limit.</li><li>24/7 assistance and medical repatriation.</li><li>Personal liability; optional baggage and cancellation cover.</li></ul>' },
          { h2: 'Insurance and the Algeria visa', html: '<p>Algerian consulates generally ask for an insurance certificate covering your whole stay. Check the exact list for your consulate before buying. See our <a href="/algeria-visa/">Algeria visa guide</a>.</p>' },
          { h2: 'Is my credit card enough?', html: '<p>Premium cards include assistance if the trip was paid with the card, often with low limits. Read the terms; a dedicated policy makes the visa certificate simpler.</p>' },
        ],
        faq: [{ q: 'Is travel insurance mandatory for Algeria?', a: 'Not checked at entry for every traveller, but usually required for the visa and strongly recommended.' }],
      },
      ar: {
        title: 'تأمين السفر إلى الجزائر: التأشيرة والصحة والإعادة',
        description: 'تأمين السفر إلى الجزائر: ما يجب أن يغطيه، وشهادة التأمين لملف التأشيرة، والمصاريف الطبية.',
        h1: 'تأمين السفر إلى الجزائر',
        lead: 'قد تكون مصاريف العيادات الخاصة والإعادة الصحية مرتفعة جداً. يغطي تأمين السفر هذه المخاطر مقابل مبلغ بسيط يومياً، وغالباً ما يُطلب لملف التأشيرة.',
        sections: [{ h2: 'ما الذي يجب أن يغطيه؟', html: '<ul><li>المصاريف الطبية والاستشفاء بسقف مرتفع.</li><li>المساعدة والإعادة الصحية.</li><li>المسؤولية المدنية.</li></ul>' }],
        faq: [{ q: 'هل التأمين إلزامي؟', a: 'غالباً ما يُطلب في ملف التأشيرة، وهو موصى به بشدة.' }],
      },
    },
  },
  /* ───────────── INDEMNISATION ───────────── */
  {
    key: 'claim',
    programs: ['airhelp', 'compensair'],
    content: {
      fr: {
        title: "Vol retardé ou annulé France–Algérie : jusqu'à 250 € d'indemnisation",
        description: "Vol Paris–Alger, Marseille–Oran… retardé de plus de 3 h ou annulé ? Le règlement CE 261/2004 peut vous donner droit à une indemnisation. Vérifiez votre éligibilité.",
        h1: 'Indemnisation pour vol retardé ou annulé',
        lead: "Retards et annulations sont fréquents sur les lignes entre l'Europe et l'Algérie, surtout en été. Beaucoup de passagers ignorent qu'ils peuvent toucher une indemnisation forfaitaire, en plus du remboursement du billet.",
        sections: [
          { h2: 'Quels vols sont concernés ?', html: "<p>Le règlement européen CE 261/2004 s'applique :</p><ul><li><strong>à tous les vols au départ d'un aéroport de l'Union européenne</strong>, quelle que soit la compagnie (par exemple Paris→Alger avec Air Algérie) ;</li><li><strong>aux vols vers l'UE</strong> (par exemple Alger→Paris) <strong>uniquement s'ils sont opérés par une compagnie européenne</strong> (Transavia, ASL Airlines France…).</li></ul><p>Au départ du Royaume-Uni, la règle équivalente est UK261.</p>" },
          { h2: 'Combien peut-on toucher ?', html: "<p>Pour un vol de moins de 1 500 km (Marseille–Alger, Paris–Alger, Lyon–Oran…), l'indemnité est de <strong>250 € par passager</strong> en cas d'arrivée avec plus de 3 heures de retard, d'annulation tardive ou de refus d'embarquement. Elle passe à 400 € pour 1 500 à 3 500 km. Elle n'est pas due en cas de « circonstances extraordinaires » (météo, grève du contrôle aérien…).</p>" },
          { h2: 'Faire la réclamation soi-même ou passer par un service ?', html: "<p>Vous pouvez écrire directement à la compagnie, mais les refus et absences de réponse sont fréquents. Les services spécialisés gèrent toute la procédure, y compris judiciaire, et ne prennent une commission qu'en cas de succès. En France, une réclamation reste possible plusieurs années après le vol : pensez à vos anciens voyages.</p>" },
        ],
        faq: [
          { q: 'Mon vol Alger–Paris avec Air Algérie a eu 5 h de retard. Ai-je droit à une indemnité ?', a: "Non au titre du règlement européen : un vol au départ de l'Algérie opéré par une compagnie non européenne n'est pas couvert. Le vol Paris→Alger de la même compagnie, lui, l'est." },
          { q: 'Une famille de 4 peut-elle toucher 4 indemnités ?', a: 'Oui, l\'indemnité est due par passager, enfants compris (hors bébés voyageant gratuitement).' },
        ],
      },
      en: {
        title: 'Flight to Algeria Delayed or Cancelled? Claim up to €600 (EU261 & UK261)',
        description: 'Delayed or cancelled flight between Europe and Algeria? EU261 and UK261 may give you up to €600 per passenger. Which flights are covered and how to claim.',
        h1: 'Flight delay compensation: Europe–Algeria',
        lead: 'Delays and cancellations are frequent on routes between Europe and Algeria, especially in summer. Many passengers do not know they can claim fixed compensation on top of a refund.',
        sections: [
          { h2: 'Which flights are covered?', html: '<ul><li><strong>All flights departing an EU (or Swiss, Norwegian, Icelandic) airport</strong>, whatever the airline — e.g. Paris→Algiers with Air Algérie.</li><li><strong>Flights to the EU</strong> (e.g. Algiers→Paris) <strong>only if operated by an EU airline</strong>.</li><li>Departures from the UK fall under <strong>UK261</strong>, with equivalent rules in pounds.</li></ul>' },
          { h2: 'How much can you get?', html: '<table><thead><tr><th>Distance</th><th>EU261</th><th>UK261</th></tr></thead><tbody><tr><td>Up to 1,500 km (e.g. Marseille–Algiers, Paris–Algiers)</td><td>€250</td><td>£220</td></tr><tr><td>1,500–3,500 km (e.g. London–Algiers, Lille–Algiers)</td><td>€400</td><td>£350</td></tr><tr><td>Over 3,500 km</td><td>€600</td><td>£520</td></tr></tbody></table><p>Compensation applies when you arrive 3+ hours late, for late cancellations and denied boarding — but not for extraordinary circumstances such as severe weather or air traffic control strikes.</p>' },
          { h2: 'Claim yourself or use a service?', html: '<p>You can write to the airline, but refusals and silence are common. Claim services handle the whole process, including court action, and only charge a fee if you win. Claims are possible several years after the flight in many countries.</p>' },
        ],
        faq: [
          { q: 'My Algiers–Paris flight with Air Algérie was 5 hours late. Can I claim?', a: 'Not under EU261: departures from Algeria on a non-EU airline are not covered. The Paris–Algiers flight of the same airline is.' },
          { q: 'Can a family of four claim four times?', a: 'Yes, compensation is per passenger, including children (except infants travelling free).' },
        ],
      },
      ar: {
        title: 'رحلة متأخرة أو ملغاة بين أوروبا والجزائر: تعويض حتى 250 يورو',
        description: 'هل تأخرت رحلتك إلى الجزائر أكثر من 3 ساعات أو أُلغيت؟ قد يمنحك القانون الأوروبي 261 حق التعويض.',
        h1: 'التعويض عن تأخر الرحلات أو إلغائها',
        lead: 'التأخيرات متكررة على الخطوط بين أوروبا والجزائر خاصة في الصيف، ويجهل كثير من المسافرين حقهم في تعويض ثابت.',
        sections: [
          { h2: 'ما الرحلات المعنية؟', html: '<ul><li>كل الرحلات المغادرة من مطار أوروبي مهما كانت الشركة.</li><li>الرحلات نحو أوروبا فقط إذا كانت الشركة أوروبية.</li></ul>' },
          { h2: 'كم يبلغ التعويض؟', html: '<p>250 يورو لكل مسافر للرحلات أقل من 1500 كم عند الوصول بتأخير يفوق 3 ساعات، و400 يورو بين 1500 و3500 كم.</p>' },
        ],
        faq: [{ q: 'هل يشمل التعويض الأطفال؟', a: 'نعم، يُستحق التعويض لكل مسافر بما في ذلك الأطفال.' }],
      },
    },
  },
  /* ───────────── ACTIVITÉS ───────────── */
  {
    key: 'activities',
    programs: ['getyourguide', 'tiqets', 'klook', 'gocity', 'wegotrip', 'kkday', 'radicalstorage'],
    content: {
      fr: {
        title: 'Activités et visites en Algérie : Sahara, sites romains, escales',
        description: 'Circuits dans le Sahara, Tipaza, Djemila, Timgad, visites guidées de la Casbah et activités lors de vos escales à Istanbul ou Dubaï.',
        h1: 'Activités, visites et excursions',
        lead: "L'Algérie possède sept sites inscrits au patrimoine mondial de l'UNESCO, du Tassili n'Ajjer aux ruines romaines de Timgad. L'offre de réservation en ligne est encore limitée sur place, mais elle est très riche lors des escales.",
        sections: [
          { h2: 'Les incontournables', html: "<ul><li><strong>Casbah d'Alger</strong> : à visiter avec un guide local.</li><li><strong>Tipaza, Djemila, Timgad</strong> : sites romains exceptionnels.</li><li><strong>Vallée du M'Zab (Ghardaïa)</strong> et <strong>Tassili n'Ajjer (Djanet)</strong> : à faire avec une agence agréée.</li></ul><p>Voir nos guides : <a href=\"/blog/ruines-romaines-algerie-guide-2026/\">ruines romaines</a> et <a href=\"/blog/sahara-algerien-aventure-2026/\">Sahara</a>.</p>" },
          { h2: 'Profiter d\'une escale', html: "<p>Beaucoup de vols vers l'Algérie passent par Istanbul, Dubaï, Doha ou Paris. Une escale longue permet une visite guidée, un musée ou une croisière : les billets coupe-file se réservent en ligne.</p>" },
        ],
        faq: [{ q: 'Peut-on visiter le Sahara algérien seul ?', a: "Dans le Grand Sud, l'encadrement par une agence locale agréée est en pratique indispensable." }],
      },
      en: {
        title: 'Things to Do in Algeria: Tours, Sahara Trips, Roman Sites & Stopovers',
        description: 'Tours and activities in Algeria: Sahara trips, Tipasa, Djemila and Timgad, guided walks in the Casbah of Algiers, and ideas for stopovers in Istanbul or Dubai.',
        h1: 'Tours and activities in Algeria',
        lead: 'Algeria has seven UNESCO World Heritage sites, from the rock art of Tassili n’Ajjer to the Roman city of Timgad. Online booking is still limited on the ground, but stopovers on the way are full of options.',
        sections: [
          { h2: 'Highlights', html: '<ul><li><strong>Casbah of Algiers</strong>: best visited with a local guide.</li><li><strong>Tipasa, Djemila, Timgad</strong>: outstanding Roman ruins — see our <a href="/blog/roman-ruins-algeria-guide-2026/">Roman ruins guide</a>.</li><li><strong>M’Zab Valley (Ghardaïa)</strong> and <strong>Tassili n’Ajjer (Djanet)</strong>: with a licensed agency — see our <a href="/blog/algerian-sahara-adventure-2026/">Sahara guide</a>.</li></ul>' },
          { h2: 'Make the most of a stopover', html: '<p>Many itineraries to Algeria connect in Istanbul, Dubai, Doha or Paris. A long layover is time enough for a guided tour, a museum or a cruise: skip-the-line tickets and city passes can be booked online.</p>' },
        ],
        faq: [{ q: 'Can I visit the Algerian Sahara independently?', a: 'In the deep south, a licensed local agency is in practice essential — and required for the visa on arrival scheme.' }],
      },
      ar: {
        title: 'الأنشطة والزيارات في الجزائر: الصحراء والآثار الرومانية',
        description: 'رحلات في الصحراء وتيبازة وجميلة وتيمقاد وزيارات القصبة وأنشطة أثناء التوقف في إسطنبول أو دبي.',
        h1: 'الأنشطة والزيارات',
        lead: 'تضم الجزائر سبعة مواقع مصنفة تراثاً عالمياً لدى اليونسكو، من الطاسيلي ناجر إلى آثار تيمقاد.',
        sections: [{ h2: 'أبرز المواقع', html: '<ul><li>قصبة الجزائر مع مرشد محلي.</li><li>تيبازة وجميلة وتيمقاد.</li><li>وادي ميزاب والطاسيلي مع وكالة معتمدة.</li></ul>' }],
        faq: [{ q: 'هل يمكن زيارة الصحراء دون وكالة؟', a: 'في الجنوب الكبير، المرافقة من وكالة محلية معتمدة ضرورية عملياً.' }],
      },
    },
  },
  /* ───────────── AFFAIRES ───────────── */
  {
    key: 'business',
    programs: ['aviasales', 'kiwitaxi', 'gettransfer', 'saily', 'airalo'],
    content: {
      fr: {
        title: "Voyage d'affaires en Algérie : vols, hôtels, transferts, visa (2026)",
        description: "Déplacement professionnel en Algérie ou depuis l'Algérie : visa d'affaires, vols, hôtels à Alger, Oran, Hassi Messaoud, chauffeurs et connexion.",
        h1: "Voyage d'affaires en Algérie",
        lead: "Énergie, BTP, industrie, import-export : l'Algérie génère de nombreux déplacements professionnels. Cette page rassemble tout ce qu'il faut pour un voyage d'affaires efficace, à l'arrivée comme au départ de l'Algérie.",
        sections: [
          { h2: 'Avant le départ', html: "<ul><li><strong>Visa d'affaires</strong> : demandé au consulat avec une lettre d'invitation de l'entreprise algérienne. Voir notre <a href=\"/blog/e-visa-algerie-tourisme-2026/\">guide du visa</a>.</li><li><strong>Billet modifiable</strong> : les agendas changent, un tarif flexible coûte souvent moins cher qu'un nouveau billet.</li><li><strong>Assurance</strong> : vérifiez la couverture de votre employeur.</li></ul>" },
          { h2: 'Vols et pôles d\'affaires', html: "<p>Alger concentre les sièges sociaux et les institutions ; Oran l'industrie et le port ; <strong>Hassi Messaoud (HME)</strong> et le Sud les activités pétrolières et gazières, desservies par vols intérieurs depuis Alger. Comparez sur notre <a href=\"/vols/\">page vols</a>. Pour les professionnels basés en Algérie, voir les lignes <a href=\"/vols/alger-paris/\">Alger–Paris</a>, <a href=\"/vols/alger-istanbul/\">Alger–Istanbul</a> et <a href=\"/vols/alger-dubai/\">Alger–Dubaï</a>.</p>" },
          { h2: 'Où loger ?', html: "<p>À Alger, Hydra et El Biar pour les ministères et ambassades, Bab Ezzouar pour l'aéroport et le centre des congrès : voir <a href=\"/hotels/alger/\">hôtels à Alger</a>. À Oran : centre et front de mer, voir <a href=\"/hotels/oran/\">hôtels à Oran</a>.</p>" },
          { h2: 'Sur place', html: "<ul><li><strong>Transfert réservé</strong> à l'arrivée et <strong>chauffeur à la journée</strong> pour enchaîner les rendez-vous.</li><li><strong>eSIM</strong> active dès l'atterrissage pour rester joignable.</li><li><strong>Week-end vendredi-samedi</strong> : planifiez les rendez-vous du dimanche au jeudi.</li><li>Demandez des factures au nom de la société.</li></ul><p>Notre article complet : <a href=\"/blog/voyage-affaires-algerie-2026/\">voyage d'affaires en Algérie</a>.</p>" },
        ],
        faq: [
          { q: "Quel est le meilleur quartier d'Alger pour un voyage d'affaires ?", a: "Hydra pour les institutions et ambassades, Bab Ezzouar pour la proximité de l'aéroport et du centre des congrès." },
          { q: 'Comment se déplacer entre deux rendez-vous à Alger ?', a: "Un chauffeur réservé à la journée est souvent plus efficace qu'une voiture de location, à cause de la circulation et du stationnement." },
        ],
      },
      en: {
        title: 'Business Travel to Algeria: Visa, Flights, Hotels & Transfers (2026)',
        description: 'Plan a business trip to Algeria: business visa, flights to Algiers, Oran and Hassi Messaoud, business hotels, drivers, connectivity and local working customs.',
        h1: 'Business travel to Algeria',
        lead: 'Energy, construction, infrastructure, industry and trade make Algeria a major business destination in Africa. Here is everything you need for an efficient trip, from the invitation letter to your driver on arrival.',
        sections: [
          { h2: 'Before you go', html: '<ul><li><strong>Business visa</strong>: apply at the consulate with an invitation letter from your Algerian partner. See our <a href="/algeria-visa/">Algeria visa guide</a>.</li><li><strong>Flexible fares</strong>: schedules change, and a changeable ticket often costs less than a new one.</li><li><strong>Insurance</strong>: check your employer’s cover.</li></ul>' },
          { h2: 'Business hubs and flights', html: '<p>Algiers hosts headquarters, ministries and embassies; Oran is the industrial and port hub of the west; <strong>Hassi Messaoud (HME)</strong> and the south concentrate oil and gas activity, reached by frequent domestic flights from Algiers. Compare <a href="/flights-to/algiers/">flights to Algiers</a>, <a href="/flights-to/oran/">Oran</a> and <a href="/flights-to/hassi-messaoud/">Hassi Messaoud</a>.</p>' },
          { h2: 'Where to stay', html: '<p>In Algiers, Hydra and El Biar are close to ministries and embassies, while Bab Ezzouar is next to the airport and the convention centre. See <a href="/hotels/algiers/">hotels in Algiers</a> and <a href="/hotels/oran/">hotels in Oran</a>.</p>' },
          { h2: 'On the ground', html: '<ul><li>Pre-booked <strong>airport transfer</strong> and a <strong>driver by the day</strong> to chain meetings.</li><li><strong>eSIM</strong> active on landing.</li><li>The <strong>weekend is Friday–Saturday</strong>: plan meetings Sunday to Thursday.</li><li>Carry enough cash; card acceptance is limited outside large hotels.</li></ul>' },
        ],
        faq: [
          { q: 'What is the best area to stay in Algiers for business?', a: 'Hydra for ministries and embassies; Bab Ezzouar for the airport and the convention centre.' },
          { q: 'How do I get around between meetings in Algiers?', a: 'A driver booked by the day is usually more efficient than a rental car, given traffic and parking.' },
        ],
      },
      ar: {
        title: 'سفر الأعمال في الجزائر: الطيران، الفنادق، النقل، التأشيرة (2026)',
        description: 'نظّم رحلة عمل إلى الجزائر أو منها: تأشيرة الأعمال، الرحلات، فنادق الأعمال في العاصمة ووهران وحاسي مسعود، السائقون والاتصال.',
        h1: 'سفر الأعمال في الجزائر',
        lead: 'الطاقة والبناء والصناعة والتجارة: تشهد الجزائر رحلات عمل كثيرة. هنا كل ما تحتاجه لرحلة عمل فعالة.',
        sections: [
          { h2: 'قبل السفر', html: '<ul><li>تأشيرة أعمال مع رسالة دعوة من الشركة الجزائرية.</li><li>اختر تذكرة قابلة للتعديل.</li></ul>' },
          { h2: 'أقطاب الأعمال', html: '<p>العاصمة للمقرات والمؤسسات، وهران للصناعة والميناء، حاسي مسعود (HME) للنفط والغاز عبر رحلات داخلية. اطلع على <a href="/ar/flights/">الرحلات</a> و<a href="/ar/hotels/algiers/">فنادق العاصمة</a>.</p>' },
          { h2: 'في عين المكان', html: '<ul><li>نقل محجوز مسبقاً وسائق باليوم.</li><li>شريحة eSIM تعمل فور الوصول.</li><li>عطلة نهاية الأسبوع الجمعة والسبت.</li></ul>' },
        ],
        faq: [{ q: 'ما أفضل حي في العاصمة لرحلات العمل؟', a: 'حيدرة للمؤسسات والسفارات، وباب الزوار قرب المطار ومركز المؤتمرات.' }],
      },
    },
  },
  /* ───────────── VISA ───────────── */
  {
    key: 'visa',
    programs: ['aviasales', 'airalo', 'saily'],
    content: {
      en: {
        title: 'Algeria Visa 2026: Requirements, Visa on Arrival & How to Apply',
        description: 'Do you need a visa for Algeria? Tourist and business visa requirements, documents, processing times, the Sahara visa on arrival and rules for dual nationals.',
        h1: 'Algeria visa: the complete 2026 guide',
        lead: 'Most foreign visitors need a visa to enter Algeria. Here is how it works for tourists, business travellers and dual nationals — and when a visa on arrival is possible. Rules change, so always confirm with the Algerian consulate that covers your place of residence.',
        sections: [
          { h2: 'Who needs a visa?', html: '<p>Citizens of most countries — including the EU, the UK, the USA, Canada and Australia — need a visa issued <strong>before departure</strong> by an Algerian consulate. A small number of nationalities, mainly from neighbouring and some African and Arab countries, are exempt. <strong>Dual nationals</strong> enter with their Algerian passport and need no visa.</p>' },
          { h2: 'Tourist visa: documents usually required', html: '<ul><li>Passport valid for at least 6 months after your stay, with blank pages.</li><li>Completed application form and recent passport photos.</li><li>Hotel booking or a certified accommodation certificate (<em>certificat d’hébergement</em>) from your host in Algeria.</li><li>Return flight reservation.</li><li>Travel insurance covering medical costs and repatriation.</li><li>Proof of means (bank statements or payslips), depending on the consulate.</li></ul><p>Processing usually takes from a few days to several weeks; apply well ahead of summer and holiday periods.</p>' },
          { h2: 'Business visa', html: '<p>Business travellers apply with the same documents plus an <strong>invitation letter</strong> from the Algerian company or institution, and a mission letter from their employer. See our <a href="/business-travel/">business travel guide</a> for hotels, transfers and practical tips.</p>' },
          { h2: 'Visa on arrival for Sahara tours', html: '<p>Since 2023, foreign tourists travelling to the deep south <strong>on a tour organised by a licensed Algerian travel agency</strong> can obtain a visa on arrival in a list of southern provinces. The agency handles the pre-approval; the visa fee is paid on arrival. This scheme does not cover independent trips to Algiers or the north. An electronic visa has also been announced: check official sources for its status.</p><p>Planning the desert? Read our <a href="/blog/algerian-sahara-adventure-2026/">Algerian Sahara guide</a>.</p>' },
          { h2: 'After you get your visa', html: '<ol><li>Book your flights — compare all routes on our <a href="/flights/">flights page</a> or the <a href="/deals/">latest deals</a>.</li><li>Get an <a href="/esim-algeria/">eSIM for Algeria</a> so you are connected on landing.</li><li>Pre-book an <a href="/airport-transfers/">airport transfer</a>, especially for late arrivals.</li><li>Bring enough cash in euros or dollars: the dinar is only available in Algeria.</li></ol>' },
        ],
        faq: [
          { q: 'Can I get an Algeria visa online?', a: 'In most cases you still apply through the consulate or its visa centre. An e-visa has been announced, starting with Sahara tourism; check official sources for availability.' },
          { q: 'Do dual nationals need a visa?', a: 'No. Dual nationals travel with their valid Algerian passport.' },
          { q: 'Is travel insurance mandatory for an Algeria visa?', a: 'It is usually part of the required documents and is strongly recommended anyway.' },
          { q: 'Can I get a visa on arrival at Algiers airport?', a: 'Only within the Sahara tourism scheme, for travellers on an organised tour with a licensed agency. Otherwise apply before travelling.' },
        ],
      },
      fr: {
        title: "Visa Algérie 2026 : conditions, visa à l'arrivée et démarches",
        description: "Faut-il un visa pour l'Algérie ? Visa touristique et d'affaires, documents, délais, visa à l'arrivée pour le Sahara et règles pour les binationaux.",
        h1: "Visa pour l'Algérie : le guide 2026",
        lead: "La plupart des visiteurs étrangers ont besoin d'un visa pour entrer en Algérie. Voici comment cela fonctionne pour les touristes, les voyageurs d'affaires et les binationaux, et quand le visa à l'arrivée est possible. Les règles évoluent : confirmez toujours auprès du consulat dont vous dépendez.",
        sections: [
          { h2: 'Qui a besoin d’un visa ?', html: "<p>Les ressortissants de la plupart des pays (Union européenne, Royaume-Uni, États-Unis, Canada…) doivent obtenir un visa <strong>avant le départ</strong> auprès d'un consulat algérien. Quelques nationalités en sont dispensées. Les <strong>binationaux</strong> entrent avec leur passeport algérien, sans visa.</p>" },
          { h2: 'Visa touristique : pièces habituelles', html: "<ul><li>Passeport valable au moins 6 mois après le séjour, avec des pages vierges.</li><li>Formulaire de demande et photos d'identité.</li><li>Réservation d'hôtel ou certificat d'hébergement légalisé.</li><li>Réservation de vol aller-retour.</li><li>Assurance voyage couvrant frais médicaux et rapatriement.</li><li>Justificatifs de ressources selon les consulats.</li></ul><p>Comptez de quelques jours à plusieurs semaines ; anticipez avant l'été.</p>" },
          { h2: "Visa d'affaires", html: "<p>Mêmes pièces, avec une <strong>lettre d'invitation</strong> de l'entreprise algérienne et un ordre de mission. Voir notre <a href=\"/fr/voyage-affaires/\">page voyage d'affaires</a>.</p>" },
          { h2: "Visa à l'arrivée pour le Sahara", html: "<p>Depuis 2023, les touristes étrangers qui voyagent dans le Grand Sud <strong>dans le cadre d'un circuit organisé par une agence agréée</strong> peuvent obtenir un visa à l'arrivée, dans une liste de wilayas du Sud. L'agence prépare les formalités ; les frais sont réglés à l'arrivée. Un visa électronique a aussi été annoncé : vérifiez son état sur les sources officielles. Voir notre <a href=\"/fr/blog/sahara-algerien-aventure-2026/\">guide du Sahara</a>.</p>" },
          { h2: 'Une fois le visa obtenu', html: "<ol><li>Réservez vos <a href=\"/fr/vols/\">vols</a> ou consultez les <a href=\"/fr/promos-vols/\">promos du jour</a>.</li><li>Installez une <a href=\"/fr/esim-algerie/\">eSIM Algérie</a>.</li><li>Réservez votre <a href=\"/fr/transferts-aeroport/\">transfert aéroport</a>.</li><li>Prévoyez des espèces : le dinar ne s'achète qu'en Algérie.</li></ol>" },
        ],
        faq: [
          { q: 'Peut-on demander le visa algérien en ligne ?', a: "Dans la plupart des cas, la demande passe encore par le consulat ou son centre de visas. Un e-visa a été annoncé, d'abord pour le tourisme saharien." },
          { q: 'Les binationaux ont-ils besoin d’un visa ?', a: 'Non, ils voyagent avec leur passeport algérien en cours de validité.' },
          { q: "Peut-on obtenir un visa à l'arrivée à Alger ?", a: "Uniquement dans le cadre du dispositif saharien, pour un circuit organisé par une agence agréée." },
        ],
      },
      ar: {
        title: 'تأشيرة الجزائر 2026: الشروط والتأشيرة عند الوصول وطريقة الطلب',
        description: 'هل تحتاج إلى تأشيرة للجزائر؟ تأشيرة السياحة والأعمال، الوثائق، المدة، التأشيرة عند الوصول للصحراء وقواعد مزدوجي الجنسية.',
        h1: 'تأشيرة الجزائر: الدليل الكامل 2026',
        lead: 'يحتاج معظم الزوار الأجانب إلى تأشيرة لدخول الجزائر. إليك كيف تعمل للسياح ورجال الأعمال ومزدوجي الجنسية، ومتى تكون التأشيرة عند الوصول ممكنة. تأكد دائماً من القنصلية المختصة.',
        sections: [
          { h2: 'من يحتاج إلى تأشيرة؟', html: '<p>يحتاج مواطنو معظم الدول (الاتحاد الأوروبي، بريطانيا، الولايات المتحدة، كندا…) إلى تأشيرة <strong>قبل السفر</strong> من قنصلية جزائرية. مزدوجو الجنسية يدخلون بجواز السفر الجزائري دون تأشيرة.</p>' },
          { h2: 'الوثائق المعتادة', html: '<ul><li>جواز سفر صالح لستة أشهر على الأقل.</li><li>استمارة الطلب وصور شخصية.</li><li>حجز فندق أو شهادة إيواء مصادق عليها.</li><li>حجز رحلة ذهاب وإياب.</li><li>تأمين سفر يغطي المصاريف الطبية والإعادة.</li></ul>' },
          { h2: 'التأشيرة عند الوصول للصحراء', html: '<p>منذ 2023 يمكن للسياح الأجانب ضمن رحلة تنظمها <strong>وكالة أسفار جزائرية معتمدة</strong> الحصول على تأشيرة عند الوصول في ولايات الجنوب المعنية. اطلع على <a href="/ar/blog/algerian-sahara-adventure-2026/">دليل الصحراء</a>.</p>' },
          { h2: 'بعد الحصول على التأشيرة', html: '<ol><li>احجز <a href="/ar/flights/">رحلتك</a> أو اطلع على <a href="/ar/deals/">العروض</a>.</li><li>ثبّت <a href="/ar/esim-algeria/">شريحة eSIM</a>.</li><li>احجز <a href="/ar/airport-transfers/">النقل من المطار</a>.</li></ol>' },
        ],
        faq: [
          { q: 'هل يحتاج مزدوجو الجنسية إلى تأشيرة؟', a: 'لا، يسافرون بجواز السفر الجزائري الساري.' },
          { q: 'هل يمكن الحصول على التأشيرة عند الوصول إلى مطار الجزائر؟', a: 'فقط ضمن نظام السياحة الصحراوية مع وكالة معتمدة.' },
        ],
      },
    },
  },
];
