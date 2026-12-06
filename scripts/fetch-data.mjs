// Fetches cached flight prices from the Travelpayouts (Aviasales) Data API
// and writes src/data/prices.json, used at build time.
// Requires TP_TOKEN (GitHub Actions secret TP_API_TOKEN).
import { writeFile, readFile, mkdir } from 'node:fs/promises';
import { ROUTES } from '../src/data/places.ts';

const TOKEN = process.env.TP_TOKEN;
const OUT = new URL('../src/data/prices.json', import.meta.url);
const API = 'https://api.travelpayouts.com';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(path, params) {
  const qs = new URLSearchParams({ currency: 'eur', ...params, token: TOKEN });
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(`${API}${path}?${qs}`, { headers: { 'Accept-Encoding': 'gzip' } });
      if (res.status === 429) { await sleep(5000); continue; }
      if (!res.ok) return null;
      const json = await res.json();
      return json && json.success !== false ? json.data : null;
    } catch {
      await sleep(1500);
    }
  }
  return null;
}

// Marché de l'origine (fr, uk…) d'abord, puis marché par défaut.
const MARKET = { fr: 'fr', eu: null, na: 'us', me: 'ae', tm: 'tr', as: 'cn', dz: 'dz' };
const isEmpty = (x) => !x || (Array.isArray(x) ? x.length === 0 : Object.keys(x).length === 0);
async function getMarket(path, params, market) {
  if (market) { const m = await get(path, { ...params, market }); if (!isEmpty(m)) return m; }
  return get(path, params);
}

const slim = (t) => t && ({
  price: Math.round(t.price),
  airline: t.airline || null,
  transfers: t.transfers ?? null,
  departure_at: t.departure_at ? t.departure_at.slice(0, 10) : null,
  return_at: t.return_at ? t.return_at.slice(0, 10) : null,
  duration_to: t.duration_to || null,
});

async function main() {
  if (!TOKEN) {
    console.log('TP_TOKEN not set: keeping existing price data.');
    try { await readFile(OUT); } catch { await mkdir(new URL('../src/data/', import.meta.url), { recursive: true }); await writeFile(OUT, JSON.stringify({ generatedAt: null, airlines: {}, routes: {} })); }
    return;
  }

  // Airline names
  const airlines = {};
  try {
    const list = await (await fetch(`${API}/data/en/airlines.json`)).json();
    for (const a of list) if (a.code) airlines[a.code] = a.name_translations?.en || a.name || a.code;
  } catch { /* names are optional */ }

  const routes = {};
  for (const r of ROUTES) {
    const o = r.o.code, d = r.d.code;
    const mk = r.o.key === 'london' ? 'uk' : MARKET[r.o.market];
    const [monthly, cheapest, direct] = await Promise.all([
      getMarket('/aviasales/v3/grouped_prices', { origin: o, destination: d, group_by: 'month' }, mk),
      getMarket('/aviasales/v3/prices_for_dates', { origin: o, destination: d, one_way: 'false', sorting: 'price', limit: '15' }, mk),
      getMarket('/aviasales/v3/prices_for_dates', { origin: o, destination: d, direct: 'true', sorting: 'price', limit: '30' }, mk),
    ]);

    const months = monthly && !Array.isArray(monthly)
      ? Object.entries(monthly).map(([k, t]) => ({ month: k.slice(0, 7), ...slim(t) }))
          .sort((a, b) => a.month.localeCompare(b.month)).slice(0, 12)
      : [];
    const deals = Array.isArray(cheapest) ? cheapest.map(slim).filter((t) => t.departure_at).slice(0, 8) : [];
    const directList = Array.isArray(direct) ? direct.filter((t) => t.transfers === 0) : [];
    const directAirlines = [...new Set(directList.map((t) => t.airline).filter(Boolean))];
    const allAirlines = [...new Set([...deals, ...months].map((t) => t.airline).filter(Boolean))];
    const durations = directList.map((t) => t.duration_to).filter(Boolean).sort((a, b) => a - b);

    const ow = months.map((t) => t.price).filter(Boolean);
    const rt = deals.map((t) => t.price).filter(Boolean);
    routes[r.key] = {
      months, deals, directAirlines, airlines: allAirlines,
      minPrice: ow.length ? Math.min(...ow) : rt.length ? Math.min(...rt) : null,
      minType: ow.length ? 'one-way' : rt.length ? 'return' : null,
      directMinutes: durations.length ? durations[0] : null,
    };
    console.log(`${r.key}: ${deals.length} deals, ${months.length} months, direct: ${directAirlines.join(',') || '-'}`);
    await sleep(250);
  }

  const used = new Set(Object.values(routes).flatMap((r) => [...r.airlines, ...r.directAirlines]));
  const names = Object.fromEntries([...used].map((c) => [c, airlines[c] || c]));
  await writeFile(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), airlines: names, routes }));
  console.log(`Saved ${Object.keys(routes).length} routes.`);
}

main().catch((e) => { console.error(e); process.exit(0); });
