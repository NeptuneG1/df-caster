// Always uses the newest files when online, and keeps a copy so the app still opens without internet.
const CACHE = 'df-caster-v26';
const OPERATORS = ['d-wolf','gizmo','hackclaw','luna','nox','raptor','shepherd','sineva','stinger','tempest','toxik','uluru','vlinder','vyron'];
const FILES = ['index.html','map.html','mechanics.html','talk.html','talk-data.js','history.html','history-data.js','rundown.html','rundown-data.js','operator.html','workspace.css','workspace.js','operators-data.js','weapons-data.js','comp-read.css','comp-read.js','match-board.js','match-rounds.js','meta-data.js','match-map.js','tournament-maps.js','app.js','manifest.webmanifest','assets/app/icon-192.png',
  ...OPERATORS.map(name => `assets/img/operators/${name}.png`),
  ...['assault','engineer','recon','support'].map(name => `assets/img/role/${name}.png`),
  ...['brick','1','2','3','4','5'].map(id => `assets/img/stations/brakkesh-${id}.webp`),
  ...['brick','1','2','4','5','6'].map(id => `assets/img/stations/space-${id}.webp`),
  ...['prize-pool','level-5-early-exchange','gear-purchase','match-point-system','operators-and-spawns','overtime-grand-final-only','maps','lower-third-overtime','lower-third-match-point'].map(id => `assets/img/slides/${id}.webp`),
  ...['zero-dam','brakkesh','space-city','layali-grove'].map(name => `assets/img/map/op/${name}.webp`)];
// One copy per file, whatever ?v= it was asked for with.
const keyOf = url => { const clean = new URL(url, self.registration.scope); clean.search = ''; clean.hash = ''; if (clean.pathname.endsWith('/')) clean.pathname += 'index.html'; return clean.href; };

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => Promise.all(FILES.map(async file => {
    const response = await fetch(file, {cache: 'reload'});
    if (response.ok) await cache.put(keyOf(file), response);
  }))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith('df-caster-') && name !== CACHE).map(name => caches.delete(name)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const {request} = event;
  // Pictures and data from other sites load normally and are not kept.
  if (request.method !== 'GET' || request.headers.has('range') || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = keyOf(request.url);
    try {
      const response = await fetch(request, request.mode === 'navigate' ? {cache: 'no-cache'} : undefined);
      if (response.status === 200) event.waitUntil(cache.put(key, response.clone()));
      return response;
    } catch (error) {
      const saved = await cache.match(key);
      if (saved) return saved;
      throw error;
    }
  })());
});
