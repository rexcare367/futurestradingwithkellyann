import Image from "next/image"
import { initials } from "@/lib/initials"

/** The firm's logo, or its initials until there is one. */
export function FirmLogo({ name, logo, className = "size-12" }: { name: string; logo?: string; className?: string }) {
  if (logo) {
    return <Image src={logo} alt="" width={96} height={96} className={`shrink-0 rounded-lg object-cover ring-1 ring-white/15 ${className}`} />
  }
  return (
    <span
      aria-hidden
      className={`display grid shrink-0 place-items-center rounded-lg border border-line bg-slate1 text-sm font-extrabold text-sky ${className}`}
    >
      {initials(name)}
    </span>
  )
}
