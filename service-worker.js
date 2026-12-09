const CACHE_NAME = "hfolio-cache-v36";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./experience.html",
  "./projects.html",
  "./portfolio.html",
  "./pension-house-details.html",
  "./lakambini-details.html",
  "./bohol-island-tours-details.html",
  "./bodare-mpc-details.html",
  "./tau-delta-phi-details.html",
  "./food-park-portal-details.html",
  "./pickleball-portal-details.html",
  "./real-estate-finder-details.html",
  "./bohol-oversea-commercial-details.html",
  "./unifiedar-details.html",
  "./tapstemco-details.html",
  "./roxas-water-district-details.html",
  "./labason-water-district-details.html",
  "./contact.html",
  "./offline.html",
  "./favicon.ico",
  "./css/styles.css",
  "./js/app.js",
  "./js/render.js",
  "./js/pension-gallery.js",
  "./js/lakambini-gallery.js",
  "./js/bohol-tours-gallery.js",
  "./js/bodare-mpc-gallery.js",
  "./js/tau-delta-phi-gallery.js",
  "./js/food-park-portal-gallery.js",
  "./js/pickleball-portal-gallery.js",
  "./js/real-estate-finder-gallery.js",
  "./js/bohol-oversea-commercial-gallery.js",
  "./js/unifiedar-gallery.js",
  "./js/tapstemco-gallery.js",
  "./js/roxas-gallery.js",
  "./js/labason-gallery.js",



  "./assets/data/resume.json",
  "./manifest.json",
  "./assets/icons/favicon-16.png",
  "./assets/icons/favicon-32.png",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/images/profile.jpg"
];

function precacheAssets(cache) {
  return Promise.all(
    CORE_ASSETS.map(function (url) {
      return cache.add(url).catch(function () {
        // Skip missing optional assets so one 404 does not break install.
      });
    })
  );
}

function isAppShellRequest(request) {
  if (request.mode === "navigate") {
    return true;
  }
  return /\.(?:html|css|js|json)$/i.test(new URL(request.url).pathname);
}

function networkFirst(request) {
  // cache: 'no-cache' revalidates with the server so updated pages/JSON win
  // over a stale browser or CDN copy while still allowing 304 responses.
  return fetch(request, { cache: "no-cache" }).then(function (response) {
    if (response && response.ok) {
      const responseClone = response.clone();
      caches.open(CACHE_NAME).then(function (cache) {
        cache.put(request, responseClone);
      });
    }
    return response;
  }).catch(function () {
    return caches.match(request).then(function (cached) {
      if (cached) {
        return cached;
      }
      if (request.mode === "navigate") {
        return caches.match("./offline.html");
      }
      return new Response("", { status: 503, statusText: "Offline" });
    });
  });
}

function cacheFirst(request) {
  return caches.match(request).then(function (cached) {
    if (cached) {
      return cached;
    }
    return fetch(request).then(function (response) {
      if (response && response.ok) {
        const responseClone = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, responseClone);
        });
      }
      return response;
    });
  });
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(precacheAssets).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (key) {
            return key !== CACHE_NAME;
          })
          .map(function (oldKey) {
            return caches.delete(oldKey);
          })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") {
    return;
  }

  const requestUrl = new URL(event.request.url);

  // Never cache the contact API: CSRF tokens, CAPTCHA images and session state
  // must always come from the server.
  if (requestUrl.origin === self.location.origin && /\/api\//.test(requestUrl.pathname)) {
    event.respondWith(
      fetch(event.request).catch(function () {
        return new Response(
          JSON.stringify({ success: false, message: "You appear to be offline. Please reconnect and try again." }),
          { status: 503, headers: { "Content-Type": "application/json; charset=utf-8" } }
        );
      })
    );
    return;
  }

  if (isAppShellRequest(event.request)) {
    event.respondWith(networkFirst(event.request));
    return;
  }

  event.respondWith(cacheFirst(event.request));
});
