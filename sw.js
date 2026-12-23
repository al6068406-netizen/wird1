var F=['./','index.html','manifest.json','icon192.png','icon512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open('wird1').then(function(c){return c.addAll(F)}))});
self.addEventListener('fetch',function(e){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}))});
