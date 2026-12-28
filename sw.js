'use strict';
/* Offline after first load (airport). Network-first: online always gets
   the newest build (stale-while-revalidate served the previous version
   and raced on reload); cache is the no-signal fallback. */
const CACHE='rayneo-v2';
const FILES=['./','index.html','app.js','qr.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(
    ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    try{
      const r=await fetch(e.request);
      if(r.ok)await c.put(e.request,r.clone());
      return r;
    }catch(err){
      const hit=await c.match(e.request,{ignoreSearch:true});
      if(hit)return hit;
      throw err;
    }
  }));
});
