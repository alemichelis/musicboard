import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Bell, LogOut, Menu, Plus, Search, X } from 'lucide-react'
import { nav } from '../nav'
import { band } from '../data/mock'
import { cn } from '../lib/format'
import { Logo } from './Logo'
import { CommandPalette } from './CommandPalette'
import { Avatar, buttonClass } from './ui'

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Link to="/" onClick={onNavigate}><Logo /></Link>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4" aria-label="Principal">
        {nav.map((group) => (
          <div key={group.label}>
            <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500">{group.label}</p>
            <ul className="space-y-0.5">
              {group.items.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/app'}
                    onClick={onNavigate}
                    className={({ isActive }) => cn(
                      'group relative flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] font-medium transition-colors',
                      isActive ? 'text-white' : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100',
                    )}
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute inset-0 rounded-xl bg-white/[0.07] ring-1 ring-white/10"
                            transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
                          />
                        )}
                        {isActive && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-brand-gradient" />}
                        <Icon className={cn('relative size-[18px] transition-colors', isActive ? 'text-brand-400' : 'text-zinc-500 group-hover:text-zinc-300')} />
                        <span className="relative">{label}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-3">
        <div className="glass flex items-center gap-3 rounded-2xl p-3">
          <Avatar name={band.name} src={band.avatar} size={38} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{band.name}</p>
            <p className="truncate text-[12px] text-zinc-500">Plan Pro · 4 integrantes</p>
          </div>
          <Link to="/" aria-label="Salir" className="rounded-lg p-1.5 text-zinc-500 hover:bg-white/5 hover:text-zinc-200"><LogOut className="size-4" /></Link>
        </div>
      </div>
    </div>
  )
}

export function AppShell() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPaletteOpen((o) => !o) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => { window.scrollTo({ top: 0 }) }, [location.pathname])

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <div className="relative min-h-screen">
      {/* Fondo ambiental */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/3 h-[480px] w-[720px] rounded-full bg-brand-600/15 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-[420px] w-[520px] rounded-full bg-flare-500/[0.08] blur-[120px]" />
        <div className="grid-fade absolute inset-x-0 top-0 h-[520px]" />
      </div>

      {/* Sidebar escritorio */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[260px] border-r border-white/[0.06] bg-ink-950/70 backdrop-blur-xl lg:block">
        <Sidebar />
      </aside>

      {/* Drawer móvil */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawerOpen(false)} />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-[280px] border-r border-white/10 bg-ink-900 lg:hidden"
              initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
            >
              <button onClick={() => setDrawerOpen(false)} aria-label="Cerrar menú" className="absolute right-3 top-4 rounded-lg p-2 text-zinc-400 hover:bg-white/5"><X className="size-5" /></button>
              <Sidebar onNavigate={() => setDrawerOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-[260px]">
        {/* Topbar */}
        <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-ink-950/60 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-4 sm:px-8">
            <button onClick={() => setDrawerOpen(true)} aria-label="Abrir menú" className="-ml-1 rounded-lg p-2 text-zinc-300 hover:bg-white/5 lg:hidden"><Menu className="size-5" /></button>
            <span className="lg:hidden"><Logo withText={false} /></span>

            <button
              onClick={() => setPaletteOpen(true)}
              className="group flex h-10 min-w-0 flex-1 items-center gap-3 rounded-xl bg-white/[0.04] px-3.5 text-left text-sm text-zinc-500 ring-1 ring-white/[0.08] transition hover:bg-white/[0.06] hover:text-zinc-300 sm:max-w-md"
            >
              <Search className="size-4" />
              <span className="flex-1 truncate">Buscar en Musicboard…</span>
              <kbd className="hidden rounded-md bg-white/[0.06] px-1.5 py-0.5 font-sans text-[11px] text-zinc-400 ring-1 ring-white/10 sm:inline">{isMac ? '⌘' : 'Ctrl'} K</kbd>
            </button>

            <div className="ml-auto flex items-center gap-2">
              <Link to="/app/agenda?nuevo=1" className={buttonClass('primary', 'sm', 'max-sm:hidden')}><Plus className="size-4" />Nueva fecha</Link>
              <button aria-label="Notificaciones" className="relative rounded-xl p-2.5 text-zinc-400 transition hover:bg-white/5 hover:text-white">
                <Bell className="size-[18px]" />
                <span className="absolute right-2 top-2 size-2 rounded-full bg-flare-500 ring-2 ring-ink-950" />
              </button>
              <Avatar name="Tomás Rey" hue={265} size={34} />
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-8 sm:py-10">
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }}>
            <Outlet />
          </motion.div>
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  )
}
