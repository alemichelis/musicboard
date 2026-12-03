import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, CalendarDays, Disc3, Eye, Mic2, Newspaper, Ticket, TrendingUp, Users } from 'lucide-react'
import { albums, audienceWeekly, band, events, news, platforms, resources } from '../data/mock'
import { daysUntil, fmt, fmtCompact, fmtDay } from '../lib/format'
import { albumProgress, songProgress } from '../lib/music'
import { AreaChart, ProgressRing } from '../components/charts'
import { EventRow } from '../components/EventRow'
import { Badge, Card, CardHeader, PageHeader, Segmented, Stat, buttonClass, stagger } from '../components/ui'

export default function Resumen() {
  const now = Date.now()
  const upcoming = events.filter((e) => e.start.getTime() >= now)
  const nextShow = upcoming.find((e) => e.kind === 'show')
  const rehearsalsThisWeek = upcoming.filter((e) => e.kind === 'ensayo' && daysUntil(e.start) <= 7).length
  const newFollowers = platforms.reduce((a, p) => a + p.newThisMonth, 0)
  const wip = albums.find((a) => a.status === 'en producción')!
  const [feed, setFeed] = useState<'todo' | 'noticia' | 'banda'>('todo')
  const hour = new Date().getHours()
  const greeting = hour < 13 ? 'Buen día' : hour < 20 ? 'Buenas tardes' : 'Buenas noches'

  const first = audienceWeekly[0].value
  const last = audienceWeekly[audienceWeekly.length - 1].value

  return (
    <>
      <PageHeader
        eyebrow={new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}
        title={<>{greeting}, <span className="text-gradient">{band.name}</span></>}
        description="Todo lo que pasa con la banda, en una sola pantalla."
        actions={<Link to="/app/perfil" className={buttonClass('secondary', 'md')}><Eye className="size-4" />Ver perfil público</Link>}
      />

      <motion.div variants={stagger.container} initial="hidden" animate="show" className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <motion.div variants={stagger.item}>
          <Stat label="Próximo show" icon={<Ticket className="size-4" />} value={nextShow ? `${daysUntil(nextShow.start)} días` : '—'} hint={nextShow ? `${nextShow.place} · ${fmtDay(nextShow.start)}` : 'Sin fechas'} />
        </motion.div>
        <motion.div variants={stagger.item}>
          <Stat label="Ensayos esta semana" icon={<Mic2 className="size-4" />} value={rehearsalsThisWeek} hint={`${upcoming.filter((e) => e.kind === 'ensayo').length} agendados en total`} />
        </motion.div>
        <motion.div variants={stagger.item}>
          <Stat label="Seguidores nuevos" icon={<Users className="size-4" />} value={`+${fmt(newFollowers)}`} hint="Últimos 30 días, todas las redes" />
        </motion.div>
        <motion.div variants={stagger.item}>
          <Stat label="Visitas al perfil" icon={<Eye className="size-4" />} value={fmtCompact(band.profileViews)} hint="Desde que se publicó" />
        </motion.div>
      </motion.div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        {/* Agenda */}
        <Card className="xl:col-span-2">
          <CardHeader
            icon={<CalendarDays className="size-4" />}
            title="Próximas fechas"
            subtitle={`${upcoming.filter((e) => e.kind === 'show').length} shows y ${upcoming.filter((e) => e.kind === 'ensayo').length} ensayos por delante`}
            action={<Link to="/app/agenda" className={buttonClass('ghost', 'sm')}>Ver agenda <ArrowUpRight className="size-3.5" /></Link>}
          />
          <div className="p-2 pt-3">
            {upcoming.slice(0, 5).map((e) => <EventRow key={e.id} event={e} />)}
          </div>
        </Card>

        {/* Disco en producción */}
        <Card className="flex flex-col">
          <CardHeader
            icon={<Disc3 className="size-4" />}
            title={wip.title}
            subtitle={`${wip.type} en producción · ${wip.songs.length} temas`}
            action={<Link to="/app/discografia" className={buttonClass('ghost', 'sm')}>Abrir <ArrowUpRight className="size-3.5" /></Link>}
          />
          <div className="flex items-center gap-4 px-5 pt-5">
            <ProgressRing value={albumProgress(wip)} size={72} stroke={6} label="Avance del disco" />
            <p className="text-[13px] leading-relaxed text-zinc-400">Avance general de grabación y mezcla de todas las pistas.</p>
          </div>
          <ul className="mt-4 space-y-3 px-5 pb-5">
            {wip.songs.map((s) => {
              const p = songProgress(s)
              return (
                <li key={s.id}>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-zinc-300">{s.title}</span>
                    <span className="tabular-nums text-zinc-500">{Math.round(p * 100)}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-white/[0.06]">
                    <div className="h-full rounded-full bg-brand-gradient transition-[width] duration-700" style={{ width: `${p * 100}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </Card>

        {/* Audiencia */}
        <Card className="xl:col-span-2">
          <CardHeader
            icon={<TrendingUp className="size-4" />}
            title="Audiencia total"
            subtitle="Seguidores sumados de Spotify, YouTube, Instagram y Facebook · últimas 12 semanas"
            action={<Badge tone="good">+{fmt(last - first)}</Badge>}
          />
          <div className="px-3 pb-4 pt-4">
            <AreaChart data={audienceWeekly} />
          </div>
        </Card>

        {/* Novedades */}
        <Card>
          <CardHeader
            icon={<Newspaper className="size-4" />}
            title="Novedades"
            action={
              <Segmented layoutId="feed" value={feed} onChange={setFeed} options={[
                { value: 'todo', label: 'Todo' }, { value: 'banda', label: 'Bandas' }, { value: 'noticia', label: 'Noticias' },
              ]} />
            }
          />
          <ul className="mt-2 divide-y divide-white/[0.05] px-5 pb-3">
            {news.filter((n) => feed === 'todo' || n.kind === feed).map((n) => (
              <motion.li layout key={n.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-3">
                <div className="flex items-center gap-2 text-[12px]">
                  <span className="font-medium text-zinc-300">{n.source}</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-500">{n.when}</span>
                </div>
                <p className="mt-1 text-[13.5px] leading-snug text-zinc-200">{n.title}</p>
              </motion.li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Recursos */}
      <h2 className="mb-4 mt-10 font-display text-lg font-semibold text-white">Recursos para tu música</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {resources.map((r) => (
          <a key={r.name} href={r.href} target="_blank" rel="noreferrer" className="group glass relative flex items-center gap-4 overflow-hidden rounded-2xl p-4 transition hover:bg-white/[0.06]">
            <img src={r.image} alt="" className="size-14 shrink-0 rounded-xl bg-white object-contain p-1.5" />
            <div className="min-w-0">
              <p className="flex items-center gap-1 font-medium text-white">{r.name}<ArrowUpRight className="size-3.5 text-zinc-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" /></p>
              <p className="mt-0.5 text-[13px] text-zinc-400">{r.blurb}</p>
            </div>
          </a>
        ))}
      </div>
    </>
  )
}
