/** Two cross-platform releases. Allowlist the source directories, never include local playtests or saves. */
import fs from 'node:fs'
import path from 'node:path'
import { zipSync, unzipSync } from 'fflate'
import assert from 'node:assert/strict'

function list(base, folder = '') {
  const paths = []
  for (const entry of fs.readdirSync(path.join(base, folder), { withFileTypes: true })) {
    const name = folder + entry.name
    if (entry.isDirectory()) paths.push(...list(base, name + '/'))
    else if (entry.isFile()) paths.push(name)
  }
  return paths.sort()
}
function bundle(filename, base, files, prefix = '') {
  const input = {}
  const mtime = new Date(2026, 11, 29, 12, 0, 0)
  for (const file of files) {
    const content = fs.readFileSync(path.join(base, file))
    input[prefix + file] = [content, { mtime, level: /\.(mp3|png|woff2|webp)$/.test(file) ? 0 : 6 }]
  }
  const bytes = zipSync(input)
  const test = unzipSync(bytes)
  assert.equal(Object.keys(test).length, files.length)
  for (const [name, [buf]] of Object.entries(input))
    assert.ok(buf.equals(test[name]), name + ' differs after unpacking')
  fs.writeFileSync(filename, bytes)
  console.log(filename, files.length + ' files', (bytes.byteLength / 1e6).toFixed(2) + ' MB, all entries verified')
}
const site = list('dist')
assert.ok(site.includes('ambervale-sw.js') && site.includes('index.html'))
assert.ok(fs.statSync('Ambervale.html').size > 1e7)
bundle('Ambervale-web.zip', 'dist', site)
const sources = [
  'Ambervale.html',
  'Играть.cmd',
  'README.md',
  'index.html',
  'package.json',
  'package-lock.json',
  'tsconfig.json',
  'vite.config.ts',
  '.gitignore',
  '.prettierrc.json',
  ...['art-source', 'src', 'public', 'tools', 'docs', 'tests'].flatMap((dir) => list('.', dir + '/')),
]
bundle('Ambervale.zip', '.', sources, 'Ambervale/')
