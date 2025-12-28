const CACHE_NAME = 'gourmet-app-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './main.html',
  './signup.html',
  './forgot-password.html',
  './otp_verify.html',
  './reset_password.html',
  './onboarding.html',
  './home.html',
  './social.html',
  './search.html',
  './memories.html',
  './edit.html',
  './profile.html',
  './payment.html',
  './message.html',
  './style.css',
  './main.js',
  'https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css'
];

// 1. 安裝 Service Worker 並快取所有檔案
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Caching all app shell');
        return cache.addAll(ASSETS_TO_CACHE);
      })
  );
});

// 2. 啟動並清除舊快取
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    })
  );
  return self.clients.claim();
});

// 3. 攔截請求 (優先使用快取，失敗才用網路)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        return response || fetch(event.request);
      })
  );
});