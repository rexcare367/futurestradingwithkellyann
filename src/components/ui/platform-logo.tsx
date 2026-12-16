import Image from "next/image"
import { Tip } from "@/components/ui/tooltip"
import { initials } from "@/lib/initials"
import { PLATFORM_LETTERS, PLATFORM_LOGOS } from "@/lib/platforms"

/** A platform's logo with its name as a tooltip, or its letters until there is a logo file. */
export function PlatformLogo({ name }: { name: string }) {
  const logo = PLATFORM_LOGOS[name]
  if (!logo) {
    return (
      <Tip text={name} className="size-6 rounded-md border border-frost/50 bg-[#16386f] text-[9px] xl:max-[1439px]:size-5 xl:max-[1439px]:text-[8px] leading-none font-extrabold text-ice">
        {PLATFORM_LETTERS[name] ?? initials(name)}
      </Tip>
    )
  }
  return (
    <Tip text={name} className={`size-6 xl:max-[1439px]:size-5 overflow-hidden rounded-md bg-white ${logo.full ? "" : "p-[3px]"}`}>
      <Image src={`/images/platforms/${logo.file}`} alt="" width={24} height={24} unoptimized className="size-full object-contain" />
    </Tip>
  )
}
