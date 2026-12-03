try{importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js")}catch(e){}
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(function () {
      return new Response("<meta name=viewport content='width=device-width'><p style='font-family:sans-serif;padding:24px'>Pas de connexion internet. Reconnecte-toi puis réessaie. 📶</p>", { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }));
  }
});

