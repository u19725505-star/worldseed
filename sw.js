const CACHE = "worldseed-shell-v39";
const SHELL = [
  "./", "./index.html", "./math.html", "./science.html",
  "./world.html", "./learning-universe.html", "./college-exam.html", "./dedication.html", "./demo.html",
  "./styles.css?v=26", "./challenge-bank.js?v=2", "./science-challenge.js?v=3", "./site.js?v=3", "./language-bridge.js?v=9", "./math-challenge.js?v=1", "./learning.js?v=2", "./demo.js?v=19", "./manifest.webmanifest"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  // Language Bridge must always be fetched directly from the server. Do not
  // let an installed service worker serve an older language page to returning
  // Safari/iPad users, even when an older shell cache is still present.
  if (url.pathname === "/language.html") return;

  event.respondWith((async () => {
    // Always ask the server for HTML first. This prevents an old cached page
    // from hiding newly published dedication content on a returning device.
    if (request.mode === "navigate" || /\\.html$/i.test(url.pathname)) {
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response.ok) {
          const copy = response.clone();
          const cache = await caches.open(CACHE);
          await cache.put(request, copy);
        }
        return response;
      } catch {
        const cached = await caches.match(request, { ignoreSearch: true });
        if (cached) return cached;
        return (await caches.match("./index.html")) ||
          new Response("WORLDSEED is offline. Please reconnect and try again.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
      }
    }

    // JavaScript controls language selectors and handlers. Fetch it from the
    // server first; only use an exact-URL cached copy as an offline fallback.
    // Do not ignore query strings for executable code.
    if (/\.m?js$/i.test(url.pathname)) {
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response.ok) {
          const copy = response.clone();
          const cache = await caches.open(CACHE);
          await cache.put(request, copy);
        }
        return response;
      } catch {
        const cachedScript = await caches.match(request);
        if (cachedScript) return cachedScript;
        return new Response("This script is unavailable offline. Reconnect and reload WORLDSEED.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    }

    const cached = await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy));
      }
      return response;
    } catch {
      return new Response("This resource is temporarily unavailable offline.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
