const CACHE = 'radiestesia-ser-uno-v13';
const ASSETS = [
  './manifest.json',
  './og-image.png', './icon-192.png', './icon-512.png',
  './chakras-persona.jpg', './chakras-perro.jpg', './chakras-gato.jpg',
  './chakras-caballo.jpg', './chakras-ave.jpg', './chakras-testigo.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(()=>{}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET') return;

  // No cachear el HTML: así el bloqueo de clave siempre se aplica
  if (request.destination === 'document') {
    e.respondWith(fetch(request).catch(() => caches.match(request)));
    return;
  }

  e.respondWith(
    caches.match(request).then(c => c || fetch(request).then(r => {
      if (r && r.status === 200 && r.type === 'basic') {
        const cl = r.clone();
        caches.open(CACHE).then(cc => cc.put(request, cl)).catch(()=>{});
      }
      return r;
    }).catch(() => c))
  );
});
