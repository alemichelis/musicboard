// Datos de demostración. Todo lo que hoy vive acá es lo que mañana va a venir del backend:
// cada export corresponde a un recurso de la API (banda, eventos, discos, redes, escena, equipo).

const today = new Date()
today.setHours(0, 0, 0, 0)

/** Fecha relativa a hoy, para que la demo nunca quede "vieja". */
function inDays(days: number, time = '20:00'): Date {
  const [h, m] = time.split(':').map(Number)
  const d = new Date(today)
  d.setDate(d.getDate() + days)
  d.setHours(h, m, 0, 0)
  return d
}

// ─── Banda ────────────────────────────────────────────────────────────────

export const band = {
  name: 'Jakks',
  handle: 'jakks',
  city: 'Buenos Aires, Argentina',
  genres: ['Rock alternativo', 'Indie'],
  bio: 'Jakks es una banda de rock alternativo de Buenos Aires. Guitarras con fuzz, coros grandes y shows que terminan con todos cantando.',
  cover: '/img/jakks.jpg',
  avatar: '/img/jakks-avatar.svg',
  profileViews: 50000,
  isPublic: true,
  links: {
    spotify: 'https://open.spotify.com',
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
  members: [
    { name: 'Tomás Rey', role: 'Voz y guitarra' },
    { name: 'Lucía Ferro', role: 'Guitarra' },
    { name: 'Nico Paz', role: 'Bajo y coros' },
    { name: 'Juli Sosa', role: 'Batería' },
  ],
}

// ─── Agenda: ensayos y shows ─────────────────────────────────────────────

export type EventKind = 'ensayo' | 'show'

export interface BandEvent {
  id: string
  kind: EventKind
  title: string
  place: string
  address: string
  start: Date
  durationMin: number
  notes?: string
  ticketsSold?: number
  capacity?: number
}

export const events: BandEvent[] = [
  { id: 'e1', kind: 'ensayo', title: 'Ensayo general', place: 'Sala El Galpón', address: 'Av. Corrientes 4200, Almagro', start: inDays(1, '19:00'), durationMin: 180, notes: 'Pasar el set completo del Niceto.' },
  { id: 's1', kind: 'show', title: 'Jakks en Niceto Club', place: 'Niceto Club', address: 'Niceto Vega 5510, Palermo', start: inDays(4, '21:30'), durationMin: 90, ticketsSold: 412, capacity: 600 },
  { id: 'e2', kind: 'ensayo', title: 'Ensayo de coros', place: 'Sala Abasto', address: 'Lavalle 3100, Abasto', start: inDays(6, '18:00'), durationMin: 120 },
  { id: 'e3', kind: 'ensayo', title: 'Preproducción disco', place: 'Estudio La Nave', address: 'Thames 1800, Palermo', start: inDays(9, '15:00'), durationMin: 240, notes: 'Traer las maquetas de "Ruido Blanco".' },
  { id: 's2', kind: 'show', title: 'Fecha compartida con Los Vecinos', place: 'La Tangente', address: 'Honduras 5329, Palermo', start: inDays(12, '22:00'), durationMin: 60, ticketsSold: 140, capacity: 300 },
  { id: 'e4', kind: 'ensayo', title: 'Ensayo general', place: 'Sala El Galpón', address: 'Av. Corrientes 4200, Almagro', start: inDays(15, '19:00'), durationMin: 180 },
  { id: 's3', kind: 'show', title: 'Festival Ruido Sur', place: 'Club Atlético Sur', address: 'Av. Mitre 1500, Avellaneda', start: inDays(19, '19:00'), durationMin: 45, ticketsSold: 1850, capacity: 3000 },
  { id: 'e5', kind: 'ensayo', title: 'Ensayo acústico', place: 'Sala Abasto', address: 'Lavalle 3100, Abasto', start: inDays(22, '18:30'), durationMin: 120 },
  { id: 's4', kind: 'show', title: 'Jakks en Groove', place: 'Groove', address: 'Av. Santa Fe 4389, Palermo', start: inDays(27, '21:00'), durationMin: 90, ticketsSold: 220, capacity: 1000 },
  { id: 'e6', kind: 'ensayo', title: 'Ensayo general', place: 'Sala El Galpón', address: 'Av. Corrientes 4200, Almagro', start: inDays(-3, '19:00'), durationMin: 180 },
  { id: 's0', kind: 'show', title: 'Jakks en Uniclub', place: 'Uniclub', address: 'Guardia Vieja 3360, Abasto', start: inDays(-8, '21:00'), durationMin: 75, ticketsSold: 380, capacity: 400 },
].sort((a, b) => a.start.getTime() - b.start.getTime()) as BandEvent[]

// ─── Discografía ─────────────────────────────────────────────────────────

export const instruments = ['Guitarra 1', 'Guitarra 2', 'Bajo', 'Voz', 'Coros', 'Batería'] as const
export type Instrument = (typeof instruments)[number]

/** Estado de grabación de cada pista: un orden fijo, de menor a mayor avance. */
export const stemStates = ['pendiente', 'demo', 'grabado', 'mezclado'] as const
export type StemState = (typeof stemStates)[number]

export interface Song {
  id: string
  title: string
  bpm: number
  key: string
  stems: Record<Instrument, StemState>
}

export interface Album {
  id: string
  title: string
  type: 'Álbum' | 'EP' | 'Single'
  year: number
  status: 'publicado' | 'en producción'
  cover: string
  songs: Song[]
}

function stems(...s: StemState[]): Record<Instrument, StemState> {
  return Object.fromEntries(instruments.map((inst, i) => [inst, s[i] ?? 'pendiente'])) as Record<Instrument, StemState>
}

export const albums: Album[] = [
  {
    id: 'a2',
    title: 'Ruido Blanco',
    type: 'Álbum',
    year: 2027,
    status: 'en producción',
    cover: 'linear-gradient(135deg,#7c3aed,#d946ef 55%,#fb923c)',
    songs: [
      { id: 't1', title: 'Ruido Blanco', bpm: 128, key: 'Mi menor', stems: stems('mezclado', 'mezclado', 'mezclado', 'grabado', 'grabado', 'mezclado') },
      { id: 't2', title: 'Avenida', bpm: 96, key: 'La mayor', stems: stems('grabado', 'grabado', 'grabado', 'demo', 'pendiente', 'grabado') },
      { id: 't3', title: 'Fuego lento', bpm: 84, key: 'Re menor', stems: stems('grabado', 'demo', 'grabado', 'demo', 'demo', 'grabado') },
      { id: 't4', title: 'Las 4 AM', bpm: 140, key: 'Si menor', stems: stems('demo', 'demo', 'demo', 'demo', 'pendiente', 'demo') },
      { id: 't5', title: 'Volver a casa', bpm: 72, key: 'Sol mayor', stems: stems('demo', 'pendiente', 'pendiente', 'demo', 'pendiente', 'pendiente') },
    ],
  },
  {
    id: 'a1',
    title: 'Primeras Luces',
    type: 'EP',
    year: 2024,
    status: 'publicado',
    cover: 'linear-gradient(135deg,#0ea5e9,#6366f1 60%,#1e1b4b)',
    songs: [
      { id: 'p1', title: 'Primeras luces', bpm: 118, key: 'Do mayor', stems: stems('mezclado', 'mezclado', 'mezclado', 'mezclado', 'mezclado', 'mezclado') },
      { id: 'p2', title: 'Humo', bpm: 102, key: 'Fa# menor', stems: stems('mezclado', 'mezclado', 'mezclado', 'mezclado', 'mezclado', 'mezclado') },
      { id: 'p3', title: 'Ciudad dormida', bpm: 90, key: 'Mi mayor', stems: stems('mezclado', 'mezclado', 'mezclado', 'mezclado', 'mezclado', 'mezclado') },
    ],
  },
]

// ─── Redes ───────────────────────────────────────────────────────────────

export interface Platform {
  id: 'spotify' | 'youtube' | 'instagram' | 'facebook'
  name: string
  metric: string
  total: number
  newThisMonth: number
  secondary: string
  /** Slot categórico fijo: el color sigue a la plataforma en toda la app. */
  color: string
}

export const platforms: Platform[] = [
  { id: 'spotify', name: 'Spotify', metric: 'oyentes mensuales', total: 18400, newThisMonth: 500, secondary: '62 mil reproducciones', color: 'var(--color-series-1)' },
  { id: 'youtube', name: 'YouTube', metric: 'suscriptores', total: 6200, newThisMonth: 200, secondary: '1.000 vistas nuevas', color: 'var(--color-series-2)' },
  { id: 'instagram', name: 'Instagram', metric: 'seguidores', total: 12900, newThisMonth: 100, secondary: '4,8% de interacción', color: 'var(--color-series-3)' },
  { id: 'facebook', name: 'Facebook', metric: 'seguidores', total: 3100, newThisMonth: 200, secondary: '35 mil de alcance', color: 'var(--color-series-4)' },
]

/** Audiencia total (todas las plataformas) por semana, últimas 12 semanas. */
export const audienceWeekly: { label: string; value: number }[] = (() => {
  const values = [36100, 36400, 36800, 37000, 37600, 38200, 38500, 39000, 39400, 39700, 40100, 40600]
  return values.map((value, i) => {
    const d = new Date(today)
    d.setDate(d.getDate() - (values.length - 1 - i) * 7)
    return { label: d.toLocaleDateString('es-AR', { day: 'numeric', month: 'short' }), value }
  })
})()

// ─── Escena: bandas, salas y productores ─────────────────────────────────

export type SceneKind = 'banda' | 'sala' | 'productor'

export interface SceneEntry {
  id: string
  kind: SceneKind
  name: string
  area: string
  tags: string[]
  detail: string
  hue: number
}

export const scene: SceneEntry[] = [
  { id: 'b1', kind: 'banda', name: 'Los Vecinos', area: 'La Plata', tags: ['Indie', 'Pop'], detail: '8,2 mil oyentes mensuales', hue: 200 },
  { id: 'b2', kind: 'banda', name: 'Marea Baja', area: 'Rosario', tags: ['Shoegaze'], detail: '3,1 mil oyentes mensuales', hue: 170 },
  { id: 'b3', kind: 'banda', name: 'Cometa Azul', area: 'CABA', tags: ['Rock', 'Psicodelia'], detail: '15 mil oyentes mensuales', hue: 260 },
  { id: 'b4', kind: 'banda', name: 'Furia Mansa', area: 'Córdoba', tags: ['Punk'], detail: '5,6 mil oyentes mensuales', hue: 20 },
  { id: 'b5', kind: 'banda', name: 'Señal Débil', area: 'CABA', tags: ['Post-rock'], detail: '2,4 mil oyentes mensuales', hue: 300 },
  { id: 'l1', kind: 'sala', name: 'Sala El Galpón', area: 'Almagro', tags: ['Sala de ensayo', 'Backline'], detail: '3 salas · desde $12.000/h', hue: 40 },
  { id: 'l2', kind: 'sala', name: 'Sala Abasto', area: 'Abasto', tags: ['Sala de ensayo'], detail: '2 salas · desde $9.000/h', hue: 90 },
  { id: 'l3', kind: 'sala', name: 'Niceto Club', area: 'Palermo', tags: ['Venue', '600 personas'], detail: 'Agenda abierta para marzo', hue: 330 },
  { id: 'l4', kind: 'sala', name: 'La Tangente', area: 'Palermo', tags: ['Venue', '300 personas'], detail: 'Fechas compartidas los jueves', hue: 230 },
  { id: 'l5', kind: 'sala', name: 'Estudio La Nave', area: 'Palermo', tags: ['Estudio', 'Mezcla'], detail: 'Grabación en vivo y mezcla', hue: 150 },
  { id: 'p1', kind: 'productor', name: 'Caro Méndez', area: 'CABA', tags: ['Producción', 'Mezcla'], detail: 'Produjo 40+ discos de indie', hue: 280 },
  { id: 'p2', kind: 'productor', name: 'Fede Ilarregui', area: 'La Plata', tags: ['Mastering'], detail: 'Mastering analógico', hue: 10 },
  { id: 'p3', kind: 'productor', name: 'Ruido Rosa Booking', area: 'CABA', tags: ['Booking', 'Management'], detail: 'Arma giras por el interior', hue: 340 },
]

export const news: { id: string; source: string; title: string; when: string; kind: 'noticia' | 'banda' }[] = [
  { id: 'n1', source: 'SADAIC', title: 'Abrió la convocatoria para registrar obras inéditas antes de fin de año', when: 'hace 2 h', kind: 'noticia' },
  { id: 'n2', source: 'Cometa Azul', title: 'Estrenó "Órbita", primer adelanto de su nuevo disco', when: 'hace 5 h', kind: 'banda' },
  { id: 'n3', source: 'Festival Ruido Sur', title: 'Confirmó la grilla completa: 24 bandas en 2 escenarios', when: 'ayer', kind: 'noticia' },
  { id: 'n4', source: 'Los Vecinos', title: 'Buscan banda para compartir fecha en La Tangente', when: 'ayer', kind: 'banda' },
  { id: 'n5', source: 'SADEM', title: 'Nuevo tarifario mínimo para músicos en vivo', when: 'hace 3 días', kind: 'noticia' },
]

export const resources = [
  { name: 'RouteNote', blurb: 'Distribuí tu música en Spotify, Apple Music y más.', image: '/img/routenote.jpg', href: 'https://routenote.com' },
  { name: 'SADAIC', blurb: 'Registrá tus obras y cobrá derechos de autor en Argentina.', image: '/img/sadaic.jpg', href: 'https://www.sadaic.org.ar' },
  { name: 'SADEM', blurb: 'Sindicato Argentino de Músicos: tarifas y respaldo.', image: '/img/sadem.png', href: 'https://www.sadem.org.ar' },
]

// ─── Equipo y permisos ───────────────────────────────────────────────────

export const permissionAreas = ['Agenda', 'Discografía', 'Media', 'Redes', 'Perfil', 'Equipo'] as const
export type PermissionArea = (typeof permissionAreas)[number]

export type Role = 'Admin' | 'Editor' | 'Lectura'

export interface TeamMember {
  id: string
  name: string
  email: string
  role: Role
  title: string
  permissions: PermissionArea[]
  hue: number
}

export const team: TeamMember[] = [
  { id: 'u1', name: 'Tomás Rey', email: 'tomas@jakks.band', role: 'Admin', title: 'Voz y guitarra', permissions: [...permissionAreas], hue: 265 },
  { id: 'u2', name: 'Vale Ortiz', email: 'vale@ruidorosa.ar', role: 'Editor', title: 'Management', permissions: ['Agenda', 'Redes', 'Perfil'], hue: 20 },
  { id: 'u3', name: 'Martín Gil', email: 'martin@prensa.ar', role: 'Editor', title: 'Prensa', permissions: ['Redes', 'Media'], hue: 160 },
  { id: 'u4', name: 'Caro Méndez', email: 'caro@lanave.ar', role: 'Lectura', title: 'Productora', permissions: ['Discografía'], hue: 300 },
]
