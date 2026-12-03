import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, CornerDownLeft, Music2, Search, Users, type LucideIcon } from 'lucide-react'
import { allNavItems } from '../nav'
import { albums, events, scene } from '../data/mock'
import { cn, fmtDay } from '../lib/format'

interface Entry { id: string; group: string; label: string; hint?: string; icon: LucideIcon; to: string; haystack: string }

const sceneRoute = { banda: 'bandas', sala: 'salas', productor: 'productores' } as const

function buildEntries(): Entry[] {
  const pages: Entry[] = allNavItems.map((n) => ({
    id: n.to, group: 'Ir a', label: n.label, icon: n.icon, to: n.to, haystack: `${n.label} ${n.keywords ?? ''}`,
  }))
  const upcoming: Entry[] = events
    .filter((e) => e.start.getTime() >= Date.now() - 86_400_000)
    .map((e) => ({
      id: e.id, group: 'Agenda', label: e.title, hint: `${e.kind === 'show' ? 'Show' : 'Ensayo'} · ${fmtDay(e.start)}`,
      icon: CalendarDays, to: '/app/agenda', haystack: `${e.title} ${e.place} ${e.kind}`,
    }))
  const songs: Entry[] = albums.flatMap((a) => a.songs.map((s) => ({
    id: s.id, group: 'Temas', label: s.title, hint: a.title, icon: Music2, to: '/app/discografia', haystack: `${s.title} ${a.title}`,
  })))
  const people: Entry[] = scene.map((s) => ({
    id: s.id, group: 'Escena', label: s.name, hint: `${s.tags[0]} · ${s.area}`, icon: Users,
    to: `/app/escena/${sceneRoute[s.kind]}?q=${encodeURIComponent(s.name)}`, haystack: `${s.name} ${s.tags.join(' ')} ${s.area}`,
  }))
  return [...pages, ...upcoming, ...songs, ...people]
}

const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const entries = useMemo(buildEntries, [])

  const results = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return entries.filter((e) => e.group === 'Ir a' || e.group === 'Agenda').slice(0, 12)
    const words = q.split(/\s+/)
    return entries.filter((e) => { const h = normalize(e.haystack); return words.every((w) => h.includes(w)) }).slice(0, 30)
  }, [query, entries])

  useEffect(() => { setActive(0) }, [query])
  useEffect(() => {
    if (open) { setQuery(''); requestAnimationFrame(() => inputRef.current?.focus()) }
  }, [open])
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const go = (e?: Entry) => { if (!e) return; onClose(); navigate(e.to) }

  const onKeyDown = (ev: React.KeyboardEvent) => {
    if (ev.key === 'ArrowDown') { ev.preventDefault(); setActive((i) => Math.min(i + 1, results.length - 1)) }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); setActive((i) => Math.max(i - 1, 0)) }
    else if (ev.key === 'Enter') { ev.preventDefault(); go(results[active]) }
    else if (ev.key === 'Escape') { onClose() }
  }

  let lastGroup = ''

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-label="Buscar"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-2xl shadow-black/60"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <Search className="size-[18px] text-zinc-500" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscá páginas, fechas, temas, bandas, salas…"
                className="h-14 flex-1 bg-transparent text-[15px] text-white placeholder:text-zinc-500 focus:outline-none"
                role="combobox"
                aria-expanded
                aria-controls="cmdk-list"
                aria-activedescendant={results[active] ? `cmdk-${results[active].id}` : undefined}
              />
              <kbd className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[11px] text-zinc-400 ring-1 ring-white/10">Esc</kbd>
            </div>
            <div ref={listRef} id="cmdk-list" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
              {results.length === 0 && <p className="px-3 py-10 text-center text-sm text-zinc-500">Sin resultados para “{query}”.</p>}
              {results.map((e, i) => {
                const header = e.group !== lastGroup ? (lastGroup = e.group) : null
                const Icon = e.icon
                return (
                  <div key={`${e.group}-${e.id}`}>
                    {header && <p className="px-3 pb-1 pt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">{header}</p>}
                    <button
                      id={`cmdk-${e.id}`}
                      data-index={i}
                      role="option"
                      aria-selected={i === active}
                      onMouseMove={() => setActive(i)}
                      onClick={() => go(e)}
                      className={cn('flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors', i === active ? 'bg-white/[0.07] text-white' : 'text-zinc-300')}
                    >
                      <Icon className="size-4 shrink-0 text-zinc-400" />
                      <span className="flex-1 truncate text-sm">{e.label}</span>
                      {e.hint && <span className="truncate text-[12px] text-zinc-500">{e.hint}</span>}
                      {i === active && <CornerDownLeft className="size-3.5 text-zinc-500" />}
                    </button>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
