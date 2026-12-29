const revision="8252755e4f714221aa1f", files=["art/amber.webp","art/anchor.webp","art/axe-2.webp","art/axe-3.webp","art/axe-4.webp","art/axe.webp","art/bag.webp","art/bakery.webp","art/bart.webp","art/beacon.webp","art/bell.webp","art/berry.webp","art/board.webp","art/brick.webp","art/cabinet.webp","art/chapter-forest.webp","art/chapter-meadow.webp","art/chapter-mine.webp","art/chapter-river.webp","art/chapter-snow.webp","art/cloth.webp","art/clover.webp","art/coin.webp","art/compass.webp","art/craft.webp","art/crate.webp","art/dome.webp","art/duck.webp","art/feast.webp","art/fieldbook.webp","art/fish.webp","art/flax.webp","art/flour.webp","art/forest.webp","art/forge.webp","art/frost.webp","art/gear.webp","art/gift.webp","art/glass.webp","art/glue.webp","art/hammer-2.webp","art/hammer-3.webp","art/hammer-4.webp","art/hammer.webp","art/harbor.webp","art/hare.webp","art/hen.webp","art/home.webp","art/honey.webp","art/ice.webp","art/ingot.webp","art/key.webp","art/lada.webp","art/lantern.webp","art/lens.webp","art/light-aurora.webp","art/light-blossom.webp","art/light-day.webp","art/light-lanterns.webp","art/light-moon.webp","art/light-sunset.webp","art/lodge.webp","art/lotus.webp","art/map.webp","art/meadow.webp","art/meal.webp","art/mine.webp","art/mira.webp","art/moon.webp","art/mouse.webp","art/mushroom.webp","art/oil.webp","art/opal.webp","art/orders.webp","art/ore.webp","art/orrery.webp","art/pearl.webp","art/perks.webp","art/pick-2.webp","art/pick-3.webp","art/pick-4.webp","art/pick.webp","art/pie.webp","art/reed.webp","art/relic-acorn.webp","art/relic-astrolabe.webp","art/relic-bear.webp","art/relic-bee.webp","art/relic-beetle.webp","art/relic-bottle.webp","art/relic-canary.webp","art/relic-cap.webp","art/relic-carving.webp","art/relic-conch.webp","art/relic-decoy.webp","art/relic-flake.webp","art/relic-fossil.webp","art/relic-geode.webp","art/relic-globe.webp","art/relic-helm.webp","art/relic-lamp.webp","art/relic-mill.webp","art/relic-ocarina.webp","art/relic-poppy.webp","art/relic-pot.webp","art/relic-round.webp","art/relic-snowman.webp","art/relic-vase.webp","art/relic-wreath.webp","art/resin.webp","art/river.webp","art/rod-2.webp","art/rod-3.webp","art/rod-4.webp","art/rod.webp","art/rope.webp","art/ruby.webp","art/sail.webp","art/savva.webp","art/sickle-2.webp","art/sickle-3.webp","art/sickle-4.webp","art/sickle.webp","art/silver.webp","art/snow.webp","art/squirrel.webp","art/stone.webp","art/sun.webp","art/tools.webp","art/tower.webp","art/valley.webp","art/veya.webp","art/voyage.webp","art/wagon.webp","art/wharf.webp","art/wheat.webp","art/winch.webp","art/wire.webp","art/wood.webp","art/xp.webp","assets/index-Ct4uRc_d.css","assets/index-Ie4S5crc.js","assets/lora-latin-wght-normal-DT495e1J.woff2","assets/nunito-latin-wght-normal-DSmfDcam.woff2","audio/amb-forest.mp3","audio/amb-meadow.mp3","audio/amb-mine.mp3","audio/amb-river.mp3","audio/amb-snow.mp3","audio/break-crystal.mp3","audio/break-grass.mp3","audio/break-stone.mp3","audio/break-water.mp3","audio/break-wood.mp3","audio/craft.mp3","audio/crystal-1.mp3","audio/crystal-2.mp3","audio/crystal-3.mp3","audio/crystal-4.mp3","audio/grass-1.mp3","audio/grass-2.mp3","audio/grass-3.mp3","audio/grass-4.mp3","audio/music-1.mp3","audio/music-2.mp3","audio/music-3.mp3","audio/music-4.mp3","audio/music-5.mp3","audio/open.mp3","audio/pickup.mp3","audio/quest.mp3","audio/rare.mp3","audio/stone-1.mp3","audio/stone-2.mp3","audio/stone-3.mp3","audio/stone-4.mp3","audio/tap.mp3","audio/water-1.mp3","audio/water-2.mp3","audio/water-3.mp3","audio/water-4.mp3","audio/wood-1.mp3","audio/wood-2.mp3","audio/wood-3.mp3","audio/wood-4.mp3","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","THIRD_PARTY.txt"];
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
