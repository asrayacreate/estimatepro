/* EstimatePro ERP — offline service worker
   Strategy: network-first for the app document (so updates appear),
   cache-first for static assets (icons, fonts, Excel engine). */
const CACHE = "estimatepro-v45";
const XLSX = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
const ASSETS = ["app", "./", "agadi/agadi.css?v=45", "agadi/agadi.js?v=45", "ghar", "namuna", "gallery.js?v=45", "ghar-lang.js?v=45", "lang-ne.js?v=45", "house.js?v=45", "ghar-more.js?v=45", "ghar-menu.js?v=45", "intro.js?v=45", "menu.js?v=45", "reno.js?v=45", "app-credit.css?v=45", "ghar-parts.js?v=45", "agadi/logo.webp", "manifest.json",
  "ghar-img/prerak-2-6.webp", "ghar-img/towerb-2-6.webp", "ghar-img/prerak-1-6.webp",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
// other sites this app loads files from; anything else is left alone
const CDN = ["cdnjs.cloudflare.com", "fonts.googleapis.com", "fonts.gstatic.com"];

// The host keeps its own copy of a page for some minutes and "no-cache" does not
// get past it, so our own files are asked for under an address it has not stored.
function fresh(address) {
  const u = new URL(address);
  if (u.origin === location.origin) u.searchParams.set("_", Date.now());
  return u.href;
}
function plain(address) {
  const u = new URL(address);
  u.searchParams.delete("_");
  return u.href;
}

self.addEventListener("install", e => {
  self.skipWaiting();
  // one missing file must not stop the others from being saved
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([
    ...ASSETS.map(a => fetch(fresh(new URL(a, location.href).href), { cache: "no-cache" })
      .then(r => { if (r.ok) return c.put(a, r); }).catch(() => {})),
    fetch(XLSX, { mode: "no-cors" }).then(r => c.put(XLSX, r)).catch(() => {})
  ])));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim()).then(() => { renew(); })
  );
});

// The website's front page and the homeowner's page left open from an older version are loaded again. A page of today
// answers with its number (agadi.js, ghar-menu.js); one from before that can't answer. The contractor's app is left alone: somebody may be at work in it.
function renew() {
  const now = +CACHE.split("-v")[1];
  return self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(all => all
    .filter(c => /^\/(ghar(\.html)?|index(\.html)?)?$/.test(new URL(c.url).pathname))
    .forEach(c => {
      const ch = new MessageChannel();
      const late = setTimeout(() => c.navigate(c.url).catch(() => {}), 8000);
      ch.port1.onmessage = e => {
        clearTimeout(late);
        if (+e.data < now) c.navigate(c.url).catch(() => {});
      };
      c.postMessage("ep-version", [ch.port2]);
    })).catch(() => {});
}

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
      // asks the server every time, so a new version shows at once
      fetch(fresh(req.url), { cache: "no-cache", credentials: "same-origin" }).then(res => {
        if (res.redirected) return Response.redirect(plain(res.url));
        const copy = res.clone();
        if (res.ok) caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("app")))
    );
    return;
  }

  // Our own scripts and styles change with the page: network-first as well.
  if (url.origin === location.origin && /\.(js|css)$/.test(url.pathname)) {
    e.respondWith(
      fetch(fresh(req.url), { cache: "no-cache" }).then(res => {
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
