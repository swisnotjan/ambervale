import fs from 'node:fs'
const deps = ['three', 'lucide', '@fontsource-variable/lora', '@fontsource-variable/nunito']
const notices = deps.map((name) => {
  const dir = 'node_modules/' + name + '/'
  const v = JSON.parse(fs.readFileSync(dir + 'package.json', 'utf8')).version
  const txt = fs.readFileSync(dir + 'LICENSE', 'utf8')
  return name + ' ' + v + '\n\n' + txt.trim()
})
fs.writeFileSync('public/THIRD_PARTY.txt', notices.join('\n\n' + '='.repeat(64) + '\n\n') + '\n')
