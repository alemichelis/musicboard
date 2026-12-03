import { useEffect, useId, useRef, useState } from 'react'
import { fmt, fmtCompact } from '../lib/format'

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, w] as const
}

/** Escala "linda" para el eje Y: 4 marcas en números redondos. */
function niceTicks(min: number, max: number, count = 4) {
  const span = max - min || 1
  const raw = span / count
  const pow = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? raw
  const lo = Math.floor(min / step) * step
  const hi = Math.ceil(max / step) * step
  const ticks: number[] = []
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(v)
  return { lo, hi, ticks }
}

// ─── Área (una serie, crosshair + tooltip) ────────────────────────────────

export function AreaChart({ data, color = 'var(--color-series-7)', height = 220, unit = '' }: { data: { label: string; value: number }[]; color?: string; height?: number; unit?: string }) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<number | null>(null)
  const gid = useId()
  const pad = { t: 12, r: 12, b: 26, l: 44 }
  const values = data.map((d) => d.value)
  const { lo, hi, ticks } = niceTicks(Math.min(...values), Math.max(...values))
  const iw = Math.max(0, width - pad.l - pad.r)
  const ih = height - pad.t - pad.b
  const x = (i: number) => pad.l + (data.length < 2 ? iw / 2 : (i / (data.length - 1)) * iw)
  const y = (v: number) => pad.t + ih - ((v - lo) / (hi - lo || 1)) * ih

  const line = data.map((d, i) => `${i ? 'L' : 'M'}${x(i)},${y(d.value)}`).join(' ')
  const area = `${line} L${x(data.length - 1)},${pad.t + ih} L${x(0)},${pad.t + ih} Z`

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const rel = (e.clientX - r.left) / r.width
    setHover(Math.round(rel * (data.length - 1)))
  }

  const h = hover != null ? data[hover] : null
  const labelEvery = Math.ceil(data.length / Math.max(1, Math.floor(iw / 70)))

  return (
    <div ref={ref} className="relative w-full select-none" style={{ height }}>
      {width > 0 && (
        <svg width={width} height={height} role="img" aria-label="Evolución de la audiencia">
          <defs>
            <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0.32" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={pad.l} x2={width - pad.r} y1={y(t)} y2={y(t)} stroke="rgb(255 255 255 / 0.06)" />
              <text x={pad.l - 10} y={y(t)} dy="0.32em" textAnchor="end" className="fill-zinc-500 text-[11px] tabular-nums">{fmtCompact(t)}</text>
            </g>
          ))}
          {data.map((d, i) => i % labelEvery === 0 && (
            <text key={d.label} x={x(i)} y={height - 6} textAnchor="middle" className="fill-zinc-500 text-[11px]">{d.label}</text>
          ))}
          <path d={area} fill={`url(#${gid})`} />
          <path d={line} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          {hover != null && (
            <>
              <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} stroke="rgb(255 255 255 / 0.25)" strokeDasharray="3 3" />
              <circle cx={x(hover)} cy={y(data[hover].value)} r={5} fill={color} stroke="var(--color-ink-850)" strokeWidth={2} />
            </>
          )}
          <rect x={pad.l} y={pad.t} width={iw} height={ih} fill="transparent" onPointerMove={onMove} onPointerLeave={() => setHover(null)} />
        </svg>
      )}
      {h && hover != null && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-xl border border-white/10 bg-ink-900/95 px-3 py-2 shadow-xl backdrop-blur"
          style={{ left: Math.min(Math.max(x(hover), 70), width - 70), top: y(h.value) - 12 }}
        >
          <p className="text-[11px] text-zinc-400">Semana del {h.label}</p>
          <p className="text-sm font-semibold text-white tabular-nums">{fmt(h.value)}{unit}</p>
        </div>
      )}
    </div>
  )
}

// ─── Barras horizontales (una barra por entidad, tooltip por barra) ────────

export function BarList({ data, format = fmt }: { data: { label: string; value: number; color: string; hint?: string }[]; format?: (n: number) => string }) {
  const [hover, setHover] = useState<number | null>(null)
  const max = Math.max(...data.map((d) => d.value)) || 1
  return (
    <ul className="space-y-3.5" role="list">
      {data.map((d, i) => (
        <li
          key={d.label}
          className="group relative"
          onPointerEnter={() => setHover(i)}
          onPointerLeave={() => setHover(null)}
        >
          <div className="mb-1.5 flex items-center justify-between text-[13px]">
            <span className="flex items-center gap-2 text-zinc-300">
              <span className="size-2.5 rounded-[3px]" style={{ background: d.color }} />
              {d.label}
            </span>
            <span className="font-medium text-zinc-100 tabular-nums">{format(d.value)}</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/[0.05]">
            <div
              className="h-full rounded-full transition-[width,opacity] duration-700 ease-out"
              style={{ width: `${(d.value / max) * 100}%`, background: d.color, opacity: hover == null || hover === i ? 1 : 0.45 }}
            />
          </div>
          {hover === i && d.hint && (
            <div className="pointer-events-none absolute right-0 top-full z-10 mt-2 rounded-lg border border-white/10 bg-ink-900/95 px-2.5 py-1.5 text-[12px] text-zinc-300 shadow-xl">
              {d.hint}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

// ─── Anillo de progreso ──────────────────────────────────────────────────

export function ProgressRing({ value, size = 56, stroke = 5, label }: { value: number; size?: number; stroke?: number; label?: string }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const gid = useId()
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }} role="img" aria-label={label ?? `${Math.round(value * 100)}%`}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--color-brand-500)" />
            <stop offset="1" stopColor="var(--color-flare-500)" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(255 255 255 / 0.07)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`url(#${gid})`} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - value)} style={{ transition: 'stroke-dashoffset 900ms ease-out' }}
        />
      </svg>
      <span className="absolute text-[12px] font-semibold text-white tabular-nums">{Math.round(value * 100)}%</span>
    </div>
  )
}
