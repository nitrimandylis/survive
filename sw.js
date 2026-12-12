// survive service worker.
// Strategy: network first, cache as fallback.
// Online, you always get the newest version. Offline, you get the last copy.

const CACHE_NAME = "survive-v1";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

// On install, save the app files.
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(APP_FILES);
    })
  );
  self.skipWaiting();
});

// On activate, delete caches from older versions.
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      const oldNames = names.filter(function (name) {
        return name !== CACHE_NAME;
      });
      return Promise.all(oldNames.map(function (name) {
        return caches.delete(name);
      }));
    })
  );
  self.clients.claim();
});

// Every request (including the Fontshare font): try the network,
// store a fresh copy, and fall back to the stored copy when offline.
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") {
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, copy);
        });
        return response;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});
