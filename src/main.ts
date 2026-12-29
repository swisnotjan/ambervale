import './ui/hud.css'
import './ui/book.css'
import './ui/dialog.css'
import { Adventure } from './play'
import { asset } from './storage'

const canvas = document.querySelector('canvas')!
const boot = document.getElementById('boot')!
try {
  const game = new Adventure(canvas)
  requestAnimationFrame(() => {
    game.book.prepare()
    const preview = new Image()
    preview.fetchPriority = 'low'
    preview.src = asset('art/valley.webp')
    requestAnimationFrame(() => {
      boot.style.opacity = '0'
      window.setTimeout(() => boot.remove(), 280)
    })
  })
  if (import.meta.env.DEV || import.meta.env.MODE === 'qa') Object.assign(window, { game })
} catch (error) {
  boot.remove()
  console.error(error)
  const el = document.getElementById('ui')!
  const missingGL = !canvas.getContext('webgl2')
  const message = missingGL
    ? 'Ambervale needs WebGL 2. Enable hardware acceleration in your browser and reload.'
    : 'The game couldn’t start. Try opening a new tab or using a different browser.'
  el.innerHTML =
    '<div class="launch-error" role="alert"><h2>Ambervale</h2><p>' +
    message +
    '</p><button type="button" class="action solid">Try again</button></div>'
  el.querySelector('button')!.addEventListener('click', () => location.reload())
}
