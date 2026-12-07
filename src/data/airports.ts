// Liste de secours pour la saisie des villes (la recherche complète passe par l'API d'autocomplétion Travelpayouts).
// Codes « ville » Aviasales quand la ville a plusieurs aéroports (PAR, LON, ROM, MIL, NYC…).
export const AIRPORT_LIST: [string, string][] = [
  // Algérie
  ['ALG', 'Algiers'], ['ORN', 'Oran'], ['CZL', 'Constantine'], ['AAE', 'Annaba'], ['TLM', 'Tlemcen'], ['BJA', 'Béjaïa'], ['QSF', 'Sétif'],
  ['HME', 'Hassi Messaoud'], ['GJL', 'Jijel'], ['BLJ', 'Batna'], ['BSK', 'Biskra'], ['GHA', 'Ghardaïa'], ['ELU', 'El Oued'], ['TMR', 'Tamanrasset'],
  ['DJG', 'Djanet'], ['TMX', 'Timimoun'], ['CFK', 'Chlef'], ['AZR', 'Adrar'], ['OGX', 'Ouargla'], ['TGR', 'Touggourt'], ['TEE', 'Tébessa'],
  ['CBH', 'Béchar'], ['INZ', 'In Salah'], ['VVZ', 'Illizi'], ['TID', 'Tiaret'], ['LOO', 'Laghouat'],
  // France
  ['PAR', 'Paris'], ['MRS', 'Marseille'], ['LYS', 'Lyon'], ['NCE', 'Nice'], ['TLS', 'Toulouse'], ['BOD', 'Bordeaux'], ['MPL', 'Montpellier'],
  ['LIL', 'Lille'], ['MLH', 'Basel-Mulhouse'], ['NTE', 'Nantes'], ['RNS', 'Rennes'], ['BES', 'Brest'], ['SXB', 'Strasbourg'], ['ETZ', 'Metz-Nancy'],
  ['CFE', 'Clermont-Ferrand'], ['BIQ', 'Biarritz'], ['PUF', 'Pau'], ['PGF', 'Perpignan'], ['TLN', 'Toulon'], ['AJA', 'Ajaccio'], ['BIA', 'Bastia'],
  ['LRH', 'La Rochelle'], ['GNB', 'Grenoble'], ['FNI', 'Nîmes'], ['CCF', 'Carcassonne'], ['BZR', 'Béziers'], ['LIG', 'Limoges'], ['TUF', 'Tours'],
  // Europe
  ['LON', 'London'], ['MAN', 'Manchester'], ['BHX', 'Birmingham'], ['EDI', 'Edinburgh'], ['GLA', 'Glasgow'], ['BRS', 'Bristol'], ['DUB', 'Dublin'],
  ['BRU', 'Brussels'], ['CRL', 'Charleroi'], ['LGG', 'Liège'], ['AMS', 'Amsterdam'], ['EIN', 'Eindhoven'], ['RTM', 'Rotterdam'], ['LUX', 'Luxembourg'],
  ['GVA', 'Geneva'], ['ZRH', 'Zurich'], ['BSL', 'Basel'], ['FRA', 'Frankfurt'], ['BER', 'Berlin'], ['MUC', 'Munich'], ['DUS', 'Düsseldorf'],
  ['CGN', 'Cologne'], ['HAM', 'Hamburg'], ['STR', 'Stuttgart'], ['VIE', 'Vienna'], ['MAD', 'Madrid'], ['BCN', 'Barcelona'], ['ALC', 'Alicante'],
  ['VLC', 'Valencia'], ['AGP', 'Málaga'], ['PMI', 'Palma de Mallorca'], ['SVQ', 'Seville'], ['BIO', 'Bilbao'], ['LIS', 'Lisbon'], ['OPO', 'Porto'],
  ['ROM', 'Rome'], ['MIL', 'Milan'], ['NAP', 'Naples'], ['VCE', 'Venice'], ['BLQ', 'Bologna'], ['TRN', 'Turin'], ['PMO', 'Palermo'], ['CTA', 'Catania'],
  ['ATH', 'Athens'], ['CPH', 'Copenhagen'], ['STO', 'Stockholm'], ['OSL', 'Oslo'], ['HEL', 'Helsinki'], ['WAW', 'Warsaw'], ['PRG', 'Prague'], ['BUD', 'Budapest'],
  // Amérique du Nord
  ['YMQ', 'Montreal'], ['YTO', 'Toronto'], ['YOW', 'Ottawa'], ['YQB', 'Quebec City'], ['NYC', 'New York'], ['WAS', 'Washington'], ['CHI', 'Chicago'],
  ['LAX', 'Los Angeles'], ['MIA', 'Miami'], ['HOU', 'Houston'], ['SFO', 'San Francisco'],
  // Golfe, Moyen-Orient, Turquie
  ['DXB', 'Dubai'], ['AUH', 'Abu Dhabi'], ['SHJ', 'Sharjah'], ['DOH', 'Doha'], ['JED', 'Jeddah'], ['MED', 'Medina'], ['RUH', 'Riyadh'], ['DMM', 'Dammam'],
  ['KWI', 'Kuwait'], ['BAH', 'Bahrain'], ['MCT', 'Muscat'], ['AMM', 'Amman'], ['BEY', 'Beirut'], ['CAI', 'Cairo'],
  ['IST', 'Istanbul'], ['AYT', 'Antalya'], ['ADB', 'Izmir'], ['ESB', 'Ankara'],
  // Afrique
  ['TUN', 'Tunis'], ['DJE', 'Djerba'], ['MIR', 'Monastir'], ['CAS', 'Casablanca'], ['RAK', 'Marrakech'], ['TNG', 'Tangier'], ['TIP', 'Tripoli'],
  ['NKC', 'Nouakchott'], ['DKR', 'Dakar'], ['ABJ', 'Abidjan'], ['BKO', 'Bamako'], ['NIM', 'Niamey'], ['ADD', 'Addis Ababa'], ['JNB', 'Johannesburg'],
  // Asie
  ['BJS', 'Beijing'], ['SHA', 'Shanghai'], ['CAN', 'Guangzhou'], ['HKG', 'Hong Kong'], ['SEL', 'Seoul'], ['TYO', 'Tokyo'], ['KUL', 'Kuala Lumpur'],
  ['SIN', 'Singapore'], ['BKK', 'Bangkok'], ['DEL', 'Delhi'], ['BOM', 'Mumbai'],
];
