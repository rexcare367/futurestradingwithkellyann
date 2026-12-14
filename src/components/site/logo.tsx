import Image from "next/image"
import { SITE } from "@/lib/site"
import { cn } from "@/lib/utils"

/** The FTWKA 2027 round logo with its wordmark. Made for the navy header and footer. */
export function Logo({ size = "md", priority = false }: { size?: "md" | "lg"; priority?: boolean }) {
  const large = size === "lg"
  return (
    <span className={cn("flex items-center text-white", large ? "gap-4" : "gap-2.5 sm:gap-3")}>
      <Image
        src="/images/brand/logo.webp"
        alt={SITE.name}
        width={400}
        height={400}
        sizes={large ? "80px" : "60px"}
        priority={priority}
        className={cn("shrink-0 rounded-full", large ? "size-20" : "size-11 sm:size-14")}
      />
      <span aria-hidden className={cn("leading-none whitespace-nowrap")}>
        <span className={cn("block font-display font-extrabold tracking-tight", large ? "text-2xl" : "text-lg sm:text-xl")}>FTWKA</span>
        <span className={cn("mt-1 block font-medium", large ? "text-sm" : "text-xs max-[479px]:hidden")}>
          Futures Trading with{" "}
          <span className={cn("font-script font-normal", large ? "text-xl" : "text-sm sm:text-base")}>Kelly Ann</span>
        </span>
      </span>
    </span>
  )
}
