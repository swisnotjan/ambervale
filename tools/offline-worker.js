/* global files, revision */
const root = self.registration.scope
const prefix = 'ambervale:' + root + ':build:'
const bucket = prefix + revision
const url = (file) => new URL(file, root).href
const known = new Set(files.map(url))

// A bad or incomplete deployment leaves the last working build intact.
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(bucket)
      const assets = [...known].map((path) => new Request(path, { cache: 'reload' }))
      await cache.addAll(assets)
    })(),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const old = (await caches.keys()).filter((name) => name.startsWith(prefix) && name !== bucket)
      await Promise.all(old.map((name) => caches.delete(name)))
      await self.clients.claim()
    })(),
  )
})

// HTML media elements may seek or probe the file with a single byte range.
async function segment(response, range) {
  const parts = /^bytes=(\d*)-(\d*)$/i.exec(range)
  if (!parts || !(parts[1] || parts[2])) return response
  const body = await response.blob()
  const n = body.size
  const start = parts[1] ? Number(parts[1]) : Math.max(0, n - Number(parts[2]))
  const last = parts[1] && parts[2] ? Math.min(n - 1, Number(parts[2])) : n - 1
  if (start >= n || last < start)
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } })
  const headers = new Headers({
    'Content-Type': response.headers.get('Content-Type') || 'audio/mpeg',
    'Accept-Ranges': 'bytes',
    'Content-Length': String(last - start + 1),
    'Content-Range': 'bytes ' + start + '-' + last + '/' + n,
  })
  return new Response(body.slice(start, last + 1), { status: 206, headers })
}
async function serve(path, request) {
  const response = await (await caches.open(bucket)).match(path)
  if (!response) return fetch(request)
  const range = request.headers.get('range')
  if (range && path.endsWith('.mp3')) return segment(response, range)
  return response
}
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const urlObject = new URL(event.request.url)
  urlObject.hash = ''
  if (event.request.mode === 'navigate') urlObject.search = ''
  const path = urlObject.href === root ? url('index.html') : urlObject.href
  if (known.has(path)) event.respondWith(serve(path, event.request))
})
