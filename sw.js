const CACHE_NAME = 'voley-lab-pro-v31.4-order-opt';
const APP_SHELL = [
'./',
'./index.html',
'./exercises-db.js',
'./manifest.json',
'./offline.html',
'./widgets/template.json',
'./widgets/data.json',
'./icons/icon-192x192.png',
'./icons/icon-512x512.png',
'./icons/icon-maskable-512x512.png'
];
const EXTERNAL_ASSETS = [
'https://cdn.tailwindcss.com',
'https://cdn.jsdelivr.net/npm/chart.js',
'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Oswald:wght@500;600;700&display=swap'
];
self.addEventListener('install', (event) => {
event.waitUntil(
caches.open(CACHE_NAME).then(async (cache) => {
await cache.addAll(APP_SHELL);
await Promise.allSettled(
EXTERNAL_ASSETS.map(async (assetUrl) => {
try {
const resp = await fetch(assetUrl, { mode: 'cors' });
if (resp && resp.status === 200) {
await cache.put(assetUrl, resp);
}
} catch (e) {}
})
);
self.skipWaiting();
})
);
});
self.addEventListener('activate', (event) => {
event.waitUntil(
caches.keys().then((keys) =>
Promise.all(
keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
)
)
);
self.clients.claim();
});
self.addEventListener('message', (event) => {
if (event.data && event.data.type === 'SKIP_WAITING') {
self.skipWaiting();
}
});
// Background Sync API
self.addEventListener('sync', (event) => {
if (event.tag === 'sync-bitacora-ua') {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => cache.add('./index.html'))
);
}
});
// Periodic Background Sync API
self.addEventListener('periodicsync', (event) => {
if (event.tag === 'update-rutina-daily') {
event.waitUntil(
caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
);
}
});
// Web Push Notifications API
self.addEventListener('push', (event) => {
const data = event.data ? event.data.json() : {};
const title = data.title || 'VOLEY LAB PRO v31.4';
const options = {
body: data.body || 'Tienes una sesión de entrenamiento o registro de carga pendiente.',
icon: './icons/icon-192x192.png',
badge: './icons/icon-192x192.png',
vibrate: [150, 75, 150],
data: { url: data.url || './?tab=rutina' }
};
event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener('notificationclick', (event) => {
event.notification.close();
const targetUrl = (event.notification.data && event.notification.data.url) || './';
event.waitUntil(clients.openWindow(targetUrl));
});
self.addEventListener('fetch', (event) => {
if (event.request.method !== 'GET') return;
const url = new URL(event.request.url);
if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
if (url.pathname.startsWith('/.well-known/')) return;
// Network-First para navegación HTML (siempre intenta traer la última versión y respalda offline)
if (event.request.mode === 'navigate') {
event.respondWith(
fetch(event.request)
.then((response) => {
if (response && response.status === 200) {
const copy = response.clone();
caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
}
return response;
})
.catch(() =>
caches.match('./index.html').then((cached) => cached || caches.match('./offline.html'))
)
);
return;
}
// Cache-First puro para librerías CDN, fuentes e iconos inmutables (arranque instantáneo y mínimo consumo de batería)
const isImmutableCdnOrAsset =
url.hostname.includes('cdn.') ||
url.hostname.includes('cdnjs.') ||
url.hostname.includes('fonts.googleapis.com') ||
url.hostname.includes('fonts.gstatic.com') ||
url.pathname.includes('/icons/') ||
url.pathname.includes('/screenshots/');
if (isImmutableCdnOrAsset) {
event.respondWith(
caches.match(event.request).then((cachedResponse) => {
if (cachedResponse) return cachedResponse;
return fetch(event.request).then((networkResponse) => {
if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
const copy = networkResponse.clone();
caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
}
return networkResponse;
});
})
);
return;
}
// Stale-While-Revalidate para recursos internos dinámicos (JSON/widgets)
event.respondWith(
caches.match(event.request).then((cachedResponse) => {
const fetchPromise = fetch(event.request)
.then((networkResponse) => {
if (networkResponse && networkResponse.status === 200 && networkResponse.type !== 'opaque') {
const responseClone = networkResponse.clone();
caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
}
return networkResponse;
})
.catch(() => cachedResponse);
return cachedResponse || fetchPromise;
})
);
});