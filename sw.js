// Service Worker لتطبيق Xpower3
const CACHE_NAME = 'xpower-v1';
const urlsToCache = [
  './',
  './Xpower3.html',
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/lucide@latest'
];

// تثبيت الـ Service Worker وتخزين الملفات الأساسية
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting(); // تفعيل التحديثات فوراً
});

// تفعيل الـ Service Worker وحذف الكاش القديم
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// اعتراض الطلبات وتقديم الملفات من الكاش إذا كانت متاحة
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // إذا وجدنا الملف في الكاش، نرجعه
        if (response) {
          return response;
        }
        // وإلا نجلبه من الشبكة
        return fetch(event.request);
      })
  );
});