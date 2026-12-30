/* MMT Gratis - service worker (versi c0aa334b7e) : aplikasi tetap terbuka tanpa sinyal */
const CACHE='mmt-gratis-c0aa334b7e',FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mmt-gratis-')&&x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()} /* cache model AI (mmt-ai-*) tidak ikut dihapus saat aplikasi diperbarui */);
const AI='mmt-ai-1',AI_HOST=/(^|\.)staticimgly\.com$/; /* model hapus-background: diunduh sekali, dipakai terus walau aplikasi diperbarui */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method==='GET'&&!e.request.headers.has('range')&&(AI_HOST.test(u.hostname)||(u.hostname==='cdn.jsdelivr.net'&&/@imgly\/|onnxruntime/.test(u.pathname))||(u.origin===location.origin&&/\/ai\//.test(u.pathname)))){e.respondWith(caches.open(AI).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}))));return}
 if(e.request.method!=='GET'||u.origin!==location.origin)return; /* server Apps Script & CDN tidak di-cache */
 /* cache dulu (langsung terbuka walau sinyal lemah), lalu diperbarui di belakang layar; versi baru diberitahukan lewat banner "Muat ulang" */
 const segar=fetch(e.request).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r});
 e.waitUntil(segar.then(()=>{},()=>{}));
 e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'}).then(c=>c||segar.catch(()=>caches.match('./index.html'))))});
