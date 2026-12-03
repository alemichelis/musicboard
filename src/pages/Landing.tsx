import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, CalendarDays, Check, Disc3, Globe, Radio, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { resources } from '../data/mock'
import { Logo } from '../components/Logo'
import { buttonClass, Equalizer } from '../components/ui'
import { cn } from '../lib/format'

const features = [
  { icon: CalendarDays, title: 'Agenda compartida', text: 'Ensayos y shows en un solo calendario. Todos saben dónde y cuándo.' },
  { icon: Disc3, title: 'Disco pista por pista', text: 'Seguí qué está en demo, grabado o mezclado y escuchá las maquetas.' },
  { icon: Radio, title: 'Redes en un vistazo', text: 'Spotify, YouTube, Instagram y Facebook, sumados en un solo número.' },
  { icon: Globe, title: 'Perfil público', text: 'Una página linda para fans, salas y prensa, que se actualiza sola.' },
  { icon: Users, title: 'La escena, conectada', text: 'Encontrá bandas para compartir fecha, salas y productores.' },
  { icon: ShieldCheck, title: 'Permisos finos', text: 'Sumá a tu manager o prensa y elegí qué puede ver y tocar cada uno.' },
]

const plans = [
  { name: 'Gratis', price: '0', blurb: 'Para arrancar', items: ['1 banda', 'Agenda y perfil público', '2 GB de material', 'Hasta 4 integrantes'], cta: 'Empezar gratis' },
  { name: 'Pro', price: '15', blurb: 'Para bandas que tocan seguido', items: ['Todo lo de Gratis', 'Discografía con audio', '20 GB de material', 'Equipo y permisos', 'Estadísticas de redes'], cta: 'Probar 14 días', featured: true },
  { name: 'Sello', price: '29', blurb: 'Para managers y sellos', items: ['Hasta 10 bandas', '100 GB de material', 'Varios managers', 'Soporte prioritario'], cta: 'Hablar con ventas' },
]

const fade = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-80px' }, transition: { duration: 0.5, ease: 'easeOut' as const } }

