// Shift Fordham staff service worker.
// Network-first/no asset cache: Firestore data must remain live.
const CACHE_NAME = 'fordham-staff-v5-current-month-navigation';

self.addEventListener('install', () => {
  // Do not skip waiting automatically. The app shows
  // “Update available – Reload” and activates on user request.
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
