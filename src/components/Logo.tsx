import { cn } from '../lib/format'

export function Logo({ className, withText = true }: { className?: string; withText?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="relative grid size-8 place-items-center rounded-[10px] bg-brand-gradient shadow-lg shadow-flare-500/30">
        <span className="flex h-4 items-end gap-[2.5px]">
          {[9, 16, 12, 6].map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-white" style={{ height: h }} />
          ))}
        </span>
      </span>
      {withText && <span className="font-display text-[17px] font-semibold tracking-tight text-white">musicboard</span>}
    </span>
  )
}
