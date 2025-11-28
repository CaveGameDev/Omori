/*
  Simple service worker to cache non-JS assets on install.
  Caches fonts, images, audio and other static resources (excluding .js and the service worker itself).
  Uses a cache-first strategy and a version string for easy invalidation during development.
*/

const CACHE_VERSION = 'v1';
const CACHE_NAME = `omori-static-${CACHE_VERSION}`;
const ASSET_EXTENSIONS_TO_CACHE = [
  '.png', '.jpg', '.jpeg', '.webp', '.gif', '.ogg', '.mp3', '.ttf', '.woff', '.woff2', '.json'
];

// build a quick list from known file paths to ensure immediate caching on install
const PRECACHE_URLS = [
  // images / sprites
  '/sprites/others/icon.webp',
  '/sprites/others/sky.png',
  '/sprites/others/pointer.png',
  '/sprites/places/housebath.png',
  '/sprites/places/sunnyroom.png',
  '/sprites/places/housestairs.png',
  '/sprites/places/househall.png',
  '/sprites/places/housestairs-layout.png',
  '/sprites/places/housediner.png',
  '/sprites/places/housediner-layout.png',
  '/sprites/places/housekitchen.png',
  '/sprites/places/housekitchen-layout.png',
  '/sprites/places/parentsroom.png',
  '/sprites/places/parentsroom-layout.png',
  '/sprites/places/pianoroom.png',
  '/sprites/places/pianoroom-layout.png',
  '/sprites/others/title-menu/title-menu.png',
  '/sprites/others/title-menu/title-menu-anim-1.png',
  '/sprites/others/title-menu/title-menu-anim-2.png',
  '/sprites/others/title-menu/title-menu-anim-3.png',
  '/sprites/others/Sunny-menu/Sunny-menu-1.png',
  '/sprites/others/Sunny-menu/Sunny-menu-2.png',
  '/sprites/others/Sunny-menu/Sunny-menu-3.png',
  '/sprites/others/mirror.webp',
  // characters
  '/sprites/chars/sunny.png',
  '/sprites/chars/bagel.png',
  '/sprites/chars/aubs.png',
  '/sprites/chars/kel.png',
  '/sprites/chars/hero.png',
  '/sprites/chars/hero.png',
  '/sprites/chars/kel.png',
  '/sprites/chars/aubs.png',
  '/sprites/chars/hero.png',
  // audio
  '/sfx/DoorEnter.ogg',
  '/sfx/DoorExit.ogg',
  '/sfx/text1.ogg',
  '/sfx/Title.ogg',
  '/sfx/House.ogg',
  '/sfx/MenuHover.ogg',
  '/sfx/MenuPress.ogg',
  // fonts
  '/fonts/OMORI_GAME2.ttf',
  '/fonts/omori_game.ttf',
  '/fonts/notosans_regular.ttf',
  // any other static assets referenced in HTML/CSS
  '/sprites/others/guide.png',
  '/sprites/others/sky.png'
];

// Helper: determine if request should be cached (non-js, non-sw)
function shouldHandleRequest(url) {
  try {
    const u = new URL(url, self.location.href);
    // skip same-origin JS files and the service worker script itself
    if (u.pathname.endsWith('.js') || u.pathname === '/sw.js') return false;
    return ASSET_EXTENSIONS_TO_CACHE.some(ext => u.pathname.endsWith(ext));
  } catch (e) {
    return false;
  }
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Add the explicit list first
      try {
        await cache.addAll(PRECACHE_URLS);
      } catch (e) {
        // ignore failures for individual files
        console.warn('[SW] precache error', e);
      }
      return;
    })
  );
});

self.addEventListener('activate', (event) => {
  // remove old caches
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  if (!shouldHandleRequest(req.url)) {
    // for non-targeted resources, let network handle them (no interference with JS)
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) return cached;

      try {
        const response = await fetch(req);
        // only cache successful responses
        if (response && response.status === 200) {
          cache.put(req, response.clone()).catch(() => {});
        }
        return response;
      } catch (e) {
        // if network fails and we had no cache, return a fallback Response or error
        return new Response('', { status: 504, statusText: 'Gateway Timeout' });
      }
    })
  );
});