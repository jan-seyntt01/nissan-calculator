const CACHE_NAME = "loan-calculator-v3";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",

  "./css/bootstrap.min.css",
  "./m-design.css",

  "./js/bootstrap.bundle.min.js",
  "./m-function.js",

  "./fonts/BBHBogle-Regular.ttf",

  "./Images/AutoCentral.png",
  "./Images/nissan_bg.jpg",

  /* 🔥 PRINT IMAGES 🔥 */
  "./Images/logo-white1.png",
  "./Images/suzuki.png",
  "./Images/nissan.png",
  "./Images/subaru.png",
  "./Images/hyundai.png",
  "./Images/jmc.png",
  "./Images/gacmotor.png",
  "./Images/mg.png"
];

// Install
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

// Activate (clean old caches)
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch (offline-first)
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
