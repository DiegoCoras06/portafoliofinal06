/* Service worker: el portafolio funciona sin conexión */
const CACHE = "dc-portafolio-v6";
const CORE = [
  "./", "index.html", "style.css", "script.js", "data.js", "i18n.js", "lab.js", "immersive.js", "immersive.css", "manifest.webmanifest",
  "vendor/three.min.js", "assets/diego.jpg", "assets/diego.webp", "assets/logo-personal.png",
  "assets/icon-192.png", "assets/Diego_Coras_CV_ES.pdf"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return; // GitHub API y fuentes van directo a la red
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || (req.mode === "navigate" && !url.pathname.includes("/trabajos/") ? caches.match("index.html") : Response.error())))
  );
});
