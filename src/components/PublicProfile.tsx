import { CalendarDays, Eye, MapPin, Play } from 'lucide-react'
import { events, platforms } from '../data/mock'
import { cn, fmtCompact, fmtDay, fmtTime } from '../lib/format'
import { Badge } from './ui'

export interface ProfileData {
  name: string
  city: string
  bio: string
  genres: string[]
  cover: string
  avatar: string
  views: number
  members: { name: string; role: string }[]
}

/** La página que ve el público. Se usa en la vista previa del editor y en /b/:handle. */
export function PublicProfile({ data, compact = false }: { data: ProfileData; compact?: boolean }) {
  const shows = events.filter((e) => e.kind === 'show' && e.start.getTime() >= Date.now()).slice(0, 3)
  return (
    <div className="overflow-hidden rounded-2xl bg-ink-900 ring-1 ring-white/10">
      <div className={cn('relative', compact ? 'h-40' : 'h-64 sm:h-80')}>
        <img src={data.cover} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />
        <div className="absolute right-4 top-4"><Badge className="bg-black/40 backdrop-blur"><Eye className="size-3" />{fmtCompact(data.views)} visitas</Badge></div>
      </div>
      <div className={cn('relative -mt-14', compact ? 'px-5 pb-5' : 'px-6 pb-8 sm:px-10')}>
        <img src={data.avatar} alt="" className={cn('rounded-2xl bg-ink-800 object-cover ring-4 ring-ink-900', compact ? 'size-20' : 'size-28')} />
        <h1 className={cn('mt-4 font-display font-semibold tracking-tight text-white', compact ? 'text-2xl' : 'text-4xl')}>{data.name || 'Nombre de la banda'}</h1>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-zinc-400"><MapPin className="size-3.5" />{data.city}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">{data.genres.filter(Boolean).map((g) => <Badge key={g} tone="brand">{g}</Badge>)}</div>
        <p className={cn('mt-4 leading-relaxed text-zinc-300', compact ? 'text-[13.5px]' : 'max-w-2xl text-[15px]')}>{data.bio}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {platforms.map((p) => (
            <span key={p.id} className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-3 py-1.5 text-[12.5px] text-zinc-200 ring-1 ring-white/10">
              <span className="size-2 rounded-full" style={{ background: p.color }} />{p.name}
            </span>
          ))}
        </div>

        <div className={cn('mt-6 grid gap-6', !compact && 'md:grid-cols-2')}>
          <div>
            <h2 className="mb-2 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wider text-zinc-500"><CalendarDays className="size-3.5" />Próximos shows</h2>
            <ul className="divide-y divide-white/[0.06]">
              {shows.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-100">{s.place}</p>
                    <p className="text-[12px] capitalize text-zinc-500">{fmtDay(s.start)} · {fmtTime(s.start)}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-ink-950">Entradas</span>
                </li>
              ))}
            </ul>
          </div>
          {!compact && (
            <div>
              <h2 className="mb-2 flex items-center gap-2 text-[13px] font-semibold uppercase tracking-wider text-zinc-500"><Play className="size-3.5" />Integrantes</h2>
              <ul className="divide-y divide-white/[0.06]">
                {data.members.map((m) => (
                  <li key={m.name} className="flex justify-between py-2.5 text-sm"><span className="text-zinc-100">{m.name}</span><span className="text-zinc-500">{m.role}</span></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
