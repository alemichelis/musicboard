import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ExternalLink, Globe, Lock } from 'lucide-react'
import { band } from '../data/mock'
import { cn } from '../lib/format'
import { PublicProfile, type ProfileData } from '../components/PublicProfile'
import { Button, Card, Field, Input, PageHeader, buttonClass } from '../components/ui'

export default function Perfil() {
  const [data, setData] = useState<ProfileData>({
    name: band.name, city: band.city, bio: band.bio, genres: band.genres,
    cover: band.cover, avatar: band.avatar, views: band.profileViews, members: band.members,
  })
  const [isPublic, setIsPublic] = useState(band.isPublic)
  const [saved, setSaved] = useState(false)
  const set = <K extends keyof ProfileData>(k: K, v: ProfileData[K]) => { setData((d) => ({ ...d, [k]: v })); setSaved(false) }

  return (
    <>
      <PageHeader
        eyebrow="Mi banda"
        title="Perfil público"
        description="Lo que ven fans, salas y productores cuando buscan a la banda. Los cambios se ven al instante a la derecha."
        actions={<Link to={`/b/${band.handle}`} target="_blank" className={buttonClass('secondary')}><ExternalLink className="size-4" />Abrir página pública</Link>}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Card className="h-fit space-y-5 p-6">
          <button
            onClick={() => setIsPublic((p) => !p)}
            role="switch"
            aria-checked={isPublic}
            className="flex w-full items-center gap-4 rounded-xl bg-white/[0.03] p-4 text-left ring-1 ring-white/[0.07]"
          >
            <span className={cn('grid size-10 place-items-center rounded-xl', isPublic ? 'bg-good/15 text-emerald-300' : 'bg-white/5 text-zinc-400')}>
              {isPublic ? <Globe className="size-5" /> : <Lock className="size-5" />}
            </span>
            <span className="flex-1">
              <span className="block text-sm font-medium text-white">{isPublic ? 'Perfil visible' : 'Perfil oculto'}</span>
              <span className="block text-[12.5px] text-zinc-500">{isPublic ? `Cualquiera puede verlo en musicboard.app/b/${band.handle}` : 'Solo lo ven los integrantes de la cuenta'}</span>
            </span>
            <span className={cn('relative h-6 w-11 rounded-full transition', isPublic ? 'bg-good' : 'bg-white/15')}>
              <span className={cn('absolute top-0.5 size-5 rounded-full bg-white shadow transition-all', isPublic ? 'left-[22px]' : 'left-0.5')} />
            </span>
          </button>

          <Field label="Nombre"><Input value={data.name} onChange={(e) => set('name', e.target.value)} /></Field>
          <Field label="Ciudad"><Input value={data.city} onChange={(e) => set('city', e.target.value)} /></Field>
          <Field label="Géneros" hint="Separalos con comas"><Input value={data.genres.join(', ')} onChange={(e) => set('genres', e.target.value.split(',').map((g) => g.trim()))} /></Field>
          <Field label="Biografía" hint={`${data.bio.length}/280`}>
            <textarea
              value={data.bio}
              maxLength={280}
              rows={4}
              onChange={(e) => set('bio', e.target.value)}
              className="w-full resize-none rounded-xl bg-white/[0.04] px-3.5 py-2.5 text-sm leading-relaxed text-zinc-100 ring-1 ring-white/10 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-brand-500/60"
            />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <ImagePick label="Portada" onPick={(u) => set('cover', u)} src={data.cover} />
            <ImagePick label="Logo" onPick={(u) => set('avatar', u)} src={data.avatar} />
          </div>
          <div className="flex justify-end">
            <Button variant="primary" onClick={() => setSaved(true)}>{saved ? <><Check className="size-4" />Guardado</> : 'Guardar cambios'}</Button>
          </div>
        </Card>

        <div className="xl:sticky xl:top-24 xl:h-fit">
          <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.16em] text-zinc-500">Vista previa</p>
          <div className={cn('transition', !isPublic && 'opacity-50 grayscale')}>
            <PublicProfile data={data} compact />
          </div>
        </div>
      </div>
    </>
  )
}

function ImagePick({ label, src, onPick }: { label: string; src: string; onPick: (url: string) => void }) {
  return (
    <label className="group block cursor-pointer">
      <span className="mb-1.5 block text-[13px] font-medium text-zinc-300">{label}</span>
      <span className="relative block h-24 overflow-hidden rounded-xl ring-1 ring-white/10">
        <img src={src} alt="" className="size-full object-cover transition group-hover:scale-105 group-hover:opacity-60" />
        <span className="absolute inset-0 grid place-items-center text-[12px] font-medium text-white opacity-0 transition group-hover:opacity-100">Cambiar</span>
      </span>
      <input type="file" accept="image/*" className="sr-only" onChange={(e) => e.target.files?.[0] && onPick(URL.createObjectURL(e.target.files[0]))} />
    </label>
  )
}
