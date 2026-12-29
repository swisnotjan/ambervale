import { createGame, isGameSave, type Simulation, type Drop, type State } from './sim'
import type { Quality } from './render/light'

type Offline = Window & { amberAssets?: Record<string, string> }
export const asset = (path: string) => (window as Offline).amberAssets?.[path] ?? import.meta.env.BASE_URL + path
export interface Preferences {
  muted: boolean
  music: number
  ambient: number
  sounds: number
  quality: Quality
  tracked: number
  motion: boolean
  continuous: boolean
  numbers: boolean
  showHints: boolean
  garlands: boolean
}
export function defaults(): Preferences {
  return {
    tracked: -1,
    muted: false,
    music: 48,
    ambient: 56,
    sounds: 72,
    quality: 'auto',
    motion: !matchMedia('(prefers-reduced-motion: reduce)').matches,
    continuous: false,
    numbers: true,
    showHints: true,
    garlands: true,
  }
}
export const KEY = 'ambervale/save/v1'
const OLD = KEY + '/backup'
interface SaveFile {
  game: 'Ambervale'
  timestamp: number
  state: State
  preferences: Preferences
}
export function unpack(value: string | null): SaveFile | null {
  if (!value || value.length > 240000) return null
  try {
    const x = JSON.parse(value)
    if (!x || x.game !== 'Ambervale' || !isGameSave(x.state)) return null
    const state = createGame(x.state).s
    const pref = defaults()
    const user = x.preferences
    if (user && typeof user === 'object') {
      for (const k of ['muted', 'motion', 'continuous', 'numbers', 'showHints', 'garlands'] as const)
        if (typeof user[k] === 'boolean') pref[k] = user[k]
      for (const k of ['sounds', 'music', 'ambient'] as const)
        if (Number.isFinite(user[k])) pref[k] = Math.max(0, Math.min(100, user[k]))
      if (Number.isInteger(user.tracked) && user.tracked >= 0 && user.tracked < state.contracts.length)
        pref.tracked = user.tracked
      if (['auto', 'low', 'high'].includes(user.quality)) pref.quality = user.quality
    }
    return { game: 'Ambervale', timestamp: Number(x.timestamp) || 0, state, preferences: pref }
  } catch {
    return null
  }
}
export class Saves {
  ok = true
  savedAt = 0
  recovered = false
  conflict = false
  private observed: string | null = null
  private last = ''
  read() {
    try {
      const data = (this.observed = localStorage.getItem(KEY))
      const save = unpack(data)
      const prev = save ?? unpack(localStorage.getItem(OLD))
      this.savedAt = prev?.timestamp ?? 0
      this.last = save ? data! : ''
      this.recovered = !!prev && !save
      return prev
    } catch {
      this.ok = false
      return null
    }
  }
  /** Never write a stale snapshot over another tab's campaign. A reload will
   * read its latest snapshot. Until then this tab can still play and export. */
  current() {
    if (this.conflict) return false
    try {
      if (localStorage.getItem(KEY) === this.observed) return true
      this.conflict = true
    } catch {
      /* Local storage may be disabled or may have become inaccessible. */
    }
    this.ok = false
    return false
  }
  serialize(sim: Simulation, pref: Preferences, pending: Drop[]) {
    // Save a snapshot with travelling/ground loot credited once. Live inventory only changes at pickup.
    const state = structuredClone(sim.s)
    for (const d of pending) {
      state.bag[d.id] += d.count
      state.found[d.id] += d.count
    }
    return JSON.stringify({
      game: 'Ambervale',
      timestamp: Date.now(),
      state,
      preferences: pref,
    } satisfies SaveFile)
  }
  save(sim: Simulation, pref: Preferences, pending: Drop[]) {
    if (!this.current()) return false
    try {
      const data = this.serialize(sim, pref, pending)
      if (this.last) localStorage.setItem(OLD, this.last)
      localStorage.setItem(KEY, data)
      this.observed = this.last = data
      this.savedAt = Date.now()
      this.ok = true
    } catch {
      this.ok = false
    }
    return this.ok
  }
  download(sim: Simulation, pref: Preferences, pending: Drop[]) {
    const data = this.serialize(sim, pref, pending)
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }))
    a.download = 'Ambervale-' + new Date().toISOString().slice(0, 10) + '-' + sim.s.step + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
}
