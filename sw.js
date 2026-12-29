/* Coco 故事时间 — offline shell for the voice-first storybook.
   Bump CACHE_NAME whenever any precached file changes.
   Navigations prefer the network (so a new story version is picked up), while
   lesson assets are cache-first and work offline. External AI requests are never cached. */
const CACHE_NAME = "coco-story-v7";
const PRECACHE = [
  "./",
  "./index.html",
  "./story.css",
  "./src/app.js",
  "./src/art.js",
  "./src/curriculum.js",
  "./src/story-engine.js",
  "./src/story-scripts.js",
  "./src/lesson-guide.js",
  "./src/picture-books.js",
  "./src/picture-art.js",
  "./src/speech.js",
  "./src/ai-tutor.js",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("coco-") && key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstPage(request));
    return;
  }
  event.respondWith(cacheFirstAsset(request));
});

async function networkFirstPage(request) {
  const cache = await caches.open(CACHE_NAME);
  const pathname = new URL(request.url).pathname;
  const isAppShell = pathname.endsWith("/") || pathname.endsWith("/index.html");
  try {
    const fresh = await Promise.race([
      fetch(request),
      new Promise((_, reject) => setTimeout(() => reject(new Error("network timeout")), 2800)),
    ]);
    if (fresh && fresh.ok && isAppShell) {
      await cache.put("./index.html", fresh.clone());
    }
    if (fresh && fresh.ok) return fresh;
  } catch {
    // Offline or slow network: use the last complete offline page.
  }
  const cached = (await cache.match("./index.html")) || (await cache.match(request));
  return cached || new Response("Coco 暂时无法打开，请联网一次后再试。", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

async function cacheFirstAsset(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && response.ok) await cache.put(request, response.clone());
    return response;
  } catch {
    return new Response("", { status: 503, statusText: "offline" });
  }
}
