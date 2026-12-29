/**
 * Add offline support to dist/ only, after creating the portable HTML.
 * The application worker's revision changes together with any file it serves.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import sharp from 'sharp'

const root = path.resolve('dist')
const out = (file) => path.join(root, file)
const manifest = {
  id: './',
  name: 'Ambervale',
  short_name: 'Ambervale',
  lang: 'en',
  description: 'Harvest five landscapes, light the beacon and build a harbor.',
  scope: './',
  start_url: './',
  display: 'standalone',
  background_color: '#25321f',
  theme_color: '#26311f',
  categories: ['games'],
  icons: [],
}
for (const size of [180, 192, 512]) {
  const src = 'icon-' + size + '.png'
  const margin = Math.ceil(size * 0.085)
  await sharp(out('art/forest.webp'))
    .resize(size - 2 * margin)
    .extend({ top: margin, bottom: margin, left: margin, right: margin, background: '#25321f' })
    .flatten({ background: '#25321f' })
    .png()
    .toFile(out(src))
  if (size !== 180) manifest.icons.push({ src, sizes: size + 'x' + size, type: 'image/png' })
}
await fs.writeFile(out('manifest.webmanifest'), JSON.stringify(manifest, null, 2))
// Share cards need an absolute URL. Local builds and forks have no fixed host.
let social = ''
if (process.env.AMBERVALE_SITE) {
  const site = new URL(process.env.AMBERVALE_SITE)
  if (site.protocol !== 'https:' || site.username || site.password || site.search || site.hash)
    throw Error('Use an HTTPS directory for AMBERVALE_SITE')
  if (!site.pathname.endsWith('/')) site.pathname += '/'
  const image = new URL('share.png', site)
  social = `
    <meta property="og:type" content="website">
    <meta property="og:title" content="Ambervale">
    <meta property="og:description" content="${manifest.description}">
    <meta property="og:url" content="${site.href.replaceAll('&', '&amp;')}">
    <meta property="og:image" content="${image.href.replaceAll('&', '&amp;')}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="A sunlit oak and a squirrel in Amber Grove">
    <meta name="twitter:card" content="summary_large_image">
    `
}
const page = await fs.readFile(out('index.html'), 'utf8')
await fs.writeFile(
  out('index.html'),
  page.replace(
    '</head>',
    () =>
      social +
      '<link rel="manifest" href="./manifest.webmanifest"><link rel="apple-touch-icon" href="./icon-180.png"></head>',
  ),
)
const source = await fs.readFile('tools/offline-worker.js', 'utf8')
const files = []
const version = createHash('sha256').update(source)
async function list(folder) {
  const entries = await fs.readdir(out(folder), { withFileTypes: true })
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    const rel = folder + entry.name
    if (entry.isDirectory()) await list(rel + '/')
    else if (entry.isFile() && rel !== 'ambervale-sw.js' && rel !== 'share.png') {
      files.push(rel)
      version.update(rel).update(await fs.readFile(out(rel)))
    }
  }
}
await list('')
const revision = version.digest('hex').slice(0, 20)
await fs.writeFile(
  out('ambervale-sw.js'),
  'const revision=' + JSON.stringify(revision) + ', files=' + JSON.stringify(files) + ';\n' + source,
)
console.log('Web edition · ' + files.length + ' offline files · ' + revision)
// Crawlers can request the cover without adding a download to the game or its offline cache.
if (social) await fs.copyFile('docs/images/share.png', out('share.png'))
