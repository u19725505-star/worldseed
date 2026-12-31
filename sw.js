const CACHE = "worldseed-shell-v15";
const SHELL = [
  "./", "./index.html", "./math.html", "./science.html", "./language.html",
  "./world.html", "./learning-universe.html", "./dedication.html?v=15", "./demo.html",
  "./styles.css?v=15", "./site.js", "./learning.js", "./manifest.webmanifest"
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

  event.respondWith((async () => {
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
      // Only document navigations may fall back to the offline home page.
      // Never return HTML for a missing CSS, JavaScript, image, or font file.
      if (request.mode === "navigate") {
        return (await caches.match("./index.html")) ||
          new Response("WORLDSEED is offline. Please reconnect and try again.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
      }

      return new Response("This resource is temporarily unavailable offline.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
