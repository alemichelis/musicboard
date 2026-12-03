import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Camera, Film, ImagePlus, Play, X } from 'lucide-react'
import { band } from '../data/mock'
import { cn } from '../lib/format'
import { Badge, PageHeader, Segmented } from '../components/ui'

type Kind = 'foto' | 'video'
interface Item { id: string; kind: Kind; title: string; src?: string; gradient?: string; meta: string }

const seed: Item[] = [
  { id: 'f1', kind: 'foto', title: 'Prensa 2026', src: band.cover, meta: 'Foto de prensa oficial' },
  { id: 'f2', kind: 'foto', title: 'Logo de la banda', src: band.avatar, meta: 'PNG transparente' },
  { id: 'f3', kind: 'foto', title: 'Uniclub, en vivo', gradient: 'linear-gradient(160deg,#1e1b4b,#7c3aed 60%,#f0abfc)', meta: 'por @fotosdelvivo' },
  { id: 'f4', kind: 'foto', title: 'Backstage Niceto', gradient: 'linear-gradient(200deg,#431407,#ea580c 55%,#fde68a)', meta: 'por @fotosdelvivo' },
  { id: 'f5', kind: 'foto', title: 'Sesión en La Nave', gradient: 'linear-gradient(140deg,#052e16,#059669 60%,#a7f3d0)', meta: 'Estudio La Nave' },
  { id: 'v1', kind: 'video', title: '“Ruido Blanco” · videoclip', gradient: 'linear-gradient(135deg,#7c3aed,#d946ef 55%,#fb923c)', meta: '3:42 · YouTube' },
  { id: 'v2', kind: 'video', title: 'En vivo en Uniclub', gradient: 'linear-gradient(135deg,#0c4a6e,#0ea5e9 60%,#e0f2fe)', meta: '48:10 · Show completo' },
  { id: 'v3', kind: 'video', title: 'Sesión acústica', gradient: 'linear-gradient(135deg,#18181b,#52525b 60%,#e4e4e7)', meta: '12:05 · 3 temas' },
]

export default function Media() {
  const [items, setItems] = useState<Item[]>(seed)
  const [tab, setTab] = useState<'todo' | Kind>('todo')
  const [open, setOpen] = useState<Item | null>(null)
  const [drag, setDrag] = useState(false)

  const add = (files: FileList | null) => {
    if (!files) return
    const next = Array.from(files)
      .filter((f) => f.type.startsWith('image/') || f.type.startsWith('video/'))
      .map<Item>((f) => ({
        id: crypto.randomUUID(),
        kind: f.type.startsWith('video/') ? 'video' : 'foto',
        title: f.name.replace(/\.[^.]+$/, ''),
        src: URL.createObjectURL(f),
        meta: 'Subido recién · solo en este navegador',
      }))
    setItems((l) => [...next, ...l])
  }

  const shown = items.filter((i) => tab === 'todo' || i.kind === tab)
  const count = (k: Kind) => items.filter((i) => i.kind === k).length

  return (
    <>
      <PageHeader
        eyebrow="Mi banda"
        title="Fotos y videos"
        description="El material de prensa, los clips y los registros en vivo, listos para compartir."
        actions={<Segmented layoutId="media-tab" value={tab} onChange={setTab} options={[
          { value: 'todo', label: `Todo · ${items.length}` },
          { value: 'foto', label: <><Camera className="size-3.5" />{count('foto')}</> },
          { value: 'video', label: <><Film className="size-3.5" />{count('video')}</> },
        ]} />}
      />

      <label
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files) }}
        className={cn(
          'mb-6 flex cursor-pointer items-center justify-center gap-3 rounded-2xl border border-dashed px-6 py-7 text-sm transition',
          drag ? 'border-brand-400 bg-brand-500/10 text-white' : 'border-white/15 text-zinc-400 hover:border-white/30 hover:bg-white/[0.03] hover:text-zinc-200',
        )}
      >
        <ImagePlus className="size-5" />
        <span><span className="font-medium text-zinc-100">Arrastrá fotos o videos</span> o hacé clic para elegirlos</span>
        <input type="file" multiple accept="image/*,video/*" className="sr-only" onChange={(e) => add(e.target.files)} />
      </label>

      <motion.div layout className="columns-1 gap-4 sm:columns-2 xl:columns-3 [&>*]:mb-4">
        <AnimatePresence>
          {shown.map((it, i) => (
            <motion.button
              layout
              key={it.id}
              initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
              onClick={() => setOpen(it)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl text-left ring-1 ring-white/[0.08]"
            >
              <Thumb item={it} tall={i % 3 === 0} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4 pt-12">
                <div className="flex items-center gap-2">
                  <Badge className="bg-black/40 backdrop-blur">{it.kind === 'video' ? <Film className="size-3" /> : <Camera className="size-3" />}{it.kind === 'video' ? 'Video' : 'Foto'}</Badge>
                </div>
                <p className="mt-2 font-medium text-white">{it.title}</p>
                <p className="text-[12px] text-zinc-400">{it.meta}</p>
              </div>
              {it.kind === 'video' && (
                <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-md transition group-hover:scale-110 group-hover:bg-white/25">
                  <Play className="size-5 translate-x-0.5" fill="currentColor" />
                </span>
              )}
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div initial={{ scale: 0.96 }} animate={{ scale: 1 }} exit={{ scale: 0.96 }} className="relative w-full max-w-4xl overflow-hidden rounded-2xl ring-1 ring-white/10" onClick={(e) => e.stopPropagation()}>
              {open.kind === 'video' && open.src
                ? <video src={open.src} controls autoPlay className="max-h-[80vh] w-full bg-black" />
                : open.src
                  ? <img src={open.src} alt={open.title} className="max-h-[80vh] w-full bg-black object-contain" />
                  : <div className="grid aspect-video place-items-center text-sm text-white/80" style={{ background: open.gradient }}>Vista previa de ejemplo · subí el archivo real para verlo acá</div>}
              <div className="flex items-center justify-between bg-ink-900 px-5 py-3">
                <div><p className="font-medium text-white">{open.title}</p><p className="text-[12px] text-zinc-500">{open.meta}</p></div>
                <button onClick={() => setOpen(null)} aria-label="Cerrar" className="rounded-lg p-2 text-zinc-400 hover:bg-white/5"><X className="size-4" /></button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Thumb({ item, tall }: { item: Item; tall: boolean }) {
  const h = tall ? 'aspect-[4/5]' : 'aspect-[4/3]'
  if (item.src && item.kind === 'video') return <video src={item.src} muted className={cn('w-full object-cover', h)} />
  if (item.src) return <img src={item.src} alt="" className={cn('w-full bg-ink-800 object-cover transition duration-500 group-hover:scale-[1.03]', h)} />
  return (
    <div className={cn('relative w-full transition duration-500 group-hover:scale-[1.03]', h)} style={{ background: item.gradient }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgb(255_255_255/0.25),transparent_50%)]" />
    </div>
  )
}
