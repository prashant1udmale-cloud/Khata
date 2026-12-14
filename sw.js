// Keeps the app and the Excel reader on the phone so it works without internet.
const CACHE='khata-v10';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const EXCEL='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{
  await c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})));
  await c.add(new Request(EXCEL,{mode:'no-cors'})).catch(()=>{});
  await self.skipWaiting();
})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(n=>n.startsWith('khata-')&&n!==CACHE).map(n=>caches.delete(n))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request.url,{ignoreSearch:true}).then(hit=>hit||fetch(e.request)));
});
