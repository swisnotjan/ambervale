import fs from 'node:fs'
import path from 'node:path'

const qa = process.argv.includes('--qa')
const root = qa ? 'private/qa-build' : 'dist'
const target = qa ? (process.env.QA_TARGET ?? 'private/qa.html') : (process.env.GAME_OUTPUT ?? 'Ambervale.html')
const read = (file, encoding = 'utf8') => fs.readFileSync(path.join(root, file), encoding)
const assets = fs.readdirSync(root + '/assets')
const get = (ext) => assets.find((f) => f.endsWith(ext))
if (assets.filter((f) => f.endsWith('.js')).length !== 1)
  throw Error('The offline edition expects a single ES module')
const src = read('assets/' + get('.js'))
const css = read('assets/' + get('.css')).replace(
  /url\(\s*["']?\.\/([^"')]+\.woff2)["']?\s*\)/g,
  (_, name) => 'url("data:font/woff2;base64,' + read('assets/' + name, 'base64') + '")',
)
const files = {}
for (const dir of ['audio', 'art']) {
  for (const name of fs.readdirSync(root + '/' + dir))
    if (/\.(mp3|webp)$/.test(name)) {
      const file = dir + '/' + name
      files[file] = read(file, 'base64')
    }
}
// Keep the base64 outside the module. Parsing the recordings as JavaScript
// can hold up the very first frame for several seconds in WebKit.
const media = Object.entries(files).map(([name, data]) => {
  if (!/^(art|audio)\/[\w.-]+$/.test(name)) throw Error('Unexpected media name ' + name)
  return `<i data-file="${name}">${data}</i>`
})
const prelude = `
  <template id="recordings">${media.join('')}</template>
  <script>
  (() => {
    const index = window.amberAssets = Object.create(null);
    function bytes(encoded) {
      if (Uint8Array.fromBase64) return Uint8Array.fromBase64(encoded);
      const s = atob(encoded), data = new Uint8Array(s.length);
      for (let i=0; i<data.length; i++) data[i] = s.charCodeAt(i);
      return data;
    }
    function register(name, encoded) {
      Object.defineProperty(index, name, {enumerable: true, configurable: true, get() {
        const type = name.endsWith('.mp3') ? 'audio/mpeg' : 'image/webp';
        const url = URL.createObjectURL(new Blob([bytes(encoded)], {type}));
        Object.defineProperty(index, name, {value: url, enumerable: true});
        return url;
      }});
    }
    const media = document.getElementById('recordings');
    for (const el of media.content.children) register(el.dataset.file, el.textContent);
    media.content.replaceChildren();
    media.remove();
  })();
  </script>
  <script type="module">
  // Let the browser paint the loading screen before constructing the first scene.
  if (!document.hidden) await new Promise(resolve => {
    const fallback = setTimeout(resolve, 150);
    requestAnimationFrame(() => { clearTimeout(fallback); setTimeout(resolve, 0) });
  });
`
const html = read('index.html')
  .replace(/<script type="module"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replaceAll('./art/forest.webp', 'data:image/webp;base64,' + files['art/forest.webp'])
  .replace(
    '</body>',
    () =>
      '<script type="text/plain" id="third-party-licenses">' +
      read('THIRD_PARTY.txt').replaceAll('</script', '<\\/script') +
      '</script>' +
      prelude +
      src.replaceAll('</script', '<\\/script') +
      '</script></body>',
  )
if (/url\(\s*['"]?\.\/[^)]+\.woff2/.test(html)) throw Error('Found a linked font')
fs.writeFileSync(target, html)
console.log(
  target +
    ' · ' +
    Object.keys(files).length +
    ' embedded resources · ' +
    (fs.statSync(target).size / 1e6).toFixed(2) +
    ' MB',
)
