import { Clock, MapPin, Mic2, Ticket } from 'lucide-react'
import type { BandEvent } from '../data/mock'
import { cn, fmt, fmtTime, relativeDay } from '../lib/format'

export const kindMeta = {
  show: { label: 'Show', icon: Ticket, dot: 'bg-flare-500', chip: 'bg-flare-500/15 text-fuchsia-200 ring-flare-500/30' },
  ensayo: { label: 'Ensayo', icon: Mic2, dot: 'bg-series-1', chip: 'bg-series-1/15 text-sky-200 ring-series-1/30' },
} as const

export function DateBlock({ date, className }: { date: Date; className?: string }) {
  return (
    <div className={cn('flex w-14 shrink-0 flex-col items-center rounded-xl bg-white/[0.04] py-2 ring-1 ring-white/[0.08]', className)}>
      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">{date.toLocaleDateString('es-AR', { month: 'short' }).replace('.', '')}</span>
      <span className="font-display text-xl font-semibold leading-tight text-white">{date.getDate()}</span>
      <span className="text-[10.5px] capitalize text-zinc-500">{date.toLocaleDateString('es-AR', { weekday: 'short' }).replace('.', '')}</span>
    </div>
  )
}

export function EventRow({ event, compact = false }: { event: BandEvent; compact?: boolean }) {
  const meta = kindMeta[event.kind]
  const Icon = meta.icon
  const past = event.start.getTime() < Date.now()
  return (
    <div className={cn('group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-white/[0.03]', past && 'opacity-55')}>
      <DateBlock date={event.start} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset', meta.chip)}>
            <Icon className="size-3" />{meta.label}
          </span>
          <span className="text-[12px] text-zinc-500">{relativeDay(event.start)}</span>
        </div>
        <p className="mt-1 truncate text-[14.5px] font-medium text-zinc-100">{event.title}</p>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12.5px] text-zinc-500">
          <span className="inline-flex items-center gap-1"><Clock className="size-3" />{fmtTime(event.start)} · {fmt(Math.round(event.durationMin / 60 * 10) / 10)} h</span>
          <span className="inline-flex min-w-0 items-center gap-1"><MapPin className="size-3 shrink-0" /><span className="truncate">{event.place}</span></span>
        </div>
      </div>
      {!compact && event.kind === 'show' && event.capacity && (
        <div className="hidden w-36 shrink-0 sm:block">
          <div className="flex justify-between text-[11.5px] text-zinc-500">
            <span>Entradas</span>
            <span className="tabular-nums text-zinc-300">{fmt(event.ticketsSold ?? 0)}/{fmt(event.capacity)}</span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-white/[0.06]">
            <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${Math.min(100, ((event.ticketsSold ?? 0) / event.capacity) * 100)}%` }} />
          </div>
        </div>
      )}
    </div>
  )
}
