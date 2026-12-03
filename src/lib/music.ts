import { CircleCheckBig, CircleDashed, CircleDot, Disc, type LucideIcon } from 'lucide-react'
import { instruments, stemStates, type Album, type Song, type StemState } from '../data/mock'

/** Cada estado lleva ícono + texto: el color nunca es la única pista. */
export const stemMeta: Record<StemState, { label: string; icon: LucideIcon; className: string }> = {
  pendiente: { label: 'Pendiente', icon: CircleDashed, className: 'text-zinc-500 bg-white/[0.03] ring-white/[0.06]' },
  demo: { label: 'Demo', icon: CircleDot, className: 'text-amber-200 bg-warning/10 ring-warning/25' },
  grabado: { label: 'Grabado', icon: Disc, className: 'text-sky-200 bg-series-1/15 ring-series-1/30' },
  mezclado: { label: 'Mezclado', icon: CircleCheckBig, className: 'text-emerald-200 bg-good/15 ring-good/30' },
}

export const nextStemState = (s: StemState): StemState => stemStates[(stemStates.indexOf(s) + 1) % stemStates.length]

/** Avance 0..1 de un tema: promedio del estado de sus pistas. */
export function songProgress(song: Song): number {
  const max = stemStates.length - 1
  return instruments.reduce((acc, i) => acc + stemStates.indexOf(song.stems[i]), 0) / (instruments.length * max)
}

export function albumProgress(album: Album): number {
  if (!album.songs.length) return 0
  return album.songs.reduce((a, s) => a + songProgress(s), 0) / album.songs.length
}
