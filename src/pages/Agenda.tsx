import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarPlus, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'
import { events as seed, type BandEvent, type EventKind } from '../data/mock'
import { cn, sameDay } from '../lib/format'
import { EventRow, kindMeta } from '../components/EventRow'
import { Button, Card, Field, Input, PageHeader, Segmented } from '../components/ui'

type Filter = 'todo' | EventKind
const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

function monthGrid(year: number, month: number): Date[] {
  const first = new Date(year, month, 1)
  const offset = (first.getDay() + 6) % 7 // semana arranca el lunes
  const start = new Date(year, month, 1 - offset)
  return Array.from({ length: 42 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))
}

export default function Agenda() {
  const [params, setParams] = useSearchParams()
  const [list, setList] = useState<BandEvent[]>(seed)
  const [filter, setFilter] = useState<Filter>('todo')
  const [cursor, setCursor] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1) })
  const [selected, setSelected] = useState<Date | null>(null)
  const formOpen = params.get('nuevo') === '1'
  const setFormOpen = (o: boolean) => setParams(o ? { nuevo: '1' } : {}, { replace: true })

  const visible = useMemo(() => list.filter((e) => filter === 'todo' || e.kind === filter), [list, filter])
  const days = monthGrid(cursor.getFullYear(), cursor.getMonth())
  const today = new Date()

  const sideEvents = selected
    ? visible.filter((e) => sameDay(e.start, selected))
    : visible.filter((e) => e.start.getTime() >= Date.now() - 3_600_000)

  const shift = (n: number) => { setCursor((c) => new Date(c.getFullYear(), c.getMonth() + n, 1)); setSelected(null) }

  const addEvent = (e: BandEvent) => {
    setList((l) => [...l, e].sort((a, b) => a.start.getTime() - b.start.getTime()))
    setCursor(new Date(e.start.getFullYear(), e.start.getMonth(), 1))
    setSelected(e.start)
    setFormOpen(false)
  }

  return (
    <>
      <PageHeader
        eyebrow="Mi banda"
        title="Agenda"
        description="Ensayos y shows en un mismo calendario. Tocá un día para ver el detalle."
        actions={<Button variant="primary" onClick={() => setFormOpen(true)}><CalendarPlus className="size-4" />Nueva fecha</Button>}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <Card className="p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              <button onClick={() => shift(-1)} aria-label="Mes anterior" className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white"><ChevronLeft className="size-4" /></button>
              <h2 className="min-w-44 text-center font-display text-lg font-semibold text-white">
                {cursor.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' }).replace(/^./, (c) => c.toUpperCase())}
              </h2>
              <button onClick={() => shift(1)} aria-label="Mes siguiente" className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white"><ChevronRight className="size-4" /></button>
              <Button size="sm" variant="ghost" className="ml-1" onClick={() => { const d = new Date(); setCursor(new Date(d.getFullYear(), d.getMonth(), 1)); setSelected(d) }}>Hoy</Button>
            </div>
            <Segmented layoutId="agenda-filter" value={filter} onChange={setFilter} options={[
              { value: 'todo', label: 'Todo' },
              { value: 'ensayo', label: <><span className="size-2 rounded-full bg-series-1" />Ensayos</> },
              { value: 'show', label: <><span className="size-2 rounded-full bg-flare-500" />Shows</> },
            ]} />
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            {WEEKDAYS.map((d) => <div key={d} className="pb-2">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {days.map((d) => {
              const inMonth = d.getMonth() === cursor.getMonth()
              const isToday = sameDay(d, today)
              const isSel = selected && sameDay(d, selected)
              const dayEvents = visible.filter((e) => sameDay(e.start, d))
              return (
                <button
                  key={d.toISOString()}
                  onClick={() => setSelected(isSel ? null : d)}
                  aria-label={`${d.toLocaleDateString('es-AR', { day: 'numeric', month: 'long' })}, ${dayEvents.length} eventos`}
                  aria-pressed={!!isSel}
                  className={cn(
                    'group relative flex min-h-[64px] flex-col rounded-xl p-1.5 text-left transition sm:min-h-[96px] sm:p-2',
                    inMonth ? 'bg-white/[0.025] hover:bg-white/[0.05]' : 'opacity-35 hover:opacity-60',
                    isSel && 'bg-brand-500/10 ring-1 ring-brand-500/50 hover:bg-brand-500/15',
                  )}
                >
                  <span className={cn(
                    'grid size-6 place-items-center rounded-full text-[12px] tabular-nums',
                    isToday ? 'bg-brand-gradient font-semibold text-white' : 'text-zinc-400',
                  )}>{d.getDate()}</span>
                  <div className="mt-1 hidden space-y-1 sm:block">
                    {dayEvents.slice(0, 2).map((e) => (
                      <div key={e.id} className={cn('truncate rounded-md px-1.5 py-0.5 text-[11px] font-medium ring-1 ring-inset', kindMeta[e.kind].chip)}>
                        {e.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && <div className="px-1.5 text-[11px] text-zinc-500">+{dayEvents.length - 2} más</div>}
                  </div>
                  <div className="mt-auto flex gap-1 sm:hidden">
                    {dayEvents.map((e) => <span key={e.id} className={cn('size-1.5 rounded-full', kindMeta[e.kind].dot)} />)}
                  </div>
                </button>
              )
            })}
          </div>
        </Card>

        <Card className="flex flex-col">
          <div className="flex items-center justify-between px-5 pt-5">
            <div>
              <h3 className="font-display text-[15px] font-semibold text-white">
                {selected ? selected.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }) : 'Lo que viene'}
              </h3>
              <p className="text-[13px] text-zinc-500">{sideEvents.length} {sideEvents.length === 1 ? 'evento' : 'eventos'}</p>
            </div>
            {selected && <Button size="sm" variant="ghost" onClick={() => setSelected(null)}>Ver todo</Button>}
          </div>
          <div className="flex-1 p-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {sideEvents.map((e) => (
                <motion.div key={e.id} layout initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <EventRow event={e} compact />
                  {selected && e.notes && <p className="mx-3 mb-2 rounded-xl bg-white/[0.03] px-3 py-2 text-[13px] text-zinc-400">{e.notes}</p>}
                </motion.div>
              ))}
            </AnimatePresence>
            {sideEvents.length === 0 && (
              <div className="grid place-items-center gap-3 px-6 py-12 text-center">
                <p className="text-sm text-zinc-500">Nada agendado para este día.</p>
                <Button size="sm" onClick={() => setFormOpen(true)}><Plus className="size-3.5" />Agregar fecha</Button>
              </div>
            )}
          </div>
        </Card>
      </div>

      <NewEventDialog open={formOpen} defaultDate={selected} onClose={() => setFormOpen(false)} onCreate={addEvent} />
    </>
  )
}

