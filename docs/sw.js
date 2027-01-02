// Makes the site work without a network. The page itself is asked for first, so updates arrive.
const SHELL = 'fit3d-shell-014c37e7c36d'
const DATA = 'fit3d-data-v1'
const FILES = ["./", "manifest.webmanifest", "icon-192.png", "d/catalog.json", "d/files.json", "assets/en-1FF5zTFM.js", "assets/en-BAoc8e4M.js", "assets/index-DZZ-kQUH.css", "assets/index-UvwkIU_b.js", "assets/picture-DOtcHHP8.js", "assets/play-DxaUV5pt.js", "assets/preload-helper-R788qrqa.js", "assets/refs-DUXHhKqm.js", "assets/rolldown-runtime-DUjHZjTj.js", "assets/src-DWDuPnTx.js", "assets/tips-en-BNDLflrb.js", "assets/tips-of-C7NiyTt8.js", "assets/tips-zh-DXcaNfYp.js", "assets/vision_bundle-BMXKTO-m.js", "assets/zh-DtnMZfVM.js"]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith('fit3d-shell-') && n !== SHELL).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return
  if (request.mode === 'navigate') event.respondWith(page(request))
  else if (/\/(d|gear|ocr|pose|check)\/.+\.(bin|jpg|webp|js|gz|wasm|task)$/.test(url.pathname)) event.respondWith(stored(request, url))
  else event.respondWith(caches.match(url.href).then((hit) => hit ?? fetch(request)))
})

/** Exercises never change under the same name. */
async function stored(request, url) {
  const cache = await caches.open(DATA)
  const hit = await cache.match(url.href)
  if (hit) return hit
  const response = await fetch(request)
  if (response.ok) await cache.put(url.href, response.clone()).catch(() => undefined)
  return response
}

async function page(request) {
  const saved = async () => (await caches.match(new URL('./', self.registration.scope).href)) ?? Response.error()
  const slow = new Promise((resolve) => setTimeout(resolve, 3000)).then(saved)
  const online = fetch(request).then((r) => (r.ok ? r : saved()), saved)
  return Promise.race([online, slow])
}
