// Service worker mínimo: só permite instalar o site como app. Não guarda cache, então cada abertura pega a versão nova.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
