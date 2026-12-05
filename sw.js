try{importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js")}catch(e){}
var BAU_C="bau-v28";
self.addEventListener("install", function (e) { self.skipWaiting(); e.waitUntil(caches.open(BAU_C).then(function (c) { return c.addAll(["/espace/", "/icon.png"]); }).catch(function () {})); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n.indexOf("bau-") === 0 && n !== BAU_C; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (e.request.mode === "navigate") {
    var esp = u.origin === location.origin && u.pathname.indexOf("/espace") === 0;
    e.respondWith(fetch(e.request).then(function (r) {
      if (esp && r && r.ok) { var cp = r.clone(); caches.open(BAU_C).then(function (c) { c.put("/espace/", cp); }); }
      return r;
    }).catch(function () {
      return (esp ? caches.match("/espace/") : Promise.resolve(null)).then(function (m) {
        return m || new Response("<meta name=viewport content='width=device-width'><p style='font-family:sans-serif;padding:24px'>Pas de connexion internet. Reconnecte-toi puis réessaie. 📶</p>", { headers: { "Content-Type": "text/html; charset=utf-8" } });
      });
    }));
    return;
  }
  if (u.origin === location.origin && u.pathname === "/icon.png") {
    e.respondWith(caches.match("/icon.png").then(function (m) { return m || fetch(e.request); }));
  }
});

