/* EstimatePro ERP — offline service worker
   Strategy: network-first for the app document (so updates appear),
   cache-first for static assets (icons, fonts, Excel engine). */
const CACHE = "estimatepro-v3";
const XLSX = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
const ASSETS = ["./", "ghar", "lang-ne.js", "manifest.json",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
// other sites this app loads files from; anything else is left alone
const CDN = ["cdnjs.cloudflare.com", "fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  self.skipWaiting();
  // one missing file must not stop the others from being saved
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([
    ...ASSETS.map(a => c.add(a).catch(() => {})),
    fetch(XLSX, { mode: "no-cors" }).then(r => c.put(XLSX, r)).catch(() => {})
  ])));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !CDN.includes(url.hostname)) return;

  // App document / navigations: network-first, fall back to cache.
  const isDoc = req.mode === "navigate" ||
    (req.headers.get("accept") || "").includes("text/html");
  if (isDoc) {
    e.respondWith(
      // "no-cache" asks the server every time, so a new version shows at once
      fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(res => {
        if (res.redirected) return Response.redirect(res.url);
        const copy = res.clone();
        if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match("./")))
    );
    return;
  }

  // Our own scripts change with the page: network-first as well.
  if (url.origin === location.origin && url.pathname.endsWith(".js")) {
    e.respondWith(
      fetch(req.url, { cache: "no-cache" }).then(res => {
        const copy = res.clone();
        if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  // Static assets: cache-first, then network (and cache it).
  e.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      const copy = res.clone();
      if (res.ok || res.type === "opaque") caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }))
  );
});
