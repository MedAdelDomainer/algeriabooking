import type { Locale } from './i18n';

export const PUBLISHER = 'Med Adel';
export const EMAIL = 'contact@algeriabooking.com'; // ⚠️ à confirmer

type T = Record<Locale, { title: string; description: string; h1: string; lead: string; html?: string }>;

export const PAGES: Record<string, T> = {
  home: {
    en: {
      title: 'Flights to Algeria, Hotels, Visa & Travel Guide | AlgeriaBooking',
      description: 'Compare cheap flights to Algeria from 30 cities, check visa rules and book hotels, airport transfers, car hire and eSIM. The complete Algeria travel platform.',
      h1: 'Travel to Algeria: Flights, Hotels, Visa & Everything You Need',
      lead: 'Search and compare flights to Algiers, Oran, Constantine and five more Algerian airports, then sort your visa, hotel, transfer, car hire and eSIM in one place — for tourists, business travellers and the Algerian diaspora.',
    },
    fr: {
      title: "Voyage en Algérie : vols, hôtels, visa et guide | AlgeriaBooking",
      description: "Comparez les vols vers l'Algérie depuis 30 villes, vérifiez les règles de visa et réservez hôtel, transfert, voiture et eSIM. La plateforme complète du voyage en Algérie.",
      h1: 'Voyager en Algérie : vols, hôtels, visa et tous les outils',
      lead: "Comparez les vols vers Alger, Oran, Constantine et cinq autres aéroports algériens, puis organisez visa, hôtel, transfert, voiture et eSIM au même endroit — pour les touristes, les voyageurs d'affaires et la diaspora.",
    },
    ar: {
      title: 'السفر إلى الجزائر: طيران، فنادق، تأشيرة ودليل | AlgeriaBooking',
      description: 'قارن الرحلات إلى الجزائر من 30 مدينة، واطلع على شروط التأشيرة، واحجز الفندق والنقل والسيارة وeSIM. منصة السفر الكاملة إلى الجزائر.',
      h1: 'سافر إلى الجزائر: رحلات، فنادق، تأشيرة وكل ما تحتاجه',
      lead: 'قارن الرحلات إلى الجزائر العاصمة ووهران وقسنطينة وخمسة مطارات أخرى، ثم نظّم التأشيرة والفندق والنقل والسيارة وeSIM في مكان واحد — للسياح ورجال الأعمال والجالية.',
    },
  },
  flights: {
    fr: {
      title: 'Vols pas chers vers l\'Algérie : comparer les billets d\'avion 2026',
      description: "Comparez les billets d'avion vers Alger, Oran, Constantine, Annaba et Tlemcen depuis la France, le Canada, le Royaume-Uni, Dubaï et Istanbul.",
      h1: 'Vols vers l\'Algérie',
      lead: "Le comparateur interroge des centaines de compagnies et d'agences en ligne pour afficher le prix le plus bas sur chaque date. Choisissez votre ligne ou lancez une recherche libre.",
      html: "<h2>Quand réserver un vol pour l'Algérie ?</h2><p>Les prix suivent le calendrier de la diaspora : ils montent fortement en <strong>juillet-août</strong>, pendant les <strong>vacances scolaires</strong>, pour l'<strong>Aïd</strong> et les fêtes de fin d'année. Pour ces périodes, réservez 3 à 4 mois à l'avance. Le reste de l'année, 4 à 8 semaines suffisent souvent, et les vols du mardi et du mercredi sont généralement les moins chers.</p><h2>5 astuces pour payer moins cher</h2><ol><li>Comparez <strong>les aéroports voisins</strong> : Orly et Roissy, Marseille et Montpellier, Lyon et Genève.</li><li>Soyez flexible de quelques jours : l'écart peut dépasser 100 €.</li><li>Comparez le <strong>prix total avec bagages</strong> : sur les lignes diaspora, la valise en soute change tout.</li><li>Pensez à <strong>arriver dans une autre ville</strong> (Oran au lieu d'Alger, Annaba au lieu de Constantine) puis à prendre le train.</li><li>Gardez vos cartes d'embarquement : un retard de plus de 3 h au départ de l'UE peut valoir <a href=\"/indemnisation-vol/\">250 € d'indemnisation</a>.</li></ol>",
    },
    en: {
      title: 'Cheap Flights to Algeria 2026: Compare Fares to Algiers, Oran & More',
      description: 'Compare cheap flights to Algiers, Oran, Constantine, Annaba, Tlemcen, Béjaïa, Sétif and Hassi Messaoud from Europe, North America, the Gulf and Asia.',
      h1: 'Flights to Algeria',
      lead: 'Choose your Algerian destination or your departure city: every route page shows the cheapest dates, airlines and flight times, refreshed daily.',
      html: '<h2>When to book</h2><p>Fares peak in July–August, school holidays, Eid and Christmas: book 3–4 months ahead for those. Otherwise 4–8 weeks is usually enough; Tuesday and Wednesday flights are often cheapest.</p><h2>Tips</h2><ol><li>Compare nearby airports.</li><li>Be flexible by a few days.</li><li>Compare total price including bags.</li><li>Keep boarding passes: a 3+ hour delay from the EU may be worth <a href="/en/flight-compensation/">€250</a>.</li></ol>',
    },
    ar: {
      title: 'تذاكر طيران رخيصة إلى الجزائر: قارن الأسعار 2026',
      description: 'قارن تذاكر الطيران إلى الجزائر العاصمة ووهران وقسنطينة وعنابة وتلمسان من فرنسا وكندا وبريطانيا ودبي وإسطنبول.',
      h1: 'رحلات الطيران إلى الجزائر',
      lead: 'يقارن محرك البحث مئات شركات الطيران والوكالات لعرض أقل سعر لكل تاريخ.',
      html: '<h2>متى تحجز؟</h2><p>ترتفع الأسعار في جويلية وأوت والعطل المدرسية والأعياد ونهاية السنة، فاحجز قبل 3 إلى 4 أشهر. في باقي السنة يكفي 4 إلى 8 أسابيع.</p><h2>نصائح</h2><ol><li>قارن المطارات القريبة.</li><li>كن مرناً ببضعة أيام.</li><li>قارن السعر الإجمالي مع الأمتعة.</li><li>احتفظ ببطاقة الصعود: تأخر 3 ساعات من أوروبا قد يمنحك <a href="/ar/flight-compensation/">250 يورو</a>.</li></ol>',
    },
  },
  hotels: {
    fr: {
      title: 'Hôtels en Algérie : où dormir à Alger, Oran, Constantine',
      description: 'Choisir son hôtel en Algérie : meilleurs quartiers à Alger, Oran, Constantine, Annaba et Tlemcen, conseils et comparaison des prix.',
      h1: 'Hôtels en Algérie',
      lead: "Choisissez d'abord le bon quartier, puis comparez les prix : un hôtel bien placé fait gagner beaucoup de temps dans des villes où la circulation est dense.",
      html: "<h2>Bon à savoir</h2><ul><li>Les grands hôtels sont souvent payables en devises ; les petits hôtels en dinars, parfois uniquement en espèces.</li><li>En été, les hôtels du littoral sont complets : réservez tôt.</li><li>Les ressortissants étrangers doivent présenter leur passeport à l'enregistrement.</li></ul>",
    },
    en: {
      title: 'Hotels in Algeria: where to stay in Algiers, Oran, Constantine',
      description: 'Choosing a hotel in Algeria: best areas in Algiers, Oran, Constantine, Annaba and Tlemcen, tips and price comparison.',
      h1: 'Hotels in Algeria',
      lead: 'Pick the right neighbourhood first, then compare prices — location saves a lot of time in busy cities.',
    },
    ar: {
      title: 'الفنادق في الجزائر: أين تقيم في العاصمة ووهران وقسنطينة',
      description: 'اختيار الفندق في الجزائر: أفضل الأحياء في العاصمة ووهران وقسنطينة وعنابة وتلمسان مع نصائح ومقارنة الأسعار.',
      h1: 'الفنادق في الجزائر',
      lead: 'اختر الحي المناسب أولاً ثم قارن الأسعار، فالموقع الجيد يوفر الكثير من الوقت.',
    },
  },
  blog: {
    fr: { title: 'Guides et conseils pour voyager en Algérie', description: 'Tous nos guides : villes, Sahara, visa, change, eSIM, vols pas chers et voyage en famille en Algérie.', h1: 'Guides & blog', lead: 'Conseils pratiques, guides de villes et astuces pour voyager en Algérie.' },
    en: { title: 'Algeria travel guides and tips', description: 'All our guides: cities, Sahara, visa, money, eSIM and cheap flights to Algeria.', h1: 'Guides & blog', lead: 'Practical advice and city guides for travelling in Algeria.' },
    ar: { title: 'أدلة ونصائح السفر إلى الجزائر', description: 'كل أدلتنا: المدن، الصحراء، التأشيرة، الصرف، eSIM والرحلات الرخيصة.', h1: 'أدلة ومقالات', lead: 'نصائح عملية وأدلة المدن للسفر في الجزائر.' },
  },
  about: {
    fr: { title: 'À propos d\'AlgeriaBooking', description: "Qui sommes-nous ? AlgeriaBooking est un comparateur indépendant dédié aux voyages en Algérie.", h1: 'À propos', lead: "AlgeriaBooking aide la diaspora et les voyageurs à préparer un séjour en Algérie : comparer, comprendre, réserver au bon endroit.",
      html: "<p>Le site est édité par " + 'Med Adel' + ", qui connaît de l'intérieur les voyages entre l'Europe et l'Algérie. Nous ne vendons rien directement : nous comparons les offres de partenaires reconnus et publions des guides pratiques, mis à jour régulièrement.</p><h2>Notre méthode</h2><ul><li>Des informations vérifiées et datées.</li><li>Aucune réservation ni paiement sur notre site : tout se fait chez le partenaire.</li><li>Une transparence totale sur notre <a href=\"/partenaires/\">modèle économique</a>.</li></ul>" },
    en: { title: 'About AlgeriaBooking', description: 'AlgeriaBooking is an independent comparison site for travel to Algeria.', h1: 'About', lead: 'We help travellers and the diaspora plan trips to Algeria: compare, understand, book in the right place.', html: '<p>We do not sell anything directly: we compare offers from trusted partners and publish practical guides. Read about our <a href="/partners/">business model</a>.</p>' },
    ar: { title: 'من نحن', description: 'AlgeriaBooking موقع مستقل لمقارنة خدمات السفر إلى الجزائر.', h1: 'من نحن', lead: 'نساعد المسافرين والجالية على التحضير لرحلاتهم إلى الجزائر: المقارنة والفهم والحجز في المكان المناسب.', html: '<p>لا نبيع أي شيء مباشرة، بل نقارن عروض شركاء موثوقين وننشر أدلة عملية. تعرّف على <a href="/ar/partners/">نموذجنا الاقتصادي</a>.</p>' },
  },
  contact: {
    fr: { title: 'Nous contacter', description: "Contacter l'équipe AlgeriaBooking : question, correction d'un guide ou proposition de partenariat.", h1: 'Contact', lead: "Une question, une correction, un partenariat ? Écrivez-nous. Attention : nous ne gérons pas les réservations, contactez directement le partenaire chez qui vous avez réservé." },
    en: { title: 'Contact us', description: 'Contact the AlgeriaBooking team: questions, corrections to a guide or partnership proposals.', h1: 'Contact', lead: 'Questions, corrections or partnerships? Write to us. We do not handle bookings: contact the partner you booked with.' },
    ar: { title: 'اتصل بنا', description: 'تواصل مع فريق AlgeriaBooking.', h1: 'اتصل بنا', lead: 'سؤال أو تصحيح أو شراكة؟ راسلنا. لا ندير الحجوزات، يرجى التواصل مع الشريك الذي حجزت لديه.' },
  },
  partners: {
    fr: { title: 'Nos partenaires et notre transparence', description: 'Comment AlgeriaBooking est financé : liens partenaires, commissions, indépendance éditoriale.', h1: 'Partenaires & transparence', lead: "AlgeriaBooking est gratuit pour vous. Il est financé par des commissions versées par nos partenaires lorsqu'un visiteur réserve après avoir cliqué sur l'un de nos liens.",
      html: "<h2>Ce que cela change pour vous</h2><p>Rien sur le prix : vous payez exactement le même tarif que sur le site du partenaire. Les liens partenaires sont identifiés (attribut <code>rel=\"sponsored\"</code>) et gérés via la plateforme d'affiliation Travelpayouts.</p><h2>Indépendance</h2><p>Nos guides ne sont pas rédigés par les partenaires. Quand une offre est moins intéressante, nous le disons.</p><h2>Nos partenaires</h2><p>Comparateurs de vols, loueurs de voitures, services de transfert, eSIM, assurance voyage, services d'indemnisation et billetteries d'activités.</p>" },
    en: { title: 'Partners & disclosure', description: 'How AlgeriaBooking is funded: partner links and editorial independence.', h1: 'Partners & disclosure', lead: 'AlgeriaBooking is free for you. We earn commissions from partners when visitors book after clicking our links, at no extra cost to you.' },
    ar: { title: 'الشركاء والشفافية', description: 'كيف يُموَّل AlgeriaBooking: روابط الشركاء والاستقلالية التحريرية.', h1: 'الشركاء والشفافية', lead: 'الموقع مجاني لك، ويُموَّل بعمولات يدفعها الشركاء عندما يحجز الزائر عبر روابطنا دون أي تكلفة إضافية عليه.' },
  },
  legal: {
    fr: { title: 'Mentions légales', description: 'Mentions légales du site AlgeriaBooking.', h1: 'Mentions légales', lead: '',
      html: "<p><strong>Éditeur :</strong> Med Adel — contact : <a href=\"/contact/\">formulaire de contact</a>.</p><p><strong>Hébergement :</strong> GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.</p><p><strong>Responsabilité :</strong> les prix et disponibilités affichés par les partenaires sont donnés à titre indicatif et peuvent évoluer. Les réservations sont soumises aux conditions générales de chaque partenaire.</p>" },
    en: { title: 'Legal notice', description: 'Legal notice of AlgeriaBooking.', h1: 'Legal notice', lead: '', html: '<p><strong>Publisher:</strong> Med Adel. <strong>Hosting:</strong> GitHub Pages — GitHub, Inc., San Francisco, USA. Prices shown by partners are indicative; bookings are subject to each partner’s terms.</p>' },
    ar: { title: 'الإشعار القانوني', description: 'الإشعار القانوني لموقع AlgeriaBooking.', h1: 'الإشعار القانوني', lead: '', html: '<p><strong>الناشر:</strong> Med Adel. <strong>الاستضافة:</strong> GitHub Pages — GitHub, Inc.، سان فرانسيسكو، الولايات المتحدة. الأسعار المعروضة إرشادية والحجوزات خاضعة لشروط كل شريك.</p>' },
  },
  privacy: {
    fr: { title: 'Politique de confidentialité', description: 'Données personnelles et cookies sur AlgeriaBooking.', h1: 'Confidentialité', lead: '',
      html: "<p>AlgeriaBooking ne crée pas de compte utilisateur et ne collecte aucune donnée de paiement. Les messages envoyés via le formulaire de contact servent uniquement à vous répondre.</p><p>Lorsque vous cliquez sur un lien partenaire, le partenaire et la plateforme Travelpayouts peuvent déposer des cookies afin d'attribuer une éventuelle réservation. Les outils de mesure d'audience éventuellement utilisés sont paramétrés pour limiter la collecte.</p><p>Pour toute demande (accès, suppression), utilisez la <a href=\"/contact/\">page contact</a>.</p>" },
    en: { title: 'Privacy policy', description: 'Personal data and cookies on AlgeriaBooking.', h1: 'Privacy', lead: '', html: '<p>We do not create user accounts or collect payment data. Partners and Travelpayouts may set cookies when you click a partner link, to attribute bookings. Contact us for any request.</p>' },
    ar: { title: 'سياسة الخصوصية', description: 'البيانات الشخصية وملفات تعريف الارتباط.', h1: 'الخصوصية', lead: '', html: '<p>لا ننشئ حسابات مستخدمين ولا نجمع بيانات الدفع. قد يضع الشركاء وTravelpayouts ملفات تعريف الارتباط عند النقر على روابطهم لاحتساب الحجوزات.</p>' },
  },
};
