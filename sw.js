'use strict';
const prefix = 'mi-primer-arabe-';
const version = `${prefix}v19`;
const root = new URL(self.registration.scope);
const files = ['./','./index.html','./style.css','./app.js','./arabic.woff','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./fichas-arabe-a4.pdf']
  .map(path => new URL(path, root).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files.map(url => new Request(url,{cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version).map(key => caches.delete(key)))).then(() => clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.href.startsWith(root.href)) return;
  if (event.request.mode === 'navigate') {
    if (url.href === new URL('./fichas-arabe-a4.pdf', root).href) {
      event.respondWith(caches.open(version).then(cache => cache.match(url.href)).then(cached => cached || fetch(event.request)));
      return;
    }
    if (![root.pathname, `${root.pathname}index.html`].includes(url.pathname)) return;
    event.respondWith(fetch(event.request).catch(() => caches.open(version).then(cache => cache.match(files[0]))));
  } else if (files.includes(url.href)) {
    event.respondWith(caches.open(version).then(cache => cache.match(event.request)).then(cached => cached || fetch(event.request)));
  }
});
