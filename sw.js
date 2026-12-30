/* From Zero service worker template.
   build-sw.py fills in the cache name and the file list, then writes sw.js.
   Do not edit sw.js by hand. */
const CACHE = 'fromzero-7c1a4e02b9d3';
const PRECACHE = [
  "./",
  "ar/",
  "en/",
  "ar/index.html",
  "ar/library.html",
  "ar/manifest.webmanifest",
  "assets/app.js",
  "assets/content/ar.js",
  "assets/content/en.js",
  "assets/content/library-ar.js",
  "assets/content/library-en.js",
  "assets/fonts.css",
  "assets/fonts/cairo-0d2badd451.woff2",
  "assets/fonts/cairo-c23228f017.woff2",
  "assets/fonts/cairo-eb4f7cdabc.woff2",
  "assets/fonts/ibmplexsans-0564cf0e90.woff2",
  "assets/fonts/ibmplexsans-632855d1d7.woff2",
  "assets/fonts/ibmplexsans-868a235a9c.woff2",
  "assets/fonts/ibmplexsans-92e63ec106.woff2",
  "assets/fonts/ibmplexsans-a6dd227681.woff2",
  "assets/fonts/ibmplexsans-c73940f4fb.woff2",
  "assets/fonts/ibmplexsansarabic-035d74b2ed.woff2",
  "assets/fonts/ibmplexsansarabic-0e94089077.woff2",
  "assets/fonts/ibmplexsansarabic-18d7cee568.woff2",
  "assets/fonts/ibmplexsansarabic-215a0591c7.woff2",
  "assets/fonts/ibmplexsansarabic-5d0529032f.woff2",
  "assets/fonts/ibmplexsansarabic-6e5f25ddcf.woff2",
  "assets/fonts/ibmplexsansarabic-9b30723842.woff2",
  "assets/fonts/ibmplexsansarabic-9d7d8908d8.woff2",
  "assets/fonts/ibmplexsansarabic-a9185001b7.woff2",
  "assets/fonts/ibmplexsansarabic-a97c521ebc.woff2",
  "assets/fonts/ibmplexsansarabic-cc13efa996.woff2",
  "assets/fonts/ibmplexsansarabic-db06a84a49.woff2",
  "assets/fonts/ibmplexsansarabic-e55808264f.woff2",
  "assets/fonts/ibmplexsansarabic-eba725cde3.woff2",
  "assets/fonts/ibmplexsansarabic-f4165af5fe.woff2",
  "assets/fonts/ibmplexsansarabic-fe99832443.woff2",
  "assets/icons/adaptive-background-512.png",
  "assets/icons/adaptive-foreground-432.png",
  "assets/icons/apple-touch-icon-180.png",
  "assets/icons/icon-1024.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-384.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png",
  "assets/languages.js",
  "assets/library.js",
  "assets/share-image.js",
  "assets/site.css",
  "en/index.html",
  "en/library.html",
  "en/manifest.webmanifest",
  "index.html",
  "manifest.webmanifest",
  "offline.html"
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(PRECACHE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* the offline screen is served for any address, so its relative links need a
   base pointing at the site root rather than at whatever path was requested */
function offlineResponse() {
  return caches.match(new URL('offline.html', self.registration.scope).href).then(function (res) {
    if (!res) {
      return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
    return res.text().then(function (html) {
      const base = '<base href="' + self.registration.scope + '">';
      return new Response(html.replace('<head>', '<head>' + base), {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      });
    });
  });
}

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        /* a directory address is also stored under its index file */
        const asIndex = url.pathname.endsWith('/') ? url.href + 'index.html' : url.href;
        return caches.match(asIndex, { ignoreSearch: true }).then(function (alt) {
          if (alt) return alt;
          return fetch(req).catch(offlineResponse);
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
    })
  );
});
