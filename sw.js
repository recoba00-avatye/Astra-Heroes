// web_pwa.py가 만든 파일. 빌드마다 CACHE 이름이 바뀐다.
const CACHE = 'astra-5aeef658ed';
const FILES = ["./", "index.html", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.apple-touch-icon.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.icon.png", "index.js", "index.part1.wasm", "index.part2.wasm", "index.part3.wasm", "index.pck", "index.png", "manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // 페이지는 네트워크 먼저(새 버전), 나머지는 캐시 먼저(빠른 실행·오프라인)
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); return r; })
      .catch(() => caches.match(req).then((r) => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then((r) => r || fetch(req)));
});
