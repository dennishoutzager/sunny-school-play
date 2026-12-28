// Offline play. The build (vite.config.ts) fills in VERSION and FILES, so every release gets its
// own cache; a new one takes over once the game has been closed.
const VERSION = '67f424500648';
const FILES = ["art/manifest.json","art/page-0.webp","art/page-1.webp","art/page-2.webp","art/page-3.webp","art/page-4.webp","art/page-5.webp","art/page-6.webp","art/page-7.webp","art/page-8.webp","art/page-9.webp","assets/activities-O0BrUcwt.css","assets/activities-_1DKxvu3.js","assets/chibiWorker-B-D0-DVT.js","assets/fredoka-hebrew-wght-normal-CpIlRHF9.woff2","assets/fredoka-latin-wght-normal-COjSTQuZ.woff2","assets/groep1-BeIzh9gf.js","assets/groep1-ZQenedIF.js","assets/groep2-Bnkhj3W2.js","assets/groep2-CsHiWkT8.js","assets/groep3-BtRlue6N.js","assets/groep3-DvrY0Rzs.js","assets/groep4-FZ-9nwAA.js","assets/groep4-Keyh9-oo.js","assets/groep5-C_Y_icY-.js","assets/groep5-DzEXe1_E.js","assets/groep6-DBCerHkh.js","assets/groep6-DdEqHTjl.js","assets/groep7-DFGVkHWX.js","assets/groep7-zmNAic7N.js","assets/groep8-BNTjf4eA.js","assets/groep8-DSZnDCg4.js","assets/index-Cd1pFHax.css","assets/index-sLKNMqfc.js","assets/nunito-cyrillic-ext-wght-normal-BEWlk8EW.woff2","assets/nunito-cyrillic-wght-normal-DJDsJNs-.woff2","assets/nunito-extra-wght-normal-BQ39Zfn4.woff2","assets/nunito-latin-ext-wght-normal-wlO0L6iO.woff2","assets/nunito-latin-wght-normal-BbTIWeBW.woff2","assets/nunito-vietnamese-wght-normal-p0GT4an5.woff2","assets/passport-DZvFIYr4.js","assets/passport-y4-QBdqY.css","assets/phaser-eL7LpAS9.js","assets/props/furn_chair_kleuter_back_blue.png","assets/props/furn_chair_kleuter_back_green.png","assets/props/furn_chair_kleuter_back_red.png","assets/props/furn_chair_kleuter_back_yellow.png","assets/props/furn_chair_kleuter_front_blue.png","assets/props/furn_chair_kleuter_front_green.png","assets/props/furn_chair_kleuter_front_red.png","assets/props/furn_chair_kleuter_front_yellow.png","assets/props/furn_desk_kleuter.png","assets/props/school_play_kitchen.png","assets/props/school_rainbow_rug.png","assets/props/school_teacher_desk.png","assets/stage-B1zmzUBw.js","assets/stage-BS3bLCaw.css","assets/walls/exterior_brick/wall_0.png","assets/walls/exterior_brick/wall_1.png","assets/walls/exterior_brick/wall_2.png","assets/walls/exterior_brick/window_0.png","assets/walls/exterior_brick/window_1.png","assets/walls/exterior_brick/window_2.png","assets/walls/interior/wall_0.png","assets/walls/interior/wall_1.png","assets/walls/interior/wall_2.png","assets/walls/interior/window_0.png","assets/walls/interior/window_1.png","assets/walls/interior/window_2.png","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","index.html","manifest.webmanifest"];
const PREFIX = 'sunny-v2-';
const CACHE = PREFIX + VERSION;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', ...FILES].map((f) => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  // Only our own files; the old game under legacy/ looks after itself.
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (url.pathname.startsWith(scope.pathname + 'legacy/')) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      // Query strings (?at=, ?debug) are read by the page itself.
      const hit = await cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true, ignoreVary: true });
      return hit ?? fetch(request);
    })
  );
});
