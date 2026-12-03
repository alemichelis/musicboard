import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Table2, TrendingUp, Users } from 'lucide-react'
import { audienceWeekly, band, platforms } from '../data/mock'
import { fmt } from '../lib/format'
import { AreaChart, BarList } from '../components/charts'
import { Badge, Button, Card, CardHeader, PageHeader, stagger } from '../components/ui'

export default function Redes() {
  const [table, setTable] = useState(false)
  const total = platforms.reduce((a, p) => a + p.total, 0)
  const newTotal = platforms.reduce((a, p) => a + p.newThisMonth, 0)

  return (
    <>
      <PageHeader
        eyebrow="Mi banda"
        title="Redes"
        description="Cómo crece la audiencia en cada plataforma. Los números se van a sincronizar solos cuando conectemos las APIs."
        actions={<Badge tone="warning">Datos de ejemplo</Badge>}
      />

      <motion.div variants={stagger.container} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {platforms.map((p) => (
          <motion.a
            variants={stagger.item}
            key={p.id}
            href={band.links[p.id]}
            target="_blank"
            rel="noreferrer"
            className="glass group relative overflow-hidden rounded-2xl p-5 transition hover:bg-white/[0.06]"
          >
            <div aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full opacity-25 blur-2xl transition group-hover:opacity-40" style={{ background: p.color }} />
            <div className="relative flex items-center justify-between">
              <span className="flex items-center gap-2 text-[14px] font-medium text-zinc-200">
                <span className="size-2.5 rounded-[3px]" style={{ background: p.color }} />{p.name}
              </span>
              <ArrowUpRight className="size-4 text-zinc-600 transition group-hover:text-zinc-300" />
            </div>
            <p className="relative mt-4 font-display text-[30px] font-semibold leading-none tracking-tight text-white tabular-nums">{fmt(p.total)}</p>
            <p className="relative mt-1 text-[13px] text-zinc-500">{p.metric}</p>
            <div className="relative mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[12.5px]">
              <span className="font-medium text-emerald-300">+{fmt(p.newThisMonth)} este mes</span>
              <span className="text-zinc-500">{p.secondary}</span>
            </div>
          </motion.a>
        ))}
      </motion.div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            icon={<TrendingUp className="size-4" />}
            title="Audiencia total"
            subtitle={`${fmt(total)} seguidores entre todas las plataformas`}
            action={<Button size="sm" variant="ghost" onClick={() => setTable((t) => !t)} aria-pressed={table}><Table2 className="size-3.5" />{table ? 'Ver gráfico' : 'Ver tabla'}</Button>}
          />
          <div className="px-3 pb-4 pt-4">
            {table ? (
              <div className="max-h-[220px] overflow-y-auto px-2">
                <table className="w-full text-sm">
                  <thead><tr className="text-left text-[12px] text-zinc-500"><th className="py-2 font-medium">Semana</th><th className="py-2 text-right font-medium">Seguidores</th><th className="py-2 text-right font-medium">Cambio</th></tr></thead>
                  <tbody>
                    {audienceWeekly.map((w, i) => (
                      <tr key={w.label} className="border-t border-white/[0.05]">
                        <td className="py-2 text-zinc-300">{w.label}</td>
                        <td className="py-2 text-right tabular-nums text-zinc-100">{fmt(w.value)}</td>
                        <td className="py-2 text-right tabular-nums text-zinc-400">{i ? `+${fmt(w.value - audienceWeekly[i - 1].value)}` : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <AreaChart data={audienceWeekly} height={220} />}
          </div>
        </Card>

        <Card>
          <CardHeader icon={<Users className="size-4" />} title="Seguidores nuevos" subtitle={`+${fmt(newTotal)} en los últimos 30 días`} />
          <div className="px-5 pb-6 pt-5">
            <BarList data={[...platforms].sort((a, b) => b.newThisMonth - a.newThisMonth).map((p) => ({
              label: p.name, value: p.newThisMonth, color: p.color, hint: `${Math.round((p.newThisMonth / newTotal) * 100)}% del crecimiento del mes`,
            }))} format={(n) => `+${fmt(n)}`} />
          </div>
        </Card>
      </div>
    </>
  )
}
