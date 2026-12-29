// Généré par source/construire.js : ne pas modifier à la main.
const V='blackjack-72b24e8d19',FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","fonts/figtree-latin-400-normal.woff2","fonts/figtree-latin-600-normal.woff2","fonts/figtree-latin-800-normal.woff2","fonts/yeseva-one-latin-400-normal.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('blackjack-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
