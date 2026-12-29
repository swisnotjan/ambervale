import {
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Camera,
  Settings,
  Check,
  X,
  Menu,
  CircleHelp,
  Volume2,
  VolumeX,
  LockKeyhole,
  Minus,
  Plus,
  ArrowRight,
  ArrowUp,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  MapPin,
  RotateCcw,
  Download,
  Upload,
  Expand,
  Shrink,
  MousePointer2,
  Hand,
  Zap,
  History,
  BookOpen,
  Info,
  Flag,
  MoveRight,
  Star,
  Trophy,
  CheckCheck,
  Keyboard,
  Mouse,
  Sun,
  Leaf,
  Clock,
  Eye,
  CircleCheck,
  Hammer,
  Bell,
  ArrowDown,
  Search,
  Play,
  Pause,
  Ship,
  Anchor,
  Palette,
} from 'lucide'
import { asset } from '../storage'
import {
  recipes,
  zones,
  orders,
  storyOrder,
  project,
  readyToGild,
  type Order,
  type Costs,
  type Item,
  type Zone,
  type Simulation,
  canPay,
  planCraft,
} from '../sim'

const icons = {
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Camera,
  Settings,
  Check,
  X,
  Menu,
  CircleHelp,
  Volume2,
  VolumeX,
  LockKeyhole,
  Minus,
  Plus,
  ArrowRight,
  ArrowUp,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  MapPin,
  RotateCcw,
  Download,
  Upload,
  Expand,
  Shrink,
  MousePointer2,
  Hand,
  Zap,
  History,
  BookOpen,
  Info,
  Flag,
  MoveRight,
  Star,
  Trophy,
  CheckCheck,
  Keyboard,
  Mouse,
  Sun,
  Leaf,
  Clock,
  Eye,
  CircleCheck,
  Hammer,
  Bell,
  ArrowDown,
  Search,
  Play,
  Pause,
  Ship,
  Anchor,
  Palette,
}
export type Icon = keyof typeof icons
export const glyph = (key: Icon, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[
    key
  ]
    .map(
      ([tag, props]) =>
        '<' +
        tag +
        ' ' +
        Object.entries(props)
          .map(([k, v]) => k + '="' + v + '"')
          .join(' ') +
        ' />',
    )
    .join('')}</svg>`
export const portrait: Record<Zone, string> = {
  forest: 'mira',
  mine: 'bart',
  meadow: 'lada',
  river: 'savva',
  snow: 'veya',
}
export const role: Record<Zone, string> = {
  forest: 'Carpenter',
  mine: 'Miner',
  meadow: 'Miller',
  river: 'Boatman',
  snow: 'Keeper',
}
export const tools: Record<Zone, string> = {
  forest: 'axe',
  mine: 'pick',
  meadow: 'sickle',
  river: 'rod',
  snow: 'hammer',
}
export const toolArt = (z: Zone, rank: number, stars = 0) =>
  tools[z] + (stars ? '-4' : rank >= 7 ? '-3' : rank >= 4 ? '-2' : '')
export const friends: Record<Zone, { icon: string; name: string }> = {
  forest: { icon: 'squirrel', name: 'Red squirrel' },
  mine: { icon: 'mouse', name: 'Field mouse' },
  meadow: { icon: 'hen', name: 'Hen' },
  river: { icon: 'duck', name: 'Mallard' },
  snow: { icon: 'hare', name: 'Snow hare' },
}
export const names = {
  bag: 'Bag',
  tools: 'Tools',
  craft: 'Craft',
  perks: 'Skills',
  orders: 'Orders',
  map: 'Valley map',
  config: 'Settings',
  end: 'Beacon lit',
  guide: 'How to play',
  confirm: 'New game',
  restore: 'Load save',
  milestone: 'Path opened',
  award: 'Milestones',
  cabinet: 'Curios',
}
export const tabs = ['bag', 'tools', 'craft', 'perks', 'orders'] as const
export type Tab = (typeof tabs)[number]
export type Page = keyof typeof names
export const art = (name: string, cls = '') =>
  `<img class="art ${cls}" alt="" draggable="false" src="${asset('art/' + name + '.webp')}">`
const nf = new Intl.NumberFormat('en-US')
export const number = (n: number) => nf.format(Math.floor(n))
export const abbr = (n: number) =>
  n < 10000
    ? number(n)
    : n < 1e6
      ? nf.format(Math.floor(n / 100) / 10) + 'k'
      : nf.format(Math.floor(n / 100000) / 10) + 'M'
export const join = (id: string, label: string, cls: string, help = '', accessibleName = help) =>
  `<button type="button" class="${cls}" data-do="${id}"${accessibleName ? ' aria-label="' + accessibleName + '"' : ''}${help ? ' data-tip="' + help + '"' : ''}>${label}</button>`
export const btn = (id: string, label: string, enabled = true, cls = 'solid', accessibleName = '') =>
  `<button type="button" class="action ${cls}" data-do="${id}" ${enabled ? '' : 'disabled'}${accessibleName ? ' aria-label="' + accessibleName + '"' : ''}>${label}</button>`
export const pairs = (c: Costs) => Object.entries(c) as [Item, number][]
export const percent = (n: number, d: number) => Math.round(Math.min(1, n / Math.max(1, d)) * 100) + '%'
export function activeOrder(sim: Simulation, side: number): Order {
  if (side >= 0 && sim.s.contracts[side]) return sim.s.contracts[side]
  return storyOrder(sim.s) ?? project(sim.s)
}
export function readyProject(sim: Simulation, order: Order) {
  const p = order.project
  return !p || (p.done >= p.target && sim.s.coins >= p.fee)
}
export function canMake(sim: Simulation, cost: Costs) {
  if (canPay(cost, sim.s.bag)) return false
  const p = planCraft(cost, sim.s.bag)
  return (
    !pairs(p.needs).length &&
    p.batches.length > 0 &&
    p.batches.every((b) => recipes.find((r) => b.id === r.id)!.step <= sim.s.step)
  )
}
export function readyTools(sim: Simulation) {
  return zones.filter((z) => {
    if (readyToGild(sim.s, z)) return true
    const bill = sim.toolCost(z)
    return (
      bill &&
      sim.unlocked(z) &&
      sim.s.step >= bill.step &&
      sim.s.coins >= bill.coins &&
      canPay(bill.cost, sim.s.bag)
    )
  })
}
export function milestone(z: Zone) {
  return orders.findIndex((o) => o.zone === z && !!o.landmark) + 1
}
export function restored(z: Zone, step: number) {
  return step >= milestone(z)
}
export function word(n: number, one: string, many = one + 's') {
  return n === 1 ? one : many
}
export const playingTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
  return (minutes >= 60 ? Math.floor(minutes / 60) + 'h ' : '') + (minutes % 60) + 'm'
}
