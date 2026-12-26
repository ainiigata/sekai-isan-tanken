"use strict";
// This worker owns only the explicitly downloaded materials in this app's
// directory. Other GitHub Pages projects share the origin and Cache Storage.
const BASE = self.registration.scope;
const CACHE = "tanken.trips:" + BASE;

self.addEventListener("install",event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event => event.waitUntil(self.clients.claim()));

// The saved file is a complete GET. Media elements seek via single byte ranges.
async function partial(response,range) {
  const m = /^bytes=(\d*)-(\d*)$/i.exec(range.trim());
  if (!m || !m[1] && !m[2]) return response;
  const blob = await response.blob();
  const size = blob.size;
  const start = m[1] ? Number(m[1]) : Math.max(0,size-Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]),size-1) : size-1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || end<start || start>=size) {
    return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+size}});
  }
  const headers = new Headers(response.headers);
  headers.delete("Content-Encoding");
  headers.set("Accept-Ranges","bytes");
  headers.set("Content-Length",String(end-start+1));
  headers.set("Content-Range",`bytes ${start}-${end}/${size}`);
  return new Response(blob.slice(start,end+1,blob.type),{status:206,headers});
}
async function saved(request) {
  const path = new URL(request.url).pathname;
  const root = new URL(BASE).pathname;
  const index = path === root || path === root+"index.html";
  const file = index ? BASE+"index.html" : request.url;
  const cached = await caches.match(file,{cacheName:CACHE, ignoreVary:true});
  if (cached) {
    const range = request.headers.get("range");
    return range ? partial(cached,range) : cached;
  }
  // Do not substitute another heritage site's photograph in a quiz.
  if (request.destination==="image" && !path.startsWith(root+"panoramas/") && /\.(?:webp|png|jpg)$/i.test(path)) {
    const image = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="#e4eff1"/><text x="150" y="106" font-size="19" fill="#315674" text-anchor="middle">未保存の画像</text></svg>';
    return new Response(image,{headers:{"Content-Type":"image/svg+xml; charset=utf-8","Cache-Control":"no-store"}});
  }
  return new Response("この教材は未保存です。インターネットにつないでください。",{
    status:503,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"}
  });
}
async function serve(request) {
  // The network takes priority. Ordinary browsing must never fill the cache
  // with the whole video library or replace a working offline release piecemeal.
  if (self.navigator.onLine === false) return saved(request);
  try {
    const response = await fetch(request);
    if (response.status<500) return response;
  } catch { /* Offline, or a transient network failure. */ }
  return saved(request);
}
self.addEventListener("fetch",event=>{
  const request = event.request;
  if (request.method!=="GET" || !request.url.startsWith(BASE) || request.headers.has("X-Tanken-Save")) return;
  event.respondWith(serve(request));
});
