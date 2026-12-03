const CACHE_NAME = 'food-menu-v3';
const ASSETS = ['./', './index.html', './manifest.json'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS))); });
self.addEventListener('activate', (e)
