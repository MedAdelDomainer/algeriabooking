import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALES, PATHS, type Locale } from '../data/i18n';
import { OLD_PATHS } from '../data/legacy';
import { REDIRECTS as ATOMS_REDIRECTS } from '../data/redirects.mjs';
import { ROUTES, DESTS } from '../data/places';
import { CITIES } from '../data/cities';
import { SERVICES } from '../data/services';

export type Kind = 'home' | 'flights' | 'route' | 'dest' | 'deals' | 'hotels' | 'city' | 'service' | 'blog' | 'post' | 'page' | 'contact' | 'redirect';
export interface Entry {
  key: string; locale: Locale; path: string; kind: Kind;
  ref?: string; post?: CollectionEntry<'blog'>; to?: string;
}

export const postLocale = (p: CollectionEntry<'blog'>) => p.id.split('/')[0] as Locale;
export const postSlug = (p: CollectionEntry<'blog'>) => p.id.split('/').slice(1).join('/');
export const postPath = (p: CollectionEntry<'blog'>) => `${PATHS.blog[postLocale(p)]}${postSlug(p)}/`;
export const routePath = (r: (typeof ROUTES)[number], l: Locale) => `${PATHS.flights[l]}${r.slug[l]}/`;
export const destPath = (d: (typeof DESTS)[number], l: Locale) => `${PATHS.flightsTo[l]}${d.slug[l]}/`;

export async function getPosts(locale?: Locale) {
  const all = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  return locale ? all.filter((p) => postLocale(p) === locale) : all;
}

/** Articles remplacés par une page dédiée (V2) */
const MOVED_POSTS: Record<string, string> = {
  'fr/e-visa-algerie-tourisme-2026': 'visa', 'en/e-visa-algeria-tourism-2026': 'visa', 'ar/e-visa-algeria-tourism-2026': 'visa',
};

export async function buildRegistry(): Promise<Entry[]> {
  const e: Entry[] = [];
  for (const l of LOCALES) {
    e.push({ key: 'home', locale: l, path: PATHS.home[l], kind: 'home' });
    e.push({ key: 'flights', locale: l, path: PATHS.flights[l], kind: 'flights' });
    e.push({ key: 'deals', locale: l, path: PATHS.deals[l], kind: 'deals' });
    e.push({ key: 'hotels', locale: l, path: PATHS.hotels[l], kind: 'hotels' });
    e.push({ key: 'blog', locale: l, path: PATHS.blog[l], kind: 'blog' });
    e.push({ key: 'contact', locale: l, path: PATHS.contact[l], kind: 'contact' });
    for (const k of ['about', 'partners', 'legal', 'privacy']) e.push({ key: k, locale: l, path: PATHS[k][l], kind: 'page' });
    for (const s of SERVICES) e.push({ key: s.key, locale: l, path: PATHS[s.key][l], kind: 'service', ref: s.key });
    for (const r of ROUTES) e.push({ key: 'route:' + r.key, locale: l, path: routePath(r, l), kind: 'route', ref: r.key });
    for (const d of DESTS) e.push({ key: 'dest:' + d.key, locale: l, path: destPath(d, l), kind: 'dest', ref: d.key });
    for (const c of CITIES) e.push({ key: 'city:' + c.key, locale: l, path: `${PATHS.hotels[l]}${c.slug[l]}/`, kind: 'city', ref: c.key });
  }
  const posts = await getPosts();
  for (const p of posts) if (!MOVED_POSTS[p.id]) e.push({ key: 'post:' + p.data.tkey, locale: postLocale(p), path: postPath(p), kind: 'post', post: p });

  // ── Redirections V1 → V2 ──
  const live = new Set(e.map((x) => x.path));
  const redirects = new Map<string, string>();
  const add = (from: string, to: string) => { if (from !== to && !live.has(from) && !redirects.has(from)) redirects.set(from, to); };
  for (const [k, byL] of Object.entries(OLD_PATHS)) for (const l of LOCALES) if (PATHS[k]) add(byL[l], PATHS[k][l]);
  for (const r of ROUTES) {
    if (r.legacyEn) { add(`/vols/${r.slug.fr}/`, routePath(r, 'fr')); add(`/en/flights/${r.legacyEn}/`, routePath(r, 'en')); add(`/ar/flights/${r.legacyEn}/`, routePath(r, 'ar')); }
  }
  for (const c of CITIES) { add(`/hotels/${c.slug.fr}/`, `${PATHS.hotels.fr}${c.slug.fr}/`); add(`/en/hotels/${c.slug.en}/`, `${PATHS.hotels.en}${c.slug.en}/`); }
  for (const p of posts) {
    const l = postLocale(p), slug = postSlug(p);
    const target = MOVED_POSTS[p.id] ? PATHS[MOVED_POSTS[p.id]][l] : postPath(p);
    if (l === 'fr') add(`/blog/${slug}/`, target);
    if (l === 'en') add(`/en/blog/${slug}/`, target);
    if (MOVED_POSTS[p.id]) add(postPath(p), target);
  }
  // Anciennes URL Atoms : on suit la chaîne jusqu'à la page finale
  const resolve = (to: string) => { for (let i = 0; i < 5 && redirects.has(to); i++) to = redirects.get(to)!; return to; };
  for (const [from, to] of Object.entries(ATOMS_REDIRECTS as Record<string, string>)) add(from, resolve(to));
  for (const [from, to] of redirects) {
    const final = resolve(to);
    if (live.has(final)) e.push({ key: 'redirect:' + from, locale: 'en', path: from, kind: 'redirect', to: final });
  }
  return e;
}

export function alternatesFor(reg: Entry[], key: string) {
  const out: Partial<Record<Locale, string>> = {};
  for (const x of reg) if (x.key === key && x.kind !== 'redirect') out[x.locale] = x.path;
  return out;
}
