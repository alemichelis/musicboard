import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Music2, Pause, Play, Plus, Trash2, Upload, X } from 'lucide-react'
import { albums as seed, instruments, stemStates, type Album, type Instrument, type Song } from '../data/mock'
import { cn } from '../lib/format'
import { albumProgress, nextStemState, songProgress, stemMeta } from '../lib/music'
import { ProgressRing } from '../components/charts'
import { Badge, Button, Card, Equalizer, PageHeader } from '../components/ui'

interface Track { songId: string; title: string; url: string; fileName: string }

export default function Discografia() {
  const [albums, setAlbums] = useState<Album[]>(seed)
  const [albumId, setAlbumId] = useState(seed[0].id)
  const [tracks, setTracks] = useState<Record<string, Track>>({})
  const [playing, setPlaying] = useState<Track | null>(null)
  const album = albums.find((a) => a.id === albumId)!

  const updateSongs = (fn: (songs: Song[]) => Song[]) =>
    setAlbums((all) => all.map((a) => (a.id === albumId ? { ...a, songs: fn(a.songs) } : a)))

  const cycle = (songId: string, inst: Instrument) =>
    updateSongs((songs) => songs.map((s) => (s.id === songId ? { ...s, stems: { ...s.stems, [inst]: nextStemState(s.stems[inst]) } } : s)))

  const [adding, setAdding] = useState(false)
  const addSong = (title: string) => {
    setAdding(false)
    if (!title.trim()) return
    updateSongs((songs) => [...songs, {
      id: crypto.randomUUID(), title: title.trim(), bpm: 120, key: '—',
      stems: Object.fromEntries(instruments.map((i) => [i, 'pendiente'])) as Song['stems'],
    }])
  }

  const removeSong = (id: string) => updateSongs((songs) => songs.filter((s) => s.id !== id))

  const attach = (song: Song, file: File) => {
    const t: Track = { songId: song.id, title: song.title, url: URL.createObjectURL(file), fileName: file.name }
    setTracks((m) => ({ ...m, [song.id]: t }))
    setPlaying(t)
  }

  return (
    <>
      <PageHeader
        eyebrow="Mi banda"
        title="Discografía"
        description="Seguí el avance de cada tema pista por pista y escuchá las maquetas. Tocá una celda para cambiar su estado."
        actions={<Button variant="primary" onClick={() => setAdding(true)}><Plus className="size-4" />Agregar tema</Button>}
      />

      {/* Discos */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {albums.map((a) => {
          const active = a.id === albumId
          return (
            <button
              key={a.id}
              onClick={() => setAlbumId(a.id)}
              className={cn('glass group relative flex items-center gap-4 rounded-2xl p-3 text-left transition', active ? 'ring-2 ring-brand-500/60' : 'hover:bg-white/[0.06]')}
            >
              <div className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl shadow-lg" style={{ background: a.cover }}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.35),transparent_55%)]" />
                <span className="relative size-6 rounded-full bg-black/40 ring-4 ring-white/20" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[16px] font-semibold text-white">{a.title}</p>
                <p className="text-[13px] text-zinc-500">{a.type} · {a.year} · {a.songs.length} temas</p>
                <div className="mt-2">
                  <Badge tone={a.status === 'publicado' ? 'good' : 'brand'}>{a.status === 'publicado' ? 'Publicado' : 'En producción'}</Badge>
                </div>
              </div>
              <ProgressRing value={albumProgress(a)} size={52} stroke={4} label={`Avance de ${a.title}`} />
            </button>
          )
        })}
      </div>

      {/* Leyenda */}
      <div className="mb-3 flex flex-wrap items-center gap-2 text-[12px] text-zinc-500">
        <span>Estados:</span>
        {stemStates.map((s) => {
          const M = stemMeta[s]
          return <span key={s} className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 ring-1 ring-inset', M.className)}><M.icon className="size-3" />{M.label}</span>
        })}
      </div>

      <AnimatePresence>
        {adding && (
          <motion.form
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            onSubmit={(e) => { e.preventDefault(); addSong(String(new FormData(e.currentTarget).get('title') ?? '')) }}
            className="overflow-hidden"
          >
            <div className="mb-4 flex items-center gap-2 rounded-2xl bg-brand-500/10 p-2 ring-1 ring-brand-500/30">
              <input name="title" autoFocus placeholder={`Nombre del tema nuevo en "${album.title}"`} onKeyDown={(e) => e.key === 'Escape' && setAdding(false)}
                className="h-10 flex-1 bg-transparent px-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none" />
              <Button type="button" variant="ghost" size="sm" onClick={() => setAdding(false)}>Cancelar</Button>
              <Button type="submit" variant="primary" size="sm">Agregar</Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Matriz temas × pistas */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-separate border-spacing-0 text-sm">
            <thead>
              <tr className="text-left text-[11.5px] font-medium uppercase tracking-wider text-zinc-500">
                <th className="sticky left-0 z-10 bg-ink-900/90 px-5 py-3.5 backdrop-blur">Tema</th>
                {instruments.map((i) => <th key={i} className="px-2 py-3.5 font-medium">{i}</th>)}
                <th className="px-3 py-3.5 font-medium">Avance</th>
                <th className="px-3 py-3.5 font-medium">Audio</th>
                <th />
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {album.songs.map((s, idx) => {
                  const track = tracks[s.id]
                  const isPlaying = playing?.songId === s.id
                  const p = songProgress(s)
                  return (
                    <motion.tr key={s.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group">
                      <td className="sticky left-0 z-10 border-t border-white/[0.05] bg-ink-900/90 px-5 py-3 backdrop-blur">
                        <div className="flex items-center gap-3">
                          <span className="w-5 text-right text-[12px] tabular-nums text-zinc-600">{idx + 1}</span>
                          <div>
                            <p className={cn('font-medium', isPlaying ? 'text-brand-400' : 'text-zinc-100')}>{s.title}</p>
                            <p className="text-[12px] text-zinc-500">{s.bpm} BPM · {s.key}</p>
                          </div>
                        </div>
                      </td>
                      {instruments.map((inst) => {
                        const st = s.stems[inst]
                        const M = stemMeta[st]
                        return (
                          <td key={inst} className="border-t border-white/[0.05] px-1.5 py-2">
                            <button
                              onClick={() => cycle(s.id, inst)}
                              title={`${inst}: ${M.label} (tocá para cambiar)`}
                              className={cn('flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-[12px] font-medium ring-1 ring-inset transition hover:brightness-125 active:scale-95', M.className)}
                            >
                              <M.icon className="size-3.5 shrink-0" />{M.label}
                            </button>
                          </td>
                        )
                      })}
                      <td className="border-t border-white/[0.05] px-3 py-2">
                        <div className="flex w-24 items-center gap-2">
                          <div className="h-1.5 flex-1 rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-brand-gradient transition-[width] duration-500" style={{ width: `${p * 100}%` }} /></div>
                          <span className="w-8 text-right text-[12px] tabular-nums text-zinc-400">{Math.round(p * 100)}%</span>
                        </div>
                      </td>
                      <td className="border-t border-white/[0.05] px-3 py-2">
                        {track ? (
                          <button onClick={() => setPlaying(isPlaying ? null : track)} className="inline-flex items-center gap-2 rounded-lg bg-white/[0.06] px-2.5 py-1.5 text-[12px] text-zinc-200 ring-1 ring-white/10 hover:bg-white/10">
                            {isPlaying ? <Equalizer className="text-brand-400" /> : <Play className="size-3.5" />}
                            {isPlaying ? 'Sonando' : 'Escuchar'}
                          </button>
                        ) : (
                          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] text-zinc-400 ring-1 ring-dashed ring-white/15 hover:bg-white/5 hover:text-zinc-200">
                            <Upload className="size-3.5" />Subir MP3
                            <input type="file" accept="audio/*" className="sr-only" onChange={(e) => e.target.files?.[0] && attach(s, e.target.files[0])} />
                          </label>
                        )}
                      </td>
                      <td className="border-t border-white/[0.05] pr-4 text-right">
                        <button onClick={() => removeSong(s.id)} aria-label={`Borrar ${s.title}`} className="rounded-lg p-1.5 text-zinc-600 opacity-0 transition hover:bg-white/5 hover:text-red-300 group-hover:opacity-100 focus:opacity-100"><Trash2 className="size-4" /></button>
                      </td>
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {album.songs.length === 0 && <p className="px-6 py-12 text-center text-sm text-zinc-500">Este disco todavía no tiene temas.</p>}
      </Card>

      <div className="h-24" />
      <AnimatePresence>{playing && <Player key={playing.url} track={playing} onClose={() => setPlaying(null)} />}</AnimatePresence>
    </>
  )
}

function Player({ track, onClose }: { track: Track; onClose: () => void }) {
  const ref = useRef<HTMLAudioElement>(null)
  const [paused, setPaused] = useState(false)
  const [time, setTime] = useState(0)
  const [dur, setDur] = useState(0)

  useEffect(() => { ref.current?.play().catch(() => setPaused(true)) }, [])

  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

  return (
    <motion.div
      initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }}
      transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-3xl lg:left-[284px]"
    >
      <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-900/90 p-3 pr-4 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <audio
          ref={ref} src={track.url}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
          onPlay={() => setPaused(false)} onPause={() => setPaused(true)}
        />
        <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white">
          {paused ? <Music2 className="size-5" /> : <Equalizer />}
        </div>
        <button
          onClick={() => (paused ? ref.current?.play() : ref.current?.pause())}
          aria-label={paused ? 'Reproducir' : 'Pausar'}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink-950 transition hover:scale-105"
        >
          {paused ? <Play className="size-4 translate-x-px" fill="currentColor" /> : <Pause className="size-4" fill="currentColor" />}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="truncate text-sm font-medium text-white">{track.title}</p>
            <p className="shrink-0 text-[11.5px] tabular-nums text-zinc-500">{mmss(time)} / {dur ? mmss(dur) : '–:––'}</p>
          </div>
          <input
            type="range" min={0} max={dur || 0} step={0.1} value={time}
            onChange={(e) => { if (ref.current) ref.current.currentTime = Number(e.target.value) }}
            aria-label="Posición"
            className="mt-1.5 h-1 w-full cursor-pointer accent-fuchsia-500"
          />
          <p className="mt-0.5 truncate text-[11.5px] text-zinc-600">{track.fileName}</p>
        </div>
        <button onClick={onClose} aria-label="Cerrar reproductor" className="rounded-lg p-1.5 text-zinc-500 hover:bg-white/5 hover:text-white"><X className="size-4" /></button>
      </div>
    </motion.div>
  )
}
