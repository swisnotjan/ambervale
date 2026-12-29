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
const prelude = `
  const media=${JSON.stringify(files)};
  const index=window.amberAssets={};
  for(const [name,base64] of Object.entries(media)){
    const s=atob(base64),data=new Uint8Array(s.length);
    for(let i=0;i<data.length;i++)data[i]=s.charCodeAt(i);
    const type=name.endsWith('.mp3')?'audio/mpeg':'image/webp';
    index[name]=URL.createObjectURL(new Blob([data],{type}));
    delete media[name]
  }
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
      '</script><script>' +
      prelude +
      '</script><script type="module">' +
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
