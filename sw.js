// For each new version, raise the number here (three times) and in index.html (twice).
// Works without a connection: newest version when online, saved copy when not. The fonts are saved too.
const CACHE = 'today-12', FILES = ['./', 'style.css?12', 'app.js?12', 'manifest.webmanifest?12', 'forge-gold-180.png', 'forge-gold-512.png'];
const FONT = 'https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@500;600&family=Quantico:wght@700&family=Share+Tech+Mono&display=swap';
async function font(c) {
  const r = await fetch(FONT); if (!r.ok) return;
  await c.put(FONT, r.clone());
  const all = (await r.text()).split('/* latin */').slice(1).map(t => t.match(/url\((https:[^)]+)\)/)?.[1]).filter(Boolean);
  await Promise.all(all.map(u => c.add(u)));
}
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(async c => { await c.addAll(FILES); await font(c).catch(() => {}); }).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('today-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url, put = r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; };
  if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(url)) return e.respondWith(caches.match(url).then(r => r || fetch(e.request).then(put)));
  if (!url.startsWith(self.location.origin)) return;
  const net = fetch(e.request, { cache: 'no-cache' }).then(put);
  const slow = new Promise(ok => setTimeout(ok, 2500)).then(() => caches.match(e.request, { ignoreSearch: true })).then(r => r || net);
  e.respondWith(Promise.race([net, slow]).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
