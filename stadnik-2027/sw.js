const CACHE_NAME = "stadnik-2027-v18";
const APP_SHELL = [
  "./",
  "./index.html",
  "./calendar.html",
  "./stadnik-cover-2027(1).jpg",
  "./style.css",
  "./app.js",
  "./manifest.webmanifest",
  "./app-icon.svg",
  "../assets/branding/ru/stadnik-icon.svg",
  "../images/day-01-question.svg",
  "../images/day-02-opinion.svg",
  "../images/day-03-route.svg"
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
