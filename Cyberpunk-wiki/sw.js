const CACHE = "night-city-v1";
const FICHIERS = [
  "./",
  "index.html",
  "css/style.css",
  "js/data.js",
  "js/app.js",
  "icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)));
});

self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});