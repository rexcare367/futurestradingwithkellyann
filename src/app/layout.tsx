import type { Metadata, Viewport } from "next"
import { Kaushan_Script, Playfair_Display, Raleway } from "next/font/google"
import { MotionConfig } from "motion/react"
import { PointerFx } from "@/components/effects/pointer-fx"
import { DealRibbon, type Deal } from "@/components/layout/deal-ribbon"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { CopyToast } from "@/components/ui/copy-code"
import { PARTNERS } from "@/lib/partners"
import { SITE } from "@/lib/site"
import "./globals.css"

const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] })
const raleway = Raleway({ variable: "--font-raleway", subsets: ["latin"] })
/** Only for the "Kelly Ann" lettering. */
const kaushan = Kaushan_Script({ variable: "--font-kaushan", subsets: ["latin"], weight: "400" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Futures Trading with Kelly Ann | Prop Firm Rules, Deals & Live Trading",
    template: "%s | Futures Trading with Kelly Ann",
  },
  description: SITE.description,
  icons: { icon: "/images/brand/icon.png", apple: "/images/brand/icon.png" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    images: [{ url: "/images/brand/banner-2027.jpg", width: 1920, height: 480, alt: SITE.name }],
  },
  twitter: { card: "summary_large_image", site: "@Kellyanntrades" },
}

export const viewport: Viewport = { themeColor: "#020814" }

const vest = PARTNERS.find((partner) => partner.name === "Vest Markets")!
/** The code follows each text in its own box. */
const DEALS: Deal[] = [
  { firm: vest.name, logo: vest.logo, text: "PERPS are here! Click here to check out VEST and use code", code: vest.code, url: vest.url },
  ...PARTNERS.map(({ name, logo, tag, code, url }) => ({ firm: name, logo, text: name, tag, code, url })),
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${raleway.variable} ${kaushan.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <MotionConfig reducedMotion="user">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-aqua focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
          >
            Skip to content
          </a>
          <DealRibbon deals={DEALS} />
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
          <CopyToast />
          <PointerFx />
        </MotionConfig>
      </body>
    </html>
  )
}
