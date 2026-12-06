import { PROGRAMS, TP, type ProgramId } from '../data/affiliates';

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

export interface AffLink { href: string; tp: boolean; name: string }

/** Lien vers un programme. tp=true → sera converti au build par l'API Partner Links. */
export function aff(id: ProgramId, url?: string): AffLink | null {
  const p = PROGRAMS[id];
  if (!p || !p.active) return null;
  if (id === 'aviasales') return { href: aviasalesLink(url), tp: false, name: p.name };
  if (p.override) return { href: p.override, tp: false, name: p.name };
  return { href: url || p.url, tp: id !== 'booking', name: p.name };
}

export const REL = 'sponsored nofollow noopener';
