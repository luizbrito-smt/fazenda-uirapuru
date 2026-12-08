"use strict";
const CACHE='agro-ui22-'+self.registration.scope+'-v1';
const FILES=["./", "index.html", "pwa.js", "manifest.webmanifest", "icon-512.png", "icon-192.png", "icon-180.png", "banner.png", "hero.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('agro-ui22-'+self.registration.scope+'-')&&k!==CACHE).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match('index.html'))));return}
const allowed=new Set(FILES.map(p=>new URL(p,self.registration.scope).href));if(allowed.has(url.href))e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));
});
