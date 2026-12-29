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
} from 'lucide'
import { asset } from '../storage'
import {
  recipes,
  zones,
  orders,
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
  forest: 'Плотница',
  mine: 'Шахтёр',
  meadow: 'Хозяйка мельницы',
  river: 'Лодочник',
  snow: 'Смотрительница',
}
export const tools: Record<Zone, string> = {
  forest: 'axe',
  mine: 'pick',
  meadow: 'sickle',
  river: 'rod',
  snow: 'hammer',
}
export const toolArt = (z: Zone, rank: number) => tools[z] + (rank >= 7 ? '-3' : rank >= 4 ? '-2' : '')
export const friends: Record<Zone, { icon: string; name: string }> = {
  forest: { icon: 'squirrel', name: 'Рыжая белка' },
  mine: { icon: 'mouse', name: 'Полевая мышь' },
  meadow: { icon: 'hen', name: 'Хохлатка' },
  river: { icon: 'duck', name: 'Кряква' },
  snow: { icon: 'hare', name: 'Заяц-беляк' },
}
export const names = {
  bag: 'Рюкзак',
  tools: 'Инструменты',
  craft: 'Ремесло',
  perks: 'Навыки',
  orders: 'Заказы',
  map: 'Карта долины',
  config: 'Настройки',
  end: 'Маяк зажжён',
  guide: 'Как играть',
  confirm: 'Новая игра',
  restore: 'Загрузить игру',
  milestone: 'Путь открыт',
  award: 'Успехи',
}
export const tabs = ['bag', 'tools', 'craft', 'perks', 'orders'] as const
export type Tab = (typeof tabs)[number]
export type Page = keyof typeof names
export const art = (name: string, cls = '') =>
  `<img class="art ${cls}" alt="" draggable="false" src="${asset('art/' + name + '.webp')}">`
const nf = new Intl.NumberFormat('ru-RU')
export const number = (n: number) => nf.format(Math.floor(n))
export const abbr = (n: number) =>
  n < 10000
    ? number(n)
    : n < 1e6
      ? nf.format(Math.floor(n / 100) / 10) + 'к'
      : nf.format(Math.floor(n / 100000) / 10) + 'м'
export const join = (id: string, label: string, cls: string, help = '') =>
  `<button type="button" class="${cls}" data-do="${id}"${help ? ' aria-label="' + help + '" data-tip="' + help + '"' : ''}>${label}</button>`
export const btn = (id: string, label: string, enabled = true, cls = 'solid', accessibleName = '') =>
  `<button type="button" class="action ${cls}" data-do="${id}" ${enabled ? '' : 'disabled'}${accessibleName ? ' aria-label="' + accessibleName + '"' : ''}>${label}</button>`
export const pairs = (c: Costs) => Object.entries(c) as [Item, number][]
export const percent = (n: number, d: number) => Math.round(Math.min(1, n / Math.max(1, d)) * 100) + '%'
export const activeOrder = (sim: Simulation, side: number) =>
  side >= 0 ? sim.s.contracts[side] : orders[sim.s.step]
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
export function word(n: number, one: string, two: string, many: string) {
  return n % 10 === 1 && n % 100 !== 11
    ? one
    : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 > 20)
      ? two
      : many
}
export const playingTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
  return (minutes >= 60 ? Math.floor(minutes / 60) + ' ч ' : '') + (minutes % 60) + ' мин'
}
