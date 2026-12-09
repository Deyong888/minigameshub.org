// 2.0 batch 9: 运行时缓存加条目数上限与过期策略,避免无界增长。
// 导航缓存(网络优先,仅作离线回退):上限 50 条,预缓存的 5 个入口永不逐出。
// 运行时缓存(图片/脚本/样式/字体, SWR):上限 200 条 + 30 天过期(按响应
// Date 头判定;跨域不透明响应读不到 Date,只受条目数约束)。
// /game/* 外壳页仍按导航策略缓存(行为不变)。版本号 v2 -> v3,老缓存
// 在 activate 时清理。
const CACHE_NAME = 'minigameshub-v3';
const RUNTIME_CACHE = 'minigameshub-runtime-v3';
const ASSETS_TO_CACHE = ['/', '/search', '/manifest.json', '/favicon.svg', '/404'];
const MAX_NAV_ENTRIES = 50;
const MAX_RUNTIME_ENTRIES = 200;
const RUNTIME_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // 30 天

// 删掉最旧的条目,直到条目数回到上限以内;预缓存入口永不逐出。
async function trimCache(cache, maxEntries) {
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  let excess = keys.length - maxEntries;
  for (const request of keys) {
    if (excess <= 0) return;
    let pathname = '';
    try {
      pathname = new URL(request.url).pathname;
    } catch {
      // URL 解析失败也逐出(坏条目不留)
    }
    if (ASSETS_TO_CACHE.includes(pathname)) continue;
    await cache.delete(request);
    excess -= 1;
  }
}

// 按响应 Date 头判断是否超过 TTL;读不到 Date(不透明响应)视为未过期,
// 只受条目数约束。
function isStale(response, maxAgeMs) {
  const date = response.headers.get('date');
  if (!date) return false;
  const time = Date.parse(date);
  if (Number.isNaN(time)) return false;
  return Date.now() - time > maxAgeMs;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.allSettled(ASSETS_TO_CACHE.map((url) => cache.add(url)));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE) {
            return caches.delete(cacheName);
          }
          return Promise.resolve();
        })
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  let url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Navigation requests: network first, fall back to cache / 404
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
          void trimCache(cache, MAX_NAV_ENTRIES);
          return response;
        } catch (e) {
          const cached = await caches.match(request);
          if (cached) return cached;
          const fallback = await caches.match('/404');
          if (fallback) return fallback;
          throw e;
        }
      })()
    );
    return;
  }

  // Static assets (including cross-origin game thumbnails): stale-while-revalidate
  const dest = request.destination;
  if (dest === 'style' || dest === 'script' || dest === 'image' || dest === 'font') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(RUNTIME_CACHE);
        let cached = await cache.match(request);
        if (cached && isStale(cached, RUNTIME_MAX_AGE_MS)) {
          // 过期:删掉,当作未命中走网络
          await cache.delete(request);
          cached = undefined;
        }
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && (response.ok || response.type === 'opaque')) {
              cache.put(request, response.clone());
              void trimCache(cache, MAX_RUNTIME_ENTRIES);
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkPromise;
      })()
    );
    return;
  }

  // Everything else: network only (not intercepted)
});
