const CACHE_NAME='loko-chef-v1';
const PRECACHE=['./','./index.html','./manifest.json'];
const ASSETS=[
  './assets/tacos.jpg','./assets/burrito.jpg','./assets/quesadilla.jpg',
  './assets/nachos.jpg','./assets/enchiladas.jpg','./assets/fajitas.jpg',
  './assets/chimichanga.jpg','./assets/wings.jpg','./assets/salad.jpg',
  './assets/tres-leches.jpg','./assets/churros.jpg','./assets/torta.jpg',
  './assets/empanadas.jpg','./assets/burger.jpg','./assets/soup.jpg',
  './assets/beverages.jpg','./assets/guacamole.jpg','./assets/flan.jpg'
];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll([...PRECACHE,...ASSETS])));
  self.skipWaiting();
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE_NAME).map(n=>caches.delete(n)))));
  self.clients.claim();
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(c=>{
    if(c)return c;
    return fetch(e.request).then(r=>{
      if(!r||r.status!==200||r.type!=='basic')return r;
      const clone=r.clone();
      caches.open(CACHE_NAME).then(c=>c.put(e.request,clone));
      return r;
    }).catch(()=>caches.match('./'));
  }));
});
