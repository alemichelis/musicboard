import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn, initials } from '../lib/format'

// ─── Card ────────────────────────────────────────────────────────────────

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('glass min-w-0 rounded-2xl', className)} {...props} />
}

export function CardHeader({ title, subtitle, action, icon }: { title: ReactNode; subtitle?: ReactNode; action?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 pt-5">
      <div className="flex items-center gap-3 min-w-0">
        {icon && <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/5 text-zinc-300 ring-1 ring-white/10">{icon}</div>}
        <div className="min-w-0">
          <h3 className="font-display text-[15px] font-semibold tracking-tight text-zinc-100">{title}</h3>
          {subtitle && <p className="mt-0.5 text-[13px] text-zinc-400">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  )
}

// ─── Button ──────────────────────────────────────────────────────────────

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-brand-gradient text-white shadow-[0_8px_30px_-8px] shadow-flare-500/50 hover:brightness-110',
  secondary: 'bg-white/[0.06] text-zinc-100 ring-1 ring-white/10 hover:bg-white/10',
  ghost: 'text-zinc-300 hover:bg-white/5 hover:text-white',
}
const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-[13px] gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-[15px] gap-2 rounded-xl',
}

export function buttonClass(variant: Variant = 'secondary', size: Size = 'md', className?: string) {
  return cn(
    'inline-flex items-center justify-center font-medium whitespace-nowrap transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950',
    'disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]',
    variants[variant], sizes[size], className,
  )
}

export function Button({ variant = 'secondary', size = 'md', className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClass(variant, size, className)} {...props} />
}

// ─── Badge ───────────────────────────────────────────────────────────────

export function Badge({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'neutral' | 'brand' | 'good' | 'warning' | 'critical'; className?: string }) {
  const tones = {
    neutral: 'bg-white/[0.06] text-zinc-300 ring-white/10',
    brand: 'bg-brand-500/15 text-brand-400 ring-brand-500/25',
    good: 'bg-good/15 text-emerald-300 ring-good/25',
    warning: 'bg-warning/15 text-amber-200 ring-warning/25',
    critical: 'bg-critical/15 text-red-300 ring-critical/25',
  }
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] font-medium ring-1 ring-inset', tones[tone], className)}>{children}</span>
}

// ─── Avatar ──────────────────────────────────────────────────────────────

export function Avatar({ name, hue = 265, src, size = 36, className }: { name: string; hue?: number; src?: string; size?: number; className?: string }) {
  const style = { width: size, height: size, fontSize: size * 0.38 }
  if (src) return <img src={src} alt="" style={style} className={cn('rounded-full object-cover ring-1 ring-white/10', className)} />
  return (
    <div
      aria-hidden
      style={{ ...style, background: `linear-gradient(135deg, oklch(0.62 0.17 ${hue}), oklch(0.42 0.14 ${hue + 40}))` }}
      className={cn('grid shrink-0 place-items-center rounded-full font-semibold text-white ring-1 ring-white/15', className)}
    >
      {initials(name)}
    </div>
  )
}

// ─── Page header ─────────────────────────────────────────────────────────

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: ReactNode; description?: ReactNode; actions?: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        {eyebrow && <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.18em] text-brand-400">{eyebrow}</p>}
        <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-[34px]">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-[15px] text-zinc-400">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </motion.div>
  )
}

// ─── Segmented tabs ──────────────────────────────────────────────────────

export function Segmented<T extends string>({ value, onChange, options, layoutId }: { value: T; onChange: (v: T) => void; options: { value: T; label: ReactNode }[]; layoutId: string }) {
  return (
    <div role="tablist" className="inline-flex rounded-xl bg-white/[0.04] p-1 ring-1 ring-white/[0.07]">
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={cn('relative rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors', active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200')}
          >
            {active && <motion.span layoutId={layoutId} className="absolute inset-0 rounded-lg bg-white/10 ring-1 ring-white/10" transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }} />}
            <span className="relative flex items-center gap-1.5">{o.label}</span>
          </button>
        )
      })}
    </div>
  )
}

// ─── Stat tile ───────────────────────────────────────────────────────────

export function Stat({ label, value, hint, icon, delta }: { label: string; value: ReactNode; hint?: ReactNode; icon?: ReactNode; delta?: string }) {
  return (
    <Card className="relative overflow-hidden p-5">
      <div className="flex items-center justify-between text-zinc-400">
        <span className="text-[13px] font-medium">{label}</span>
        {icon}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-[30px] font-semibold leading-none tracking-tight text-white tabular-nums">{value}</span>
        {delta && <span className="text-[12.5px] font-medium text-emerald-300">{delta}</span>}
      </div>
      {hint && <p className="mt-2 text-[13px] text-zinc-500">{hint}</p>}
    </Card>
  )
}

// ─── Animated list helpers ───────────────────────────────────────────────

export const stagger = {
  container: { hidden: {}, show: { transition: { staggerChildren: 0.05 } } },
  item: { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as const } } },
}

export function Equalizer({ className, bars = 4 }: { className?: string; bars?: number }) {
  return (
    <span aria-hidden className={cn('inline-flex h-3.5 items-end gap-[2px]', className)}>
      {Array.from({ length: bars }, (_, i) => (
        <span key={i} className="w-[3px] h-full origin-bottom rounded-full bg-current animate-eq" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </span>
  )
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        'h-10 w-full rounded-xl bg-white/[0.04] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-500 ring-1 ring-white/10 transition',
        'focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-brand-500/60',
        props.className,
      )}
    />
  )
}

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-zinc-300">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[12px] text-zinc-500">{hint}</span>}
    </label>
  )
}
