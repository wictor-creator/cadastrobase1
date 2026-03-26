// Service Worker — CadastroBase + QRLeitura
// Versão: atualiza o número abaixo para forçar novo cache
const VERSION = 'v2.1';
const CACHE   = 'cadastrobase-' + VERSION;

const ASSETS = [
  './',
  './index.html',
  './banco.html',
  './leitor.html',
  './sw.js',
  // CDNs (cache na primeira visita)
  'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js',
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Outfit:wght@300;400;500;600;700;800&display=swap',
];

// Instala e faz cache de todos os assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS.map(url => new Request(url, { mode: 'no-cors' }))))
      .then(() => self.skipWaiting())
  );
});

// Remove caches antigos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Estratégia: Cache first → Network fallback
self.addEventListener('fetch', event => {
  // Só trata GET
  if (event.request.method !== 'GET') return;

  // Para navegação (páginas HTML): Network first → Cache fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(event.request, clone));
          return res;
        })
        .catch(() => caches.match(event.request).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // Para scripts, fontes, imagens: Cache first → Network fallback
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request, { mode: 'no-cors' }).then(res => {
        if (!res || res.status !== 200) return res;
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(event.request, clone));
        return res;
      }).catch(() => new Response('', { status: 408 }));
    })
  );
});
