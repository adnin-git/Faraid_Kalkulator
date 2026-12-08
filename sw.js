// Service worker Kalkulator Faraid: simpan semua fail supaya app boleh dibuka tanpa internet.
// Setiap kali anda mengubah mana-mana fail, naikkan nombor versi di bawah (v1 -> v2) supaya telefon pengguna mengambil fail baharu.
const CACHE = 'faraid-v3';
const FILES = [
  './',
  'index.html',
  'dasar-privasi.html',
  'manifest.json',
  'lib/jspdf.umd.min.js',
  'lib/jspdf.plugin.autotable.min.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png',
  'fonts/reem-kufi-latin-500-normal.woff2',
  'fonts/reem-kufi-latin-700-normal.woff2',
  'fonts/plus-jakarta-sans-latin-400-normal.woff2',
  'fonts/plus-jakarta-sans-latin-600-normal.woff2',
  'fonts/plus-jakarta-sans-latin-700-normal.woff2',
  'fonts/plus-jakarta-sans-latin-800-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // Halaman: cuba rangkaian dahulu supaya kemas kini cepat sampai, guna simpanan jika tiada internet.
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then(r => r || caches.match('index.html')))
    );
    return;
  }
  // Fail lain (ikon, fon): guna simpanan dahulu.
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
