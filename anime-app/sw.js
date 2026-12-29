'use strict';
var CACHE_NAME = 'noir-anime-shell-v2';
var ROOT = new URL('./', self.location.href);
var SHELL = ['.', 'index.html', 'styles.css', 'core.js', 'loader.js', 'app-1.part', 'app-2.part', 'app-3.part', 'app-4.part', 'manifest.webmanifest', 'icon.svg'].map(function (path) { return new URL(path, ROOT).href; });

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) { return cache.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) { return key.indexOf('noir-anime-shell-') === 0 && key !== CACHE_NAME; }).map(function (key) { return caches.delete(key); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; // API and media remain network-only.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(function (response) {
      if (response && response.ok) { var copy = response.clone(); caches.open(CACHE_NAME).then(function (cache) { cache.put(new URL('index.html', ROOT).href, copy); }); }
      return response;
    }).catch(function () { return caches.match(new URL('index.html', ROOT).href); }));
    return;
  }
  if (SHELL.indexOf(request.url) >= 0) {
    event.respondWith(caches.match(request).then(function (cached) { return cached || fetch(request); }));
  }
});
