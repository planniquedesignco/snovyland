// No cache of tickets, credentials or customer data; verification must be live.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate'&&new URL(e.request.url).pathname.startsWith('/staff/'))e.respondWith(fetch(e.request).catch(()=>new Response('<!doctype html><meta name="viewport" content="width=device-width"><title>Offline</title><p>Internet connection required for admission checks. Reconnect and reload.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'}})))});
