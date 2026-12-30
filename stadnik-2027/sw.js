const CACHE_NAME = "stadnik-2027-v37-title-margins";
const APP_SHELL = [
  "./",
  "./index.html",
  "./calendar.html",
  "./style.css",
  "./app.js",
  "./manifest.webmanifest",
  "./app-icon.svg",
  "./01-jan.jpg",
  "./02-feb.jpg",
  "./03-mar.jpg",
  "./04-apr.jpg",
  "./05-may.jpg",
  "./06-jun.jpg",
  "./07-jul.jpg",
  "./08-aug.jpg",
  "./09-sep.jpg",
  "./10-oct.jpg",
  "./11-nov.jpg",
  "./12-dec.jpg",
  "./art/03.jpg",
  "./art/04.jpg",
  "./art/05.jpg",
  "./file_0000000011549246bb5b8d61219c2f0f.png",
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Не срываем установку всего приложения из-за одного недоступного ресурса.
    await Promise.all(APP_SHELL.map(async path => {
      try {
        const response = await fetch(path, { cache: "reload" });
        if (response.ok) await cache.put(path, response);
      } catch (error) {
        console.warn("СТАДНИК: ресурс пока не закэширован:", path, error);
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("stadnik-2027-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const response = await fetch(request, { cache: "no-store" });
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") return caches.match("./index.html");
      throw error;
    }
  })());
});
