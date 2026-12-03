import { clsx, type ClassValue } from 'clsx'

export const cn = (...v: ClassValue[]) => clsx(v)

const nf = new Intl.NumberFormat('es-AR')
const compact = new Intl.NumberFormat('es-AR', { notation: 'compact', maximumFractionDigits: 1 })

export const fmt = (n: number) => nf.format(n)
export const fmtCompact = (n: number) => compact.format(n)

export const fmtDay = (d: Date) =>
  d.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' })

export const fmtTime = (d: Date) =>
  d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

export function daysUntil(d: Date): number {
  const a = new Date(); a.setHours(0, 0, 0, 0)
  const b = new Date(d); b.setHours(0, 0, 0, 0)
  return Math.round((b.getTime() - a.getTime()) / 86_400_000)
}

export function relativeDay(d: Date): string {
  const n = daysUntil(d)
  if (n === 0) return 'Hoy'
  if (n === 1) return 'Mañana'
  if (n === -1) return 'Ayer'
  if (n > 1) return `En ${n} días`
  return `Hace ${-n} días`
}

export const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

export const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('')
