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
        title: 'Car rental in Algeria: compare prices (2026)',
        description: 'Rent a car in Algiers, Oran, Constantine or at the airport. Compare rental companies, insurance and deposits before you book.',
        h1: 'Car rental in Algeria',
        lead: 'A rental car is often the easiest way to get around Algeria outside the capital. Compare providers online to avoid surprises at the desk.',
        sections: [
          { h2: 'Where to rent', html: '<p>Rental desks operate at Algiers, Oran, Constantine, Annaba and Tlemcen airports and downtown. Check one-way fees between cities.</p>' },
          { h2: 'Usual requirements', html: '<ul><li>Minimum age usually 21–25.</li><li>Deposit blocked on a credit card in the driver’s name.</li><li>An international driving permit is recommended.</li></ul>' },
          { h2: 'Driving tips', html: '<p>Drive on the right. Police checkpoints are common: keep your contract, licence and passport handy. Avoid night driving on minor roads. See also <a href="/en/flights/">flights to Algeria</a>.</p>' },
        ],
        faq: [
          { q: 'Do I need a credit card?', a: 'Yes, in most cases the deposit is held on a credit card in the main driver’s name.' },
          { q: 'Can I drive to the Sahara?', a: 'Many contracts forbid off-road tracks. For the deep south, a guided tour with a driver is safer.' },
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
        title: 'Airport transfers in Algeria: Algiers, Oran, Constantine',
        description: 'Book a private driver from Algiers, Oran, Constantine or Annaba airport: fixed price and meet & greet.',
        h1: 'Airport transfers in Algeria',
        lead: 'A pre-booked transfer avoids haggling with taxis, especially for late arrivals or families with luggage.',
        sections: [
          { h2: 'Why pre-book?', html: '<ul><li>Fixed price.</li><li>The driver tracks your flight.</li><li>Vehicle sized to your group.</li></ul>' },
          { h2: 'Airports', html: '<p>Algiers (ALG), Oran (ORN), Constantine (CZL), Annaba (AAE), Tlemcen (TLM) and more. See our <a href="/en/hotels/algiers/">Algiers hotel guide</a>.</p>' },
        ],
        faq: [{ q: 'How long from Algiers airport to downtown?', a: 'About 30–45 minutes by car depending on traffic.' }],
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
        title: 'eSIM for Algeria: mobile data from landing (2026 guide)',
        description: 'Which eSIM for Algeria? How it works, phone compatibility, data plans, Airalo vs Yesim vs local SIM.',
        h1: 'eSIM for Algeria',
        lead: 'An eSIM gives you data as soon as you land, with no shop visit or passport registration. Install it before you leave by scanning a QR code.',
        sections: [
          { h2: 'How it works', html: '<ol><li>Check your phone is eSIM-compatible and unlocked.</li><li>Buy an Algeria data plan and install it before departure.</li><li>Turn on the eSIM line for data on arrival.</li></ol>' },
          { h2: 'eSIM or local SIM?', html: '<p>Local operators (Mobilis, Djezzy, Ooredoo) are cheap but require ID and a shop visit. An eSIM costs a bit more per GB but works instantly.</p>' },
        ],
        faq: [{ q: 'Can I keep my number?', a: 'Yes, the data eSIM runs alongside your main SIM. Turn off roaming on the main line.' }],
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
        title: 'Travel insurance for Algeria: visa, health, repatriation',
        description: 'Travel insurance for Algeria: what it should cover, certificate for visa applications, medical costs and repatriation.',
        h1: 'Travel insurance for Algeria',
        lead: 'Private clinic bills and repatriation can be very expensive. Travel insurance covers these for a few euros a day and is often requested for visa applications.',
        sections: [{ h2: 'What to look for', html: '<ul><li>High medical expense limits.</li><li>Assistance and repatriation.</li><li>Liability; optional baggage and cancellation cover.</li></ul>' }],
        faq: [{ q: 'Is travel insurance mandatory?', a: 'Not for every traveller at entry, but it is usually requested for visas and strongly recommended.' }],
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
        title: 'Delayed or cancelled Europe–Algeria flight: claim up to €250',
        description: 'Flight to Algeria delayed over 3 hours or cancelled? EU261 may entitle you to compensation. Check eligibility.',
        h1: 'Compensation for delayed or cancelled flights',
        lead: 'Delays are frequent between Europe and Algeria, especially in summer. Many passengers do not know they can claim fixed compensation.',
        sections: [
          { h2: 'Which flights?', html: '<ul><li>All flights departing the EU, whatever the airline.</li><li>Flights to the EU only if operated by an EU airline.</li><li>UK departures: UK261.</li></ul>' },
          { h2: 'How much?', html: '<p>€250 per passenger for flights under 1,500 km (e.g. Paris–Algiers) when arriving 3+ hours late, €400 for 1,500–3,500 km. Not due for extraordinary circumstances.</p>' },
        ],
        faq: [{ q: 'My Algiers–Paris Air Algérie flight was 5 hours late. Can I claim?', a: 'Not under EU261: departures from Algeria on a non-EU airline are not covered.' }],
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
        title: 'Tours and activities in Algeria: Sahara, Roman sites, stopovers',
        description: 'Sahara tours, Tipasa, Djemila, Timgad, guided Casbah walks and activities during stopovers in Istanbul or Dubai.',
        h1: 'Tours and activities',
        lead: 'Algeria has seven UNESCO World Heritage sites. Online booking is still limited locally but rich during stopovers.',
        sections: [{ h2: 'Highlights', html: '<ul><li>Casbah of Algiers with a local guide.</li><li>Tipasa, Djemila, Timgad Roman ruins.</li><li>M’Zab valley and Tassili n’Ajjer with a licensed agency.</li></ul>' }],
        faq: [{ q: 'Can I visit the Sahara on my own?', a: 'In the deep south, a licensed local agency is in practice essential.' }],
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
        title: 'Business travel in Algeria: flights, hotels, transfers, visa (2026)',
        description: 'Plan a business trip to or from Algeria: business visa, flights, business hotels in Algiers, Oran and Hassi Messaoud, drivers and connectivity.',
        h1: 'Business travel in Algeria',
        lead: 'Energy, construction, industry, trade: Algeria generates many business trips. Everything you need for an efficient trip, inbound or outbound.',
        sections: [
          { h2: 'Before you go', html: '<ul><li>Business visa with an invitation letter from the Algerian company.</li><li>Choose a changeable fare.</li></ul>' },
          { h2: 'Business hubs', html: '<p>Algiers for headquarters and institutions, Oran for industry and port activity, Hassi Messaoud (HME) for oil and gas via domestic flights. See <a href="/en/flights/">flights</a> and <a href="/en/hotels/algiers/">hotels in Algiers</a>.</p>' },
          { h2: 'On the ground', html: '<ul><li>Pre-booked transfer and a driver by the day.</li><li>eSIM active on landing.</li><li>The weekend is Friday–Saturday.</li></ul>' },
        ],
        faq: [{ q: 'Best area in Algiers for business?', a: 'Hydra for institutions and embassies; Bab Ezzouar near the airport and convention centre.' }],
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
];
