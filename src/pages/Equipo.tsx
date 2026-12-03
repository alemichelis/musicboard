import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Mail, Trash2, UserPlus } from 'lucide-react'
import { permissionAreas, team as seed, type PermissionArea, type Role, type TeamMember } from '../data/mock'
import { cn } from '../lib/format'
import { Avatar, Badge, Button, Card, Input, PageHeader } from '../components/ui'

const roleHelp: Record<Role, string> = {
  Admin: 'Todo, incluido sumar y sacar gente',
  Editor: 'Edita solo las áreas marcadas',
  Lectura: 'Ve las áreas marcadas, no edita',
}

export default function Equipo() {
  const [members, setMembers] = useState<TeamMember[]>(seed)
  const [inviting, setInviting] = useState(false)

  const update = (id: string, fn: (m: TeamMember) => TeamMember) => setMembers((ms) => ms.map((m) => (m.id === id ? fn(m) : m)))

  const togglePerm = (id: string, p: PermissionArea) =>
    update(id, (m) => ({ ...m, permissions: m.permissions.includes(p) ? m.permissions.filter((x) => x !== p) : [...m.permissions, p] }))

  const setRole = (id: string, role: Role) =>
    update(id, (m) => ({ ...m, role, permissions: role === 'Admin' ? [...permissionAreas] : m.permissions }))

  const invite = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const email = String(f.get('email'))
    setMembers((ms) => [...ms, {
      id: crypto.randomUUID(), name: email.split('@')[0], email, role: 'Lectura', title: 'Invitación pendiente',
      permissions: ['Agenda'], hue: Math.floor(Math.random() * 360),
    }])
    setInviting(false)
  }

  const delegated = members.filter((m) => m.role !== 'Admin').reduce((a, m) => a + m.permissions.length, 0)

  return (
    <>
      <PageHeader
        eyebrow="Cuenta"
        title="Equipo y permisos"
        description="Sumá a tu manager, prensa o productor y elegí qué puede ver y tocar cada uno."
        actions={<Button variant="primary" onClick={() => setInviting(true)}><UserPlus className="size-4" />Invitar</Button>}
      />

      <AnimatePresence>
        {inviting && (
          <motion.form
            onSubmit={invite}
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mb-6 flex flex-col gap-3 rounded-2xl bg-brand-500/10 p-4 ring-1 ring-brand-500/30 sm:flex-row sm:items-center">
              <Mail className="hidden size-5 text-brand-400 sm:block" />
              <Input name="email" type="email" required autoFocus placeholder="mail@ejemplo.com" className="sm:max-w-sm" />
              <p className="flex-1 text-[13px] text-zinc-400">Entra con permiso de lectura sobre la Agenda. Después lo ajustás.</p>
              <div className="flex gap-2">
                <Button type="button" variant="ghost" onClick={() => setInviting(false)}>Cancelar</Button>
                <Button type="submit" variant="primary">Enviar invitación</Button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="mb-4 flex flex-wrap gap-2 text-[13px] text-zinc-400">
        <Badge tone="brand">{members.length} personas</Badge>
        <Badge>{delegated} permisos delegados</Badge>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-sm">
            <thead>
              <tr className="text-left text-[11.5px] uppercase tracking-wider text-zinc-500">
                <th className="px-5 py-3.5 font-medium">Persona</th>
                <th className="px-3 py-3.5 font-medium">Rol</th>
                {permissionAreas.map((p) => <th key={p} className="px-2 py-3.5 text-center font-medium">{p}</th>)}
                <th />
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {members.map((m) => {
                  const admin = m.role === 'Admin'
                  return (
                    <motion.tr layout key={m.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group border-t border-white/[0.05]">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar name={m.name} hue={m.hue} size={36} />
                          <div className="min-w-0">
                            <p className="font-medium text-zinc-100">{m.name}</p>
                            <p className="truncate text-[12px] text-zinc-500">{m.title} · {m.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3.5">
                        <select
                          value={m.role}
                          onChange={(e) => setRole(m.id, e.target.value as Role)}
                          title={roleHelp[m.role]}
                          aria-label={`Rol de ${m.name}`}
                          className="h-8 rounded-lg bg-white/[0.05] px-2 text-[13px] text-zinc-200 ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-brand-500/60"
                        >
                          {(Object.keys(roleHelp) as Role[]).map((r) => <option key={r} value={r} className="bg-ink-900">{r}</option>)}
                        </select>
                      </td>
                      {permissionAreas.map((p) => {
                        const on = admin || m.permissions.includes(p)
                        return (
                          <td key={p} className="px-2 py-3.5 text-center">
                            <button
                              disabled={admin}
                              onClick={() => togglePerm(m.id, p)}
                              aria-pressed={on}
                              aria-label={`${p} para ${m.name}`}
                              className={cn(
                                'mx-auto grid size-7 place-items-center rounded-lg ring-1 ring-inset transition',
                                on ? 'bg-brand-500/20 text-brand-400 ring-brand-500/40' : 'text-transparent ring-white/10 hover:ring-white/25',
                                admin && 'cursor-not-allowed opacity-60',
                              )}
                            >
                              <Check className="size-4" />
                            </button>
                          </td>
                        )
                      })}
                      <td className="pr-4 text-right">
                        {!admin && (
                          <button onClick={() => setMembers((ms) => ms.filter((x) => x.id !== m.id))} aria-label={`Quitar a ${m.name}`} className="rounded-lg p-1.5 text-zinc-600 opacity-0 transition hover:bg-white/5 hover:text-red-300 group-hover:opacity-100 focus:opacity-100">
                            <Trash2 className="size-4" />
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {(Object.entries(roleHelp) as [Role, string][]).map(([r, h]) => (
          <div key={r} className="rounded-2xl bg-white/[0.02] p-4 ring-1 ring-white/[0.06]">
            <p className="text-sm font-medium text-white">{r}</p>
            <p className="mt-1 text-[13px] text-zinc-500">{h}</p>
          </div>
        ))}
      </div>
    </>
  )
}
