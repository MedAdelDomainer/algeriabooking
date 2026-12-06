// Post-build : transforme les liens directs vers les marques en liens affiliés TravelPayouts.
//  A) toujours : ajoute rel="sponsored nofollow noopener" + data-tp aux liens vers les marques (y compris dans les articles Markdown)
//  B) si la variable TP_API_TOKEN existe : convertit ces liens via l'API Partner Links
//     https://support.travelpayouts.com/hc/en-us/articles/25289759198226
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const cfg = readFileSync('src/data/affiliates.ts', 'utf8');
const marker = cfg.match(/marker:\s*'(\d+)'/)[1];
const trs = cfg.match(/trs:\s*'(\d+)'/)[1];
const hosts = [...new Set([...cfg.matchAll(/url:\s*'https?:\/\/([^/']+)/g)].map((m) => m[1].replace(/^www\./, '')))]
  .filter((h) => !['aviasales.com'].includes(h));
const isBrand = (u) => { try { const h = new URL(u).hostname.replace(/^www\./, ''); return hosts.some((x) => h === x || h.endsWith('.' + x)); } catch { return false; } };

const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(DIST);

const unesc = (s) => s.replace(/&amp;/g, '&');
const esc = (s) => s.replace(/&/g, '&amp;');
const all = new Set();

// 0) liens internes pointant vers une page de redirection → cible finale
const redirect = new Map();
for (const f of files) {
  const h = readFileSync(f, 'utf8');
  const m = h.match(/http-equiv="refresh" content="0;url=([^"]+)"/);
  if (m) redirect.set('/' + f.slice(DIST.length + 1).replace(/index\.html$/, ''), m[1]);
}
let fixed = 0;
for (const f of files) {
  const h = readFileSync(f, 'utf8');
  if (h.includes('http-equiv="refresh"')) continue;
  const out = h.replace(/href="(\/[^"#?]*)([#?][^"]*)?"/g, (m, p, rest = '') => { const t = redirect.get(p); if (!t) return m; fixed++; return `href="${t}${rest}"`; });
  if (out !== h) writeFileSync(f, out);
}
console.log(`[tp-links] ${redirect.size} redirections, ${fixed} liens internes corrigés`);

// A) marquage
for (const f of files) {
  let html = readFileSync(f, 'utf8');
  const out = html.replace(/<a\s([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>/g, (m, pre, href, post) => {
    if (!isBrand(unesc(href))) return m;
    all.add(unesc(href));
    if (/data-tp=/.test(m)) return m;
    return `<a ${pre}href="${href}" rel="sponsored nofollow noopener" target="_blank" data-tp="1"${post}>`;
  });
  if (out !== html) writeFileSync(f, out);
}
console.log(`[tp-links] ${all.size} liens de marques trouvés (${hosts.length} domaines suivis)`);

// B) conversion API
const token = process.env.TP_API_TOKEN;
if (!token) { console.log('[tp-links] TP_API_TOKEN absent : liens laissés directs (Drive les convertira si installé).'); process.exit(0); }

const urls = [...all];
const map = new Map();
for (let i = 0; i < urls.length; i += 10) {
  const chunk = urls.slice(i, i + 10);
  try {
    const r = await fetch('https://api.travelpayouts.com/links/v1/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Access-Token': token },
      body: JSON.stringify({ trs: Number(trs), marker: Number(marker), shorten: false, links: chunk.map((url) => ({ url, sub_id: 'site' })) }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) console.warn(`[tp-links] HTTP ${r.status} :`, JSON.stringify(j).slice(0, 300));
    const links = j?.result?.links ?? [];
    links.forEach((l, k) => { const src = l.url ?? chunk[k]; if (l.partner_url) map.set(src, l.partner_url); else console.warn('[tp-links] non converti :', src, l.message ?? l.code ?? ''); });
  } catch (e) { console.warn('[tp-links] erreur API :', e.message); }
}
let n = 0;
for (const f of files) {
  let html = readFileSync(f, 'utf8');
  const out = html.replace(/href="(https?:\/\/[^"]+)"([^>]*data-tp="1")/g, (m, href, rest) => {
    const p = map.get(unesc(href)); if (!p) return m; n++; return `href="${esc(p)}"${rest}`;
  });
  if (out !== html) writeFileSync(f, out);
}
console.log(`[tp-links] ${map.size}/${urls.length} URL converties, ${n} liens remplacés.`);
