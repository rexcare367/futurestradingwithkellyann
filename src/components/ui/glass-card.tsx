import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

/** Blue-to-purple glass card with a colored edge, icon tile and glow. */
export function GlassCard({ title, color, Icon, index, compact, children }: {
  title: string
  color: string
  Icon: LucideIcon
  index: number
  compact?: boolean
  children: ReactNode
}) {
  return (
    <li className="reveal" style={{ "--i": index } as React.CSSProperties}>
      <div
        data-fx="tilt"
        className={`glass h-full overflow-hidden rounded-2xl border border-white/20 ${compact ? "p-5" : "p-6"}`}
        style={{ borderTop: `3px solid ${color}`, boxShadow: `0 14px 36px -14px ${color}99` }}
      >
        {!compact && (
          <span aria-hidden className="display absolute top-3 right-4 text-[56px] leading-none font-black text-white/10 select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <span className={`grid place-items-center rounded-xl text-[#05132e] ${compact ? "size-10" : "size-12"}`} style={{ background: color }}>
          <Icon className={compact ? "size-5" : "size-6"} />
        </span>
        <h3 className={`mt-4 font-extrabold ${compact ? "text-[17px]" : "text-[19px]"}`}>{title}</h3>
        <p className={`mt-2 leading-[1.55] font-medium ${compact ? "text-[15px]" : "text-[16px]"}`}>{children}</p>
      </div>
    </li>
  )
}
