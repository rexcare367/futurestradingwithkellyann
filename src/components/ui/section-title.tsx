import type { ReactNode } from "react"

export function SectionTitle({ as: Tag = "h2", sub, children }: { as?: "h1" | "h2"; sub?: string; children: ReactNode }) {
  return (
    <div className="reveal mb-8">
      <Tag className="display text-[28px] leading-[1.08] font-extrabold sm:text-[36px]">{children}</Tag>
      {sub && <p className="mt-3 max-w-2xl text-[16px] text-white/95">{sub}</p>}
    </div>
  )
}
