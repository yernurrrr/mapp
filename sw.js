const CACHE_NAME = 'map-cache-v1';
// Список всех файлов, которые нужно сохранить для оффлайн-работы
const FILES_TO_CACHE = [
  '.', // Это означает сам index.html
  'index.html',
  'map.jpg',
  'background.jpg',
  'icon-192.png',
  'manifest.json'
];

// Установка: открываем кэш и добавляем в него все наши файлы
self.addEventListener('install', (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[ServiceWorker] Кэширование файлов');
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Активация: удаляем старые кэши, если они есть
self.addEventListener('activate', (evt) => {
  evt.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          console.log('[ServiceWorker] Удаление старого кэша', key);
          return caches.delete(key);
        }
      }));
    })
  );
  self.clients.claim();
});

// Fetch: Перехватываем запросы.
// Сначала ищем в кэше, и только если не нашли - идем в интернет.
self.addEventListener('fetch', (evt) => {
  evt.respondWith(
    caches.match(evt.request).then((response) => {
      return response || fetch(evt.request);
    })
  );
});
