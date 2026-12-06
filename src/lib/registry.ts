import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALES, PATHS, type Locale } from '../data/i18n';
import { ROUTES } from '../data/routes';
import { CITIES } from '../data/cities';
import { SERVICES } from '../data/services';

export type Kind = 'home' | 'flights' | 'route' | 'hotels' | 'city' | 'service' | 'blog' | 'post' | 'page' | 'contact';
export interface Entry {
  key: string; locale: Locale; path: string; kind: Kind;
  ref?: string; post?: CollectionEntry<'blog'>;
}

export const postLocale = (p: CollectionEntry<'blog'>) => p.id.split('/')[0] as Locale;
export const postSlug = (p: CollectionEntry<'blog'>) => p.id.split('/').slice(1).join('/');
export const postPath = (p: CollectionEntry<'blog'>) => `${PATHS.blog[postLocale(p)]}${postSlug(p)}/`;

export async function getPosts(locale?: Locale) {
  const all = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  return locale ? all.filter((p) => postLocale(p) === locale) : all;
}

export async function buildRegistry(): Promise<Entry[]> {
  const e: Entry[] = [];
  for (const l of LOCALES) {
    e.push({ key: 'home', locale: l, path: PATHS.home[l], kind: 'home' });
    e.push({ key: 'flights', locale: l, path: PATHS.flights[l], kind: 'flights' });
    e.push({ key: 'hotels', locale: l, path: PATHS.hotels[l], kind: 'hotels' });
    e.push({ key: 'blog', locale: l, path: PATHS.blog[l], kind: 'blog' });
    e.push({ key: 'contact', locale: l, path: PATHS.contact[l], kind: 'contact' });
    for (const k of ['about', 'partners', 'legal', 'privacy']) e.push({ key: k, locale: l, path: PATHS[k][l], kind: 'page' });
    for (const s of SERVICES) e.push({ key: s.key, locale: l, path: PATHS[s.key][l], kind: 'service', ref: s.key });
    for (const r of ROUTES) e.push({ key: 'route:' + r.key, locale: l, path: `${PATHS.flights[l]}${r.slug[l]}/`, kind: 'route', ref: r.key });
    for (const c of CITIES) e.push({ key: 'city:' + c.key, locale: l, path: `${PATHS.hotels[l]}${c.slug[l]}/`, kind: 'city', ref: c.key });
  }
  for (const p of await getPosts()) e.push({ key: 'post:' + p.data.tkey, locale: postLocale(p), path: postPath(p), kind: 'post', post: p });
  return e;
}

export function alternatesFor(reg: Entry[], key: string) {
  const out: Partial<Record<Locale, string>> = {};
  for (const x of reg) if (x.key === key) out[x.locale] = x.path;
  return out;
}
