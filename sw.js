const CACHE_NAME = 'dental-tools-hub-cache-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './chart.html',
  './eruption.html',
  './bmi.html',
  './reminder.html',
  './medical-form.html',
  './blog.html',
  './about.html',
  './contact.html',
  './css/style.css',
  './js/main.js',
  './js/chart.js',
  './js/eruption.js',
  './js/bmi.js',
  './js/reminder.js',
  './js/medical-form.js',
  './manifest.json'
];

// Install Event
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('SW: Caching static assets');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('SW: Clearing old cache', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Network first, fall back to cache strategy (to handle updates, with cache fallback offline)
self.addEventListener('fetch', (e) => {
  // Only handle GET requests and standard HTTP/HTTPS schemes (exclude chrome extension urls etc.)
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) {
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then((response) => {
        // Cache the newly retrieved resource
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(e.request, clone);
        });
        return response;
      })
      .catch(() => {
        // Offline: Fall back to cache
        return caches.match(e.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          
          // If a page is requested, could fallback to offline page if we had one
          // Return default response for other resources
        });
      })
  );
});
