// Al publicar cambios, sube este número
const V='recetas-v5',L='lector-v1',P='recetas-fotos',BASE=['./','index.html','app.js','productos.js','platos.js','recetas.js','fotos.js','lector.js','manifest.webmanifest','icono-192.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('recetas-')&&x!==V&&x!==P).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const lec=u.pathname.includes('/lector/'),fot=u.pathname.includes('/fotos/');
  const guarda=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(lec?L:fot?P:V).then(x=>x.put(e.request,c)))}return r};
  // el lector pesa y no cambia: primero la copia; el resto, primero la red
  e.respondWith(lec||fot?caches.match(e.request).then(r=>r||fetch(e.request).then(guarda)):fetch(e.request).then(guarda).catch(()=>caches.match(e.request)));
});
