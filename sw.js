// Offline-Funktion: Die App und ihre Styles und Schriften liegen nach dem ersten Besuch im Browser.
const PREFIX = 'svg-color-offline-';
const CACHE = PREFIX + '4';
const APP = ['./', 'app-shell.css', 'app-shell.js', 'manifest.webmanifest', 'manifest.en.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
    'icons/apple-touch-icon.png'];
const TAILWIND = 'https://cdn.tailwindcss.com/';
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
const EXTERNAL = ['cdn.tailwindcss.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

const usable = (response) => response && (response.ok || response.type === 'opaque');

async function precache() {
    const cache = await caches.open(CACHE);
    await cache.addAll(APP);
    const script = await fetch(TAILWIND, { mode: 'no-cors' });
    await cache.put(TAILWIND, script);
    const sheet = await fetch(FONT_CSS);
    const files = [...(await sheet.clone().text()).matchAll(/url\((https:[^)]+)\)/g)].map((match) => match[1]);
    await cache.put(FONT_CSS, sheet);
    await cache.addAll([...new Set(files)]);
}

self.addEventListener('install', (event) => event.waitUntil(precache().then(() => self.skipWaiting())));

self.addEventListener('activate', (event) => event.waitUntil((async () => {
    // Beide Apps teilen sich die Domain: nur eigene alte Caches entfernen.
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith(PREFIX) && name !== CACHE).map((name) => caches.delete(name)));
    await self.clients.claim();
})()));

self.addEventListener('fetch', (event) => {
    const request = event.request;
    const url = new URL(request.url);
    const own = url.origin === self.location.origin;
    if (request.method !== 'GET' || (!own && !EXTERNAL.includes(url.hostname))) return;

    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(request, { ignoreSearch: own, ignoreVary: true });
        const network = fetch(request).then((response) => {
            if (usable(response)) cache.put(request, response.clone());
            return response;
        });
        // Eigene Dateien: erst das Netz, damit Änderungen sofort ankommen. Fremde: erst der Cache.
        if (own) return network.catch(() => cached || Response.error());
        if (cached) {
            event.waitUntil(network.catch(() => {}));
            return cached;
        }
        return network;
    })());
});
