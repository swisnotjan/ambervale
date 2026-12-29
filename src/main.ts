import './ui/hud.css'
import './ui/book.css'
import './ui/dialog.css'
import { Adventure } from './play'

const canvas = document.querySelector('canvas')!
const boot = document.getElementById('boot')!
try {
  const game = new Adventure(canvas)
  requestAnimationFrame(() => {
    game.book.prepare()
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
    ? 'Для игры нужен WebGL 2. Проверьте аппаратное ускорение в настройках браузера и перезагрузите страницу.'
    : 'Не удалось запустить игру. Повторите попытку в новой вкладке или в другом браузере.'
  el.innerHTML =
    '<div class="launch-error" role="alert"><h2>Янтарная долина</h2><p>' +
    message +
    '</p><button type="button" class="action solid">Повторить</button></div>'
  el.querySelector('button')!.addEventListener('click', () => location.reload())
}
