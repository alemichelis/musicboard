import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Check, MapPin, MessageCircle, Plus, Search } from 'lucide-react'
import { scene, type SceneKind } from '../data/mock'
import { cn } from '../lib/format'
import { Avatar, Badge, Button, Card, PageHeader } from '../components/ui'

const sections: Record<string, { kind: SceneKind; title: string; description: string; follow: string }> = {
  bandas: { kind: 'banda', title: 'Bandas', description: 'Otras bandas de la escena para compartir fechas, salas y público.', follow: 'Seguir' },
  salas: { kind: 'sala', title: 'Salas y locales', description: 'Salas de ensayo, estudios y venues para tocar en vivo.', follow: 'Guardar' },
  productores: { kind: 'productor', title: 'Productores', description: 'Producción, mezcla, mastering, booking y management.', follow: 'Guardar' },
}

export default function Escena() {
  const { tipo = 'bandas' } = useParams()
  const section = sections[tipo] ?? sections.bandas
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const [tag, setTag] = useState<string | null>(null)
  useEffect(() => setTag(null), [tipo])
  const [following, setFollowing] = useState<Set<string>>(new Set(['b3', 'l1']))

  const ofKind = scene.filter((s) => s.kind === section.kind)
  const tags = [...new Set(ofKind.flatMap((s) => s.tags))]
  const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
  const shown = ofKind.filter((s) =>
    (!tag || s.tags.includes(tag)) &&
    (!q || norm(`${s.name} ${s.area} ${s.tags.join(' ')}`).includes(norm(q))),
  )

  const toggle = (id: string) => setFollowing((f) => { const n = new Set(f); n.has(id) ? n.delete(id) : n.add(id); return n })

  return (
    <>
      <PageHeader eyebrow="Escena" title={section.title} description={section.description} />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative sm:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
          <input
            value={q}
            onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
            placeholder={`Buscar ${section.title.toLowerCase()}…`}
            className="h-10 w-full rounded-xl bg-white/[0.04] pl-10 pr-3 text-sm text-zinc-100 ring-1 ring-white/10 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500/60"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[null, ...tags].map((t) => (
            <button
              key={t ?? 'all'}
              onClick={() => setTag(t)}
              className={cn('rounded-full px-3 py-1.5 text-[12.5px] font-medium ring-1 ring-inset transition', tag === t ? 'bg-white text-ink-950 ring-white' : 'text-zinc-400 ring-white/10 hover:bg-white/5 hover:text-zinc-200')}
            >
              {t ?? 'Todos'}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((s) => {
            const on = following.has(s.id)
            return (
              <motion.div layout key={s.id} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
                <Card className="group relative h-full overflow-hidden p-5 transition hover:bg-white/[0.05]">
                  <div aria-hidden className="absolute -right-12 -top-12 size-36 rounded-full opacity-20 blur-3xl transition group-hover:opacity-35" style={{ background: `oklch(0.6 0.2 ${s.hue})` }} />
                  <div className="relative flex items-start gap-4">
                    <Avatar name={s.name} hue={s.hue} size={48} className="rounded-2xl" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-[16px] font-semibold text-white">{s.name}</p>
                      <p className="flex items-center gap-1 text-[13px] text-zinc-500"><MapPin className="size-3" />{s.area}</p>
                    </div>
                  </div>
                  <p className="relative mt-4 text-[13.5px] text-zinc-300">{s.detail}</p>
                  <div className="relative mt-3 flex flex-wrap gap-1.5">{s.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="relative mt-5 flex gap-2">
                    <Button size="sm" variant={on ? 'secondary' : 'primary'} onClick={() => toggle(s.id)} className="flex-1" aria-pressed={on}>
                      {on ? <><Check className="size-3.5" />{section.follow === 'Seguir' ? 'Siguiendo' : 'Guardado'}</> : <><Plus className="size-3.5" />{section.follow}</>}
                    </Button>
                    <Button size="sm" variant="secondary"><MessageCircle className="size-3.5" />Contactar</Button>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
      {shown.length === 0 && <p className="py-16 text-center text-sm text-zinc-500">No encontramos resultados con esos filtros.</p>}
    </>
  )
}
