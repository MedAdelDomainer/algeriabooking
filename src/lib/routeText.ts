import type { Locale } from '../data/i18n';
import { PATHS } from '../data/i18n';
import { compensation, estMinutes, type Route } from '../data/places';
import { type RouteData, eur, hm, monthName, airlineName } from './prices';

const list = (a: string[], l: Locale) => a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} ${{ en: 'and', fr: 'et', ar: 'و' }[l]} ${a[a.length - 1]}`;

export function routeText(r: Route, data: RouteData, l: Locale) {
  const o = r.o.name[l], d = r.d.name[l];
  const min = data.minPrice ? eur(data.minPrice, l) : null;
  const ft = data.directMinutes ? hm(data.directMinutes, l) : hm(estMinutes(r.km), l);
  const direct = data.directAirlines.map(airlineName);
  const months = data.months.filter((m) => m.price);
  const best = months.length ? months.reduce((a, b) => (b.price < a.price ? b : a)) : null;
  const c0 = compensation(r);
  const comp = c0 && l === 'en' && c0.endsWith(' €') ? '€' + c0.replace(' €', '') : c0;
  const km = r.km.toLocaleString(l === 'fr' ? 'fr-FR' : 'en-GB');

  const title = {
    en: `Cheap Flights from ${o} to ${d}${min ? ` from ${min}` : ''} – ${r.o.code} to ${r.d.code}`,
    fr: `Vols ${o} – ${d} pas chers${min ? ` dès ${min}` : ''} (${r.o.code}-${r.d.code})`,
    ar: `رحلات رخيصة من ${o} إلى ${d}${min ? ` ابتداءً من ${min}` : ''}`,
  }[l];
  const description = {
    en: `Compare cheap flights from ${o} to ${d} (${r.o.code}–${r.d.code})${min ? `, fares found from ${min}` : ''}. Flight time ${ft}${direct.length ? ', direct flights available' : ''}. Cheapest dates, airlines and travel tips.`,
    fr: `Comparez les vols ${o}–${d} (${r.o.code}–${r.d.code})${min ? `, billets trouvés dès ${min}` : ''}. Durée ${ft}${direct.length ? ', vols directs' : ''}. Dates les moins chères, compagnies et conseils.`,
    ar: `قارن الرحلات من ${o} إلى ${d} (${r.o.code}–${r.d.code})${min ? `، أسعار ابتداءً من ${min}` : ''}. مدة الرحلة ${ft}. أرخص التواريخ وشركات الطيران ونصائح السفر.`,
  }[l];
  const h1 = { en: `Cheap flights from ${o} to ${d}`, fr: `Vols ${o} – ${d} pas chers`, ar: `رحلات رخيصة من ${o} إلى ${d}` }[l];
  const lead = {
    en: `Compare fares from ${o} to ${d}${r.out ? '' : ', Algeria'}${min ? ` — recently found from ${min}` : ''}. We search hundreds of airlines and travel agents so you can book the cheapest ticket directly with the provider.`,
    fr: `Comparez les billets ${o}–${d}${min ? ` — trouvés récemment dès ${min}` : ''}. Nous interrogeons des centaines de compagnies et d'agences pour vous permettre de réserver le billet le moins cher directement chez le vendeur.`,
    ar: `قارن أسعار التذاكر من ${o} إلى ${d}${min ? ` — وُجدت مؤخراً ابتداءً من ${min}` : ''}. نبحث لدى مئات شركات الطيران والوكالات لتحجز أرخص تذكرة مباشرة لدى البائع.`,
  }[l];

  const M: Record<string, Record<Locale, string>> = {
    fr: {
      en: `${o} is home to one of Europe’s largest Algerian communities, so demand on this route peaks in July–August, during French school holidays and around Eid. Book three to four months ahead for those dates, and compare all ${o} airports: the price gap is often significant.`,
      fr: `${o} compte l'une des plus grandes communautés algériennes d'Europe : la demande culmine en juillet-août, pendant les vacances scolaires et autour de l'Aïd. Réservez trois à quatre mois à l'avance pour ces périodes et comparez tous les aéroports de ${o}.`,
      ar: `تضم ${o} واحدة من أكبر الجاليات الجزائرية في أوروبا، لذا يبلغ الطلب ذروته في جويلية وأوت والعطل المدرسية والأعياد. احجز قبل ثلاثة إلى أربعة أشهر لهذه الفترات.`,
    },
    eu: {
      en: `From ${o}, ${d} is a short to medium-haul flight. Fares are lowest outside summer and school holidays, and midweek departures usually save money. Tourists and business travellers will find ${d} easy to combine with the rest of Algeria via domestic flights.`,
      fr: `Depuis ${o}, ${d} est à quelques heures de vol. Les prix sont plus bas hors été et vacances scolaires, et les départs en semaine sont souvent moins chers.`,
      ar: `من ${o}، ${d} على بعد ساعات قليلة بالطائرة. الأسعار أقل خارج الصيف والعطل المدرسية، والرحلات في منتصف الأسبوع غالباً أرخص.`,
    },
    na: {
      en: `From ${o}, many itineraries to ${d} connect in Europe or Istanbul. Compare direct and one-stop options: a well-timed connection on a single ticket can save hundreds of dollars, especially in peak season.`,
      fr: `Depuis ${o}, beaucoup d'itinéraires vers ${d} passent par l'Europe ou Istanbul. Comparez vols directs et avec escale : une bonne correspondance sur un billet unique peut faire économiser beaucoup.`,
      ar: `من ${o}، تمر رحلات كثيرة إلى ${d} عبر أوروبا أو إسطنبول. قارن بين المباشر والتوقف، فقد توفر الرحلة بتوقف واحد مبالغ كبيرة.`,
    },
    me: {
      en: `From ${o}, ${d} is reached non-stop on some days or through hubs such as Istanbul or Doha. Flights fill up around Ramadan, Eid and the summer holidays, so book early for those dates.`,
      fr: `Depuis ${o}, ${d} est accessible en direct certains jours ou via des hubs comme Istanbul ou Doha. Les vols se remplissent autour du Ramadan, de l'Aïd et des vacances d'été.`,
      ar: `من ${o} يمكن الوصول إلى ${d} مباشرة في بعض الأيام أو عبر إسطنبول أو الدوحة. تمتلئ الرحلات في رمضان والأعياد وعطلة الصيف.`,
    },
    tm: {
      en: `${o} is one of the closest gateways to ${d}. Short flight times make it ideal for a city break, a business trip or a connection from further afield.`,
      fr: `${o} est l'une des portes d'entrée les plus proches de ${d}. Le vol court est idéal pour un court séjour, un voyage d'affaires ou une correspondance.`,
      ar: `${o} من أقرب البوابات إلى ${d}، والرحلة القصيرة مثالية لزيارة قصيرة أو رحلة عمل أو عبور.`,
    },
    as: {
      en: `Business travel between ${o} and Algeria keeps growing, driven by construction, energy and trade. Most itineraries connect through Istanbul, Doha, Dubai or Europe; compare total travel time as well as price.`,
      fr: `Les voyages d'affaires entre ${o} et l'Algérie se développent (BTP, énergie, commerce). La plupart des itinéraires passent par Istanbul, Doha, Dubaï ou l'Europe : comparez aussi la durée totale.`,
      ar: `تتزايد رحلات الأعمال بين ${o} والجزائر في البناء والطاقة والتجارة. تمر أغلب الرحلات عبر إسطنبول أو الدوحة أو دبي أو أوروبا.`,
    },
  };
  const marketPara = r.out ? '' : M[r.o.market][l];

  const visaHref = PATHS.visa[l];
  const faq: { q: string; a: string }[] = [
    {
      q: { en: `How long is the flight from ${o} to ${d}?`, fr: `Combien de temps dure le vol ${o}–${d} ?`, ar: `كم تستغرق الرحلة من ${o} إلى ${d}؟` }[l],
      a: {
        en: `${data.directMinutes ? `A direct flight takes about ${ft}.` : `On a direct flight, expect about ${ft}.`} The distance is roughly ${km} km; itineraries with a connection take longer.`,
        fr: `${data.directMinutes ? `Un vol direct dure environ ${ft}.` : `Comptez environ ${ft} en vol direct.`} La distance est d'environ ${km} km ; avec escale, le trajet est plus long.`,
        ar: `تستغرق الرحلة المباشرة حوالي ${ft}، والمسافة نحو ${km} كم.`,
      }[l],
    },
    {
      q: { en: `Are there direct flights from ${o} to ${d}?`, fr: `Existe-t-il des vols directs ${o}–${d} ?`, ar: `هل توجد رحلات مباشرة من ${o} إلى ${d}؟` }[l],
      a: direct.length
        ? { en: `Yes. Recent searches found non-stop fares sold by ${list(direct, l)}. Schedules can be seasonal, so check your dates.`, fr: `Oui. Des billets sans escale ont été trouvés récemment chez ${list(direct, l)}. Les programmes peuvent être saisonniers.`, ar: `نعم، وُجدت مؤخراً رحلات مباشرة لدى ${list(direct, l)}.` }[l]
        : { en: `Our latest data did not include non-stop fares on every date; direct flights may be seasonal. Run a search for your dates to see all options, including one-stop itineraries.`, fr: `Nos dernières données ne montrent pas de vol direct à toutes les dates ; les directs peuvent être saisonniers. Lancez une recherche pour voir toutes les options.`, ar: `لم تُظهر بياناتنا الأخيرة رحلات مباشرة في كل التواريخ، فابحث عن تواريخك لرؤية كل الخيارات.` }[l],
    },
    {
      q: { en: `What is the cheapest month to fly from ${o} to ${d}?`, fr: `Quel est le mois le moins cher pour un vol ${o}–${d} ?`, ar: `ما أرخص شهر للسفر من ${o} إلى ${d}؟` }[l],
      a: best
        ? { en: `Based on recent searches, ${monthName(best.month, l)} has the lowest one-way fare we have seen, from ${eur(best.price, l)}. Prices change daily.`, fr: `D'après les recherches récentes, ${monthName(best.month, l)} affiche le prix le plus bas, dès ${eur(best.price, l)} l'aller simple. Les prix changent chaque jour.`, ar: `وفقاً لعمليات البحث الأخيرة، ${monthName(best.month, l)} هو الأرخص ابتداءً من ${eur(best.price, l)}.` }[l]
        : { en: `Fares are usually lowest in January–February, November and outside school holidays; July–August and Eid are the most expensive.`, fr: `Les prix sont en général plus bas en janvier-février, en novembre et hors vacances scolaires ; juillet-août et l'Aïd sont les plus chers.`, ar: `الأسعار عادة أقل في جانفي وفيفري ونوفمبر، وأعلى في الصيف والأعياد.` }[l],
    },
  ];
  if (!r.out) faq.push({
    q: { en: `Do I need a visa to travel to Algeria?`, fr: `Faut-il un visa pour aller en Algérie ?`, ar: `هل أحتاج إلى تأشيرة لدخول الجزائر؟` }[l],
    a: { en: `Most foreign nationals need a visa, applied for at an Algerian consulate; a visa on arrival exists for organised Sahara tours. Dual nationals travel on their Algerian passport. See our <a href="${visaHref}">Algeria visa guide</a>.`, fr: `La plupart des étrangers ont besoin d'un visa, à demander au consulat ; un visa à l'arrivée existe pour les circuits sahariens organisés. Les binationaux voyagent avec leur passeport algérien. Voir notre <a href="${visaHref}">guide du visa</a>.`, ar: `يحتاج معظم الأجانب إلى تأشيرة من القنصلية، وتوجد تأشيرة عند الوصول لرحلات الصحراء المنظمة. اطلع على <a href="${visaHref}">دليل التأشيرة</a>.` }[l],
  });
  if (comp) faq.push({
    q: { en: `Can I get compensation if my ${o}–${d} flight is delayed?`, fr: `Quelle indemnisation si mon vol ${o}–${d} est retardé ?`, ar: `هل أحصل على تعويض إذا تأخرت رحلتي من ${o} إلى ${d}؟` }[l],
    a: { en: `Yes, flights departing ${o} are covered by ${r.o.comp === 'uk' ? 'UK261' : 'EU261'}, whatever the airline: you may claim ${comp} per passenger if you arrive 3+ hours late, unless the cause was extraordinary.`, fr: `Oui : les vols au départ de ${o} relèvent du règlement ${r.o.comp === 'uk' ? 'UK261' : 'CE 261/2004'}, quelle que soit la compagnie. Vous pouvez réclamer ${comp} par passager en cas d'arrivée avec plus de 3 h de retard, sauf circonstances extraordinaires.`, ar: `نعم، الرحلات المغادرة من ${o} يشملها قانون ${r.o.comp === 'uk' ? 'UK261' : 'EU261'}: يمكنك المطالبة بـ${comp} لكل مسافر عند تأخر يتجاوز 3 ساعات.` }[l],
  });
  return { title, description, h1, lead, ft, direct, months, best, comp, km, marketPara, faq };
}
