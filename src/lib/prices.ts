import prices from '../data/prices.json';
import type { Locale } from '../data/i18n';

export interface Deal { price: number; airline: string | null; transfers: number | null; departure_at: string | null; return_at: string | null; duration_to: number | null }
export interface RouteData { months: (Deal & { month: string })[]; deals: Deal[]; directAirlines: string[]; airlines: string[]; minPrice: number | null; minType: 'one-way' | 'return' | null; directMinutes: number | null }
const P = prices as unknown as { generatedAt: string | null; airlines: Record<string, string>; routes: Record<string, RouteData> };

const LOC: Record<Locale, string> = { en: 'en-GB', fr: 'fr-FR', ar: 'ar' };
export const routeData = (key: string): RouteData =>
  P.routes?.[key] || { months: [], deals: [], directAirlines: [], airlines: [], minPrice: null, minType: null, directMinutes: null };
export const hasPrices = () => !!P.generatedAt && Object.keys(P.routes || {}).length > 0;
export const airlineName = (c: string | null) => (c && P.airlines?.[c]) || c || '';
export const eur = (n: number, l: Locale) => l === 'en' ? `€${Math.round(n).toLocaleString('en-GB')}` : `${Math.round(n).toLocaleString(l === 'fr' ? 'fr-FR' : 'en-GB')} €`;
export const updated = (l: Locale) => P.generatedAt ? new Date(P.generatedAt).toLocaleDateString(LOC[l], { day: 'numeric', month: 'long', year: 'numeric' }) : null;
export const monthName = (ym: string, l: Locale) => new Date(ym + '-01T00:00:00Z').toLocaleDateString(LOC[l], { month: 'long', year: 'numeric', timeZone: 'UTC' });
export const shortMonth = (ym: string, l: Locale) => new Date(ym + '-01T00:00:00Z').toLocaleDateString(LOC[l], { month: 'short', year: '2-digit', timeZone: 'UTC' });
export const fmtDate = (iso: string, l: Locale) => new Date(iso + 'T00:00:00Z').toLocaleDateString(LOC[l], { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
export const hm = (m: number, l: Locale) => { const h = Math.floor(m / 60), mm = m % 60; const H = l === 'ar' ? 'س' : 'h'; return mm ? `${h}${H}${String(mm).padStart(2, '0')}` : `${h}${H}`; };
