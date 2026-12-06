import { PROGRAMS, TP, WL, type ProgramId } from '../data/affiliates';

/** Aviasales : format officiel de redirection TravelPayouts (p=4114 = Aviasales). */
export function aviasalesLink(targetUrl = 'https://www.aviasales.com/', subId = '') {
  const u = new URL('https://tp.media/r');
  u.searchParams.set('marker', subId ? `${TP.marker}.${subId}` : TP.marker);
  u.searchParams.set('trs', TP.trs);
  u.searchParams.set('p', '4114');
  u.searchParams.set('u', targetUrl);
  return u.toString();
}

/** URL de recherche Aviasales : /search/{ORIG}{DDMM}{DEST}{DDMM?}{adultes} */
export function aviasalesSearchUrl(o: string, d: string, depart: Date, ret?: Date, adults = 1) {
  const f = (x: Date) => String(x.getDate()).padStart(2, '0') + String(x.getMonth() + 1).padStart(2, '0');
  return `https://www.aviasales.com/search/${o}${f(depart)}${d}${ret ? f(ret) : ''}${adults}`;
}

const ddmmIso = (iso: string) => iso.slice(8, 10) + iso.slice(5, 7);
/** Recherche de vols : White Label si active, sinon Aviasales via tp.media (dates ISO YYYY-MM-DD). */
export function flightSearchUrl(o: string, d: string, dep: string, ret?: string | null, adults = 1, subId = 'site') {
  const params = `${o}${ddmmIso(dep)}${d}${ret ? ddmmIso(ret) : ''}${adults}`;
  if (WL.live) return `${WL.base}/?flightSearch=${params}`;
  return aviasalesLink(`https://www.aviasales.com/search/${params}`, subId);
}
/** Dates par défaut : départ à J+42, retour une semaine après. */
export function defaultDates(now = new Date()) {
  const a = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 42));
  const b = new Date(a.getTime() + 7 * 864e5);
  return [a.toISOString().slice(0, 10), b.toISOString().slice(0, 10)];
}

export interface AffLink { href: string; tp: boolean; name: string }

/** Lien vers un programme. tp=true → sera converti au build par l'API Partner Links. */
export function aff(id: ProgramId, url?: string): AffLink | null {
  const p = PROGRAMS[id];
  if (!p || !p.active) return null;
  if (id === 'aviasales') return { href: aviasalesLink(url), tp: false, name: p.name };
  if (p.override) return { href: p.override, tp: false, name: p.name };
  return { href: url || p.url, tp: true, name: p.name };
}

export const REL = 'sponsored nofollow noopener';
