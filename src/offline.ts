/** Hosted edition only. Downloading the bundle requires an explicit action. */
export type OfflineState = 'available' | 'loading' | 'ready' | 'failed' | 'hidden'
let script = '',
  scope = ''
function detectOffline(): OfflineState {
  if (!document.querySelector('link[rel=manifest]') || !window.isSecureContext) return 'hidden'
  try {
    if (!navigator.serviceWorker || !window.caches) return 'hidden'
    script = new URL('./ambervale-sw.js', document.baseURI).href
    scope = new URL('./', document.baseURI).href
    return navigator.serviceWorker.controller?.scriptURL === script ? 'ready' : 'available'
  } catch {
    return 'hidden'
  }
}
export let offlineState: OfflineState = detectOffline()
export async function keepOffline(update: () => void) {
  if (offlineState !== 'available' && offlineState !== 'failed') return
  offlineState = 'loading'
  update()
  try {
    const sw = navigator.serviceWorker
    const existing = await sw.getRegistration(scope)
    if (existing) {
      const worker = existing.active ?? existing.waiting ?? existing.installing
      if (worker && worker.scriptURL !== script) throw Error('Another app is installed here')
    }
    const registration = await sw.register(script, { scope, updateViaCache: 'none' })
    const worker = registration.active ?? registration.installing ?? registration.waiting
    if (!worker) throw Error('Install failed')
    await new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(() => finish(false), 180000)
      function finish(ok: boolean) {
        window.clearTimeout(timer)
        worker?.removeEventListener('statechange', check)
        if (ok) resolve()
        else reject(Error('Could not cache files'))
      }
      function check() {
        if (worker?.state === 'activated') finish(true)
        if (worker?.state === 'redundant') finish(false)
      }
      worker.addEventListener('statechange', check)
      check()
    })
    offlineState = 'ready'
  } catch {
    offlineState = 'failed'
  }
  update()
}
