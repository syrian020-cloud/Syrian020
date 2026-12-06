const CACHE = 'quizpro-v1';
const ASSETS = [
  './quiz.html',
  './manifest-quiz.json',
  './icon-quiz-192.png',
  './icon-quiz-512.png',
  './js/edge-tts.js',
  './fonts/noto-kufi-arabic.woff2',
  './fonts/noto-kufi-latin.woff2',
  './fonts/noto-naskh-arabic.woff2',
  './fonts/noto-naskh-latin.woff2'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('quizpro-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  const own = ASSETS.some(asset => url.pathname.endsWith(asset.replace('./', '/')));
  if (!own) return;
  event.respondWith(fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match(event.request).then(hit => hit || caches.match('./quiz.html'))));
});
