import { buildRegistry, alternatesFor } from '../lib/registry';
import { SITE } from '../data/i18n';

const SKIP = new Set(['legal', 'privacy']);
export async function GET() {
  const reg = await buildRegistry();
  const urls = reg.filter((e) => e.kind !== 'redirect' && !SKIP.has(e.key)).map((e) => {
    const alt = alternatesFor(reg, e.key);
    const links = Object.entries(alt).map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${p}"/>`).join('')
      + (alt.en ? `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${alt.en}"/>` : '');
    const lastmod = e.post ? `<lastmod>${(e.post.data.updated ?? e.post.data.date).toISOString().slice(0, 10)}</lastmod>` : '';
    return `<url><loc>${SITE}${e.path}</loc>${lastmod}${links}</url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
