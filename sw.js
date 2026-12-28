const CACHE='arabkuest-static-20261228-30',CORE=['./','./kuest-polish.css?v=4','./estudio/','./estudio/data.js?v=3','./estudio/app.js?v=3','./palabra-del-dia/','./palabra-del-dia/daily.js?v=2','./grammar-lab.css?v=1','./grammar-terms.js?v=1','./grammar-lab.js?v=1','./index.html','./style.css?v=2','./academy.css?v=9','./focus-session.css?v=1','./base.js?v=7','./content.js?v=3','./academy.js?v=14','./app.js?v=13','./brand.svg?v=4','./manifest.webmanifest?v=4','./icon-192.png?v=4','./icon-512.png?v=4','./guias/estudio.css','./ejercicios/','./guias/transferir-progreso/','./guias/curso-aplicado/','./guias/curso-aplicado/practica.js?v=4',...['alfabeto','gramatica','vocabulario','biblioteca','faq','privacidad','terminos','cookies'].map(s=>'./'+s+'/')];
const SCOPE=self.registration.scope,core=new Set(CORE.map(p=>new URL(p,SCOPE).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(path=>new Request(new URL(path,SCOPE),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);for(const k of await caches.keys())if(k.startsWith('arabkuest-static-')&&k!==CACHE){const old=await caches.open(k);for(const req of await old.keys()){const u=new URL(req.url);if(u.pathname.startsWith('/guias/')&&u.pathname.endsWith('/')&&!(await cache.match(req)))await cache.put(req,await old.match(req));}await caches.delete(k)}await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
if(r.mode==='navigate'){u.search='';u.hash='';e.respondWith((async()=>{const c=await caches.open(CACHE);try{const fresh=await fetch(r,{cache:'no-cache'});if(fresh.ok)await c.put(u.href,fresh.clone());return fresh}catch{const hit=await c.match(u.href);return hit||new Response('Esta página necesita una primera visita con conexión. Vuelve a ArabKuest para consultar el material guardado.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})}})());return}
if(core.has(u.href))e.respondWith(caches.match(r,{cacheName:CACHE}).then(hit=>hit||fetch(r)));
});



