/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

/* ==========================================================================
   SHRI VITTAM — Versioned Offline-First Service Worker
   Uses strictly relative paths (./) for GitHub Pages subpath compatibility.
   ========================================================================== */

const CACHE_NAME = 'shriradhakrishna-vittam-v1.3.0-20261230-c20261230';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './favicon.svg',
  './assets/icons/icon-512.png',
  './assets/icons/icon-192.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/shriradhakrishna-vittam-logo.svg',
  './assets/icons/shriradhakrishna-vittam-icon.svg',
  './css/styles.css',
  './css/print.css',
  './js/i18n.js',
  './js/format.js',
  './js/crypto.js',
  './js/db.js',
  './js/calc.js',
  './js/charts.js',
  './js/renderers.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Only cache same-origin app assets; never intercept external APIs
  if (url.origin !== self.location.origin) {
    event.respondWith(fetch(req).catch(() => caches.match(req, { ignoreSearch: true })));
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached || caches.match('./index.html'));
      return cached || networkFetch;
    })
  );
});
