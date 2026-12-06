import { getPosts, postPath } from './registry';
import { SITE, BRAND, PAGES_DESC } from './rss-meta';
import type { Locale } from '../data/i18n';
const x = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export async function rss(l: Locale) {
  const posts = await getPosts(l);
  const items = posts.map((p) => `<item><title>${x(p.data.title)}</title><link>${SITE}${postPath(p)}</link><guid>${SITE}${postPath(p)}</guid><description>${x(p.data.description)}</description><pubDate>${p.data.date.toUTCString()}</pubDate></item>`).join('');
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${BRAND}</title><link>${SITE}</link><description>${x(PAGES_DESC[l])}</description><language>${l}</language>${items}</channel></rss>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
