/* Keeps a copy of the page so it opens without internet. Online, it always asks for the newest page first. */
var C='his-desk-private-2',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return skipWaiting()}))});
addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('his-desk-')===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return clients.claim()}))});
addEventListener('fetch',function(e){var u=new URL(e.request.url);
if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(function(r){if(r.ok||r.type==='opaque'){var k=r.clone();caches.open(C).then(function(c){c.put(e.request,k)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||(e.request.mode==='navigate'?caches.match('./'):Response.error())})}))});
