import {
  CalendarDays, Disc3, Images, LayoutDashboard, Radio, UserRound,
  Guitar, Building2, SlidersHorizontal, ShieldCheck, type LucideIcon,
} from 'lucide-react'

export interface NavItem { to: string; label: string; icon: LucideIcon; keywords?: string }
export interface NavGroup { label: string; items: NavItem[] }

/**
 * Arquitectura de la app. Las 15 páginas sueltas del prototipo original quedan agrupadas así:
 *  - Mi banda: lo que la banda gestiona (dashboard, ensayos+shows, discos, fotos+videos, redes, perfil público)
 *  - Escena: el directorio de la comunidad (otras bandas, salas/locales, productores)
 *  - Cuenta: otros usuarios de la cuenta y sus permisos
 */
export const nav: NavGroup[] = [
  {
    label: 'Mi banda',
    items: [
      { to: '/app', label: 'Resumen', icon: LayoutDashboard, keywords: 'dashboard inicio home' },
      { to: '/app/agenda', label: 'Agenda', icon: CalendarDays, keywords: 'ensayos shows calendario fechas' },
      { to: '/app/discografia', label: 'Discografía', icon: Disc3, keywords: 'discos temas pistas audio mp3 grabación' },
      { to: '/app/media', label: 'Fotos y videos', icon: Images, keywords: 'fotos videos media galería' },
      { to: '/app/redes', label: 'Redes', icon: Radio, keywords: 'social media spotify youtube instagram facebook' },
      { to: '/app/perfil', label: 'Perfil público', icon: UserRound, keywords: 'perfil público bio links' },
    ],
  },
  {
    label: 'Escena',
    items: [
      { to: '/app/escena/bandas', label: 'Bandas', icon: Guitar, keywords: 'usuarios otras bandas artistas' },
      { to: '/app/escena/salas', label: 'Salas y locales', icon: Building2, keywords: 'locales venues salas de ensayo estudios' },
      { to: '/app/escena/productores', label: 'Productores', icon: SlidersHorizontal, keywords: 'productores booking mezcla mastering' },
    ],
  },
  {
    label: 'Cuenta',
    items: [
      { to: '/app/equipo', label: 'Equipo y permisos', icon: ShieldCheck, keywords: 'otros usuarios delegar permisos roles' },
    ],
  },
]

export const allNavItems = nav.flatMap((g) => g.items)