function toInputDate(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function NewEventDialog({ open, defaultDate, onClose, onCreate }: { open: boolean; defaultDate: Date | null; onClose: () => void; onCreate: (e: BandEvent) => void }) {
  const [kind, setKind] = useState<EventKind>('ensayo')

  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const f = new FormData(ev.currentTarget)
    const [y, m, d] = String(f.get('date')).split('-').map(Number)
    const [hh, mm] = String(f.get('time')).split(':').map(Number)
    onCreate({
      id: crypto.randomUUID(),
      kind,
      title: String(f.get('title')) || (kind === 'show' ? 'Show' : 'Ensayo'),
      place: String(f.get('place')),
      address: '',
      start: new Date(y, m - 1, d, hh, mm),
      durationMin: Number(f.get('duration')) * 60,
      ...(kind === 'show' ? { ticketsSold: 0, capacity: Number(f.get('capacity')) || undefined } : {}),
    })
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.form
            onSubmit={submit}
            role="dialog"
            aria-label="Nueva fecha"
            initial={{ opacity: 0, scale: 0.96, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
            className="relative w-full max-w-md space-y-4 rounded-2xl border border-white/10 bg-ink-900 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-white">Nueva fecha</h2>
              <button type="button" onClick={onClose} aria-label="Cerrar" className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5"><X className="size-4" /></button>
            </div>
            <Segmented layoutId="new-kind" value={kind} onChange={setKind} options={[{ value: 'ensayo', label: 'Ensayo' }, { value: 'show', label: 'Show' }]} />
            <Field label="Título"><Input name="title" placeholder={kind === 'show' ? 'Jakks en …' : 'Ensayo general'} autoFocus /></Field>
            <Field label={kind === 'show' ? 'Lugar' : 'Sala'}><Input name="place" required placeholder={kind === 'show' ? 'Niceto Club' : 'Sala El Galpón'} /></Field>
            <div className="grid grid-cols-3 gap-3">
              <Field label="Día"><Input name="date" type="date" required defaultValue={toInputDate(defaultDate ?? new Date())} /></Field>
              <Field label="Hora"><Input name="time" type="time" required defaultValue={kind === 'show' ? '21:00' : '19:00'} /></Field>
              <Field label="Horas"><Input name="duration" type="number" min={0.5} step={0.5} defaultValue={kind === 'show' ? 1.5 : 3} /></Field>
            </div>
            {kind === 'show' && <Field label="Capacidad"><Input name="capacity" type="number" min={0} placeholder="300" /></Field>}
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button>
              <Button type="submit" variant="primary">Agendar</Button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