export default function Landing() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-260px] h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[140px]" />
        <div className="absolute right-[-200px] top-[300px] h-[400px] w-[500px] rounded-full bg-flare-500/15 blur-[120px]" />
        <div className="grid-fade absolute inset-x-0 top-0 h-[800px]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-ink-950/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
            <a href="#funciones" className="hover:text-white">Funciones</a>
            <a href="#recursos" className="hover:text-white">Recursos</a>
            <a href="#precios" className="hover:text-white">Precios</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className={buttonClass('ghost', 'sm')}>Entrar</Link>
            <Link to="/registro" className={buttonClass('primary', 'sm')}>Crear cuenta</Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-20 text-center sm:pt-28">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-3.5 py-1.5 text-[13px] text-zinc-300 ring-1 ring-white/10">
            <Sparkles className="size-3.5 text-flare-500" />Hecho para bandas independientes
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl">
            Tu banda, <span className="text-gradient">en un solo lugar.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            Agenda de ensayos y shows, el disco pista por pista, fotos, videos, redes y tu equipo. Todo ordenado, para que ustedes se ocupen de tocar.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/registro" className={buttonClass('primary', 'lg')}>Empezar gratis<ArrowRight className="size-4" /></Link>
            <Link to="/app" className={buttonClass('secondary', 'lg')}>Ver la demo</Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 18 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: 1200 }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="absolute -inset-px rounded-[22px] bg-gradient-to-b from-white/20 to-white/0" />
          <HeroPreview />
        </motion.div>
      </section>

      {/* Funciones */}
      <section id="funciones" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <motion.div {...fade} className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-white">Todo lo que hoy está en chats, planillas y notas.</h2>
          <p className="mt-4 text-zinc-400">Musicboard junta las partes sueltas de llevar una banda adelante.</p>
        </motion.div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div key={f.title} {...fade} transition={{ ...fade.transition, delay: i * 0.05 }} className="glass group rounded-2xl p-6 transition hover:bg-white/[0.06]">
              <div className="grid size-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-lg shadow-flare-500/20 transition group-hover:scale-105"><f.icon className="size-5" /></div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-400">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recursos */}
      <section id="recursos" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <motion.div {...fade} className="max-w-2xl">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-white">Lo que toda banda en Argentina necesita tener a mano.</h2>
        </motion.div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {resources.map((r) => (
            <motion.a {...fade} key={r.name} href={r.href} target="_blank" rel="noreferrer" className="glass group overflow-hidden rounded-2xl transition hover:bg-white/[0.06]">
              <div className="grid h-40 place-items-center bg-white p-6"><img src={r.image} alt={r.name} className="max-h-full object-contain transition duration-500 group-hover:scale-105" /></div>
              <div className="p-5">
                <p className="flex items-center gap-1.5 font-display text-lg font-semibold text-white">{r.name}<ArrowUpRight className="size-4 text-zinc-500 group-hover:text-white" /></p>
                <p className="mt-1 text-[14px] text-zinc-400">{r.blurb}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Precios */}
      <section id="precios" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <motion.div {...fade} className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-white">Precios simples.</h2>
          <p className="mt-4 text-zinc-400">Empezá gratis. Pasate a Pro cuando la banda lo necesite. Precios en dólares, por mes.</p>
        </motion.div>
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {plans.map((p) => (
            <motion.div {...fade} key={p.name} className={cn('relative rounded-3xl p-7', p.featured ? 'bg-gradient-to-b from-brand-600/25 to-flare-500/5 ring-1 ring-brand-500/50' : 'glass')}>
              {p.featured && <span className="absolute -top-3 left-7 rounded-full bg-brand-gradient px-3 py-1 text-[12px] font-semibold text-white">Más elegido</span>}
              <p className="font-display text-lg font-semibold text-white">{p.name}</p>
              <p className="text-[14px] text-zinc-400">{p.blurb}</p>
              <p className="mt-6 flex items-baseline gap-1"><span className="text-zinc-400">US$</span><span className="font-display text-5xl font-semibold tracking-tight text-white">{p.price}</span><span className="text-zinc-500">/mes</span></p>
              <ul className="mt-6 space-y-3 text-[14px] text-zinc-300">
                {p.items.map((it) => <li key={it} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-brand-400" />{it}</li>)}
              </ul>
              <Link to="/registro" className={buttonClass(p.featured ? 'primary' : 'secondary', 'lg', 'mt-8 w-full')}>{p.cta}</Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <motion.div {...fade} className="relative overflow-hidden rounded-3xl bg-brand-gradient p-10 text-center sm:p-16">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgb(255_255_255/0.35),transparent_50%)]" />
          <h2 className="relative font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">Menos planillas. Más ensayos.</h2>
          <Link to="/registro" className="relative mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 font-medium text-ink-950 transition hover:scale-[1.02]">Crear la cuenta de mi banda<ArrowRight className="size-4" /></Link>
        </motion.div>
      </section>

      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-[13px] text-zinc-500 sm:flex-row">
          <Logo className="opacity-80" />
          <nav className="flex gap-6"><a href="#funciones" className="hover:text-zinc-300">Funciones</a><a href="#precios" className="hover:text-zinc-300">Precios</a><Link to="/app" className="hover:text-zinc-300">Demo</Link></nav>
          <p>© {new Date().getFullYear()} Musicboard</p>
        </div>
      </footer>
    </div>
  )
}

/** Maqueta del producto hecha con HTML: liviana, nítida en cualquier pantalla. */
function HeroPreview() {
  const bars = [38, 52, 44, 61, 58, 72, 66, 80, 76, 88, 84, 96]
  return (
    <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-ink-900/90 text-left shadow-2xl shadow-brand-900/40 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="size-3 rounded-full bg-white/10" /><span className="size-3 rounded-full bg-white/10" /><span className="size-3 rounded-full bg-white/10" />
        <span className="mx-auto rounded-md bg-white/[0.04] px-3 py-1 text-[11px] text-zinc-500">musicboard.app/jakks</span>
      </div>
      <div className="grid gap-4 p-4 sm:grid-cols-[180px_1fr] sm:p-5">
        <div className="hidden space-y-1.5 sm:block">
          {['Resumen', 'Agenda', 'Discografía', 'Fotos y videos', 'Redes', 'Perfil público'].map((l, i) => (
            <div key={l} className={cn('rounded-lg px-3 py-2 text-[12.5px]', i === 0 ? 'bg-white/[0.07] text-white' : 'text-zinc-500')}>{l}</div>
          ))}
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {[['Próximo show', '4 días'], ['Seguidores nuevos', '+1.000'], ['Avance del disco', '46%']].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/[0.06]">
                <p className="text-[10.5px] text-zinc-500 sm:text-[11.5px]">{k}</p>
                <p className="mt-1 font-display text-lg font-semibold text-white sm:text-2xl">{v}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
            <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/[0.06]">
              <p className="text-[11.5px] text-zinc-500">Audiencia total</p>
              <div className="mt-3 flex h-28 items-end gap-1.5">
                {bars.map((h, i) => <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.6 + i * 0.04, duration: 0.6, ease: 'easeOut' }} className="flex-1 rounded-t-[4px] bg-gradient-to-t from-brand-600/60 to-flare-500" />)}
              </div>
            </div>
            <div className="space-y-2 rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/[0.06]">
              <p className="text-[11.5px] text-zinc-500">Próximas fechas</p>
              {[['Ensayo general', 'Mañana · 19:00', 'bg-series-1'], ['Niceto Club', 'Sáb · 21:30', 'bg-flare-500'], ['La Tangente', 'Jue · 22:00', 'bg-flare-500']].map(([t, d, c]) => (
                <div key={t} className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] px-2.5 py-2">
                  <span className={cn('size-2 rounded-full', c)} />
                  <span className="flex-1 truncate text-[12.5px] text-zinc-200">{t}</span>
                  <span className="text-[11px] text-zinc-500">{d}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 pt-1 text-[11.5px] text-brand-400"><Equalizer />Sonando: Ruido Blanco (demo)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
