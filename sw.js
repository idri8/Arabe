'use strict';
const prefix = 'mi-primer-arabe-';
const version = `${prefix}v26`;
const root = new URL(self.registration.scope);
const sheetIds = ['letras', ...Array.from({length:28}, (_, i) => `letra-${i+1}`), 'numeros', 'animales', 'familia', 'colores', 'prueba', 'soluciones'];
const pdfs = new Set(['./fichas-arabe-a4.pdf', ...sheetIds.map(id => `./fichas/${id}.pdf`)].map(path => new URL(path, root).href));
const files = ['./','./index.html','./style.css?v=24','./app.js?v=25','./visor-fichas-v2.mjs','./fichas-img-v2-0.json','./fichas-img-v2-1.json','./fichas-img-v2-2.json','./fichas-img-v2-3.json','./fichas-img-v2-4.json','./fichas-img-v2-5.json','./fichas-img-v2-6.json','./fichas-vistas-v24.json','./arabic.woff','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png']
  .map(path => new URL(path, root).href).concat([...pdfs]);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files.map(url => new Request(url,{cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== version).map(key => caches.delete(key)))).then(() => clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !url.href.startsWith(root.href)) return;
  const pdfKey = url.search === '?v=24' ? new URL(url.pathname, root).href : url.href;
  if (pdfs.has(pdfKey)) {
    event.respondWith(cachedPdf(event.request, pdfKey));
    return;
  }
  if (event.request.mode === 'navigate') {
    if (![root.pathname, `${root.pathname}index.html`].includes(url.pathname)) return;
    event.respondWith(fetch(event.request).catch(() => caches.open(version).then(cache => cache.match(files[0]))));
  } else if (files.includes(url.href)) {
    event.respondWith(caches.open(version).then(cache => cache.match(event.request)).then(cached => cached || fetch(event.request)));
  }
});

// Native PDF viewers can request part of the file, including when offline.
async function cachedPdf(request, pdfKey) {
  const cache = await caches.open(version);
  const pdf = await cache.match(pdfKey);
  if (!pdf) return fetch(request);
  const range = request.headers.get('Range');
  if (!range) return pdf;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
  if (!match || !(match[1] || match[2])) return pdf;
  const blob = await pdf.blob();
  const start = match[1] ? Number(match[1]) : Math.max(0, blob.size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(blob.size - 1, Number(match[2])) : blob.size - 1;
  if (start >= blob.size || start > end) {
    return new Response(null, {status:416, headers:{'Content-Range':`bytes */${blob.size}`}});
  }
  return new Response(blob.slice(start, end + 1), {status:206, headers:{
    'Content-Type':'application/pdf', 'Accept-Ranges':'bytes',
    'Content-Length':String(end - start + 1), 'Content-Range':`bytes ${start}-${end}/${blob.size}`
  }});
}
