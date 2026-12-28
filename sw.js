// There is no offline play any more. This file only clears it from devices that still have it: it
// replaces the old worker at once, throws away its saved copy, reloads the game and removes itself.
// Saved characters and progress are not touched. Keep this file: a device may come back much later.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim();
      for (const key of await caches.keys()) if (key.startsWith('sunny-v2-')) await caches.delete(key);
      await self.registration.unregister();
      for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url).catch(() => {});
    })()
  );
});
