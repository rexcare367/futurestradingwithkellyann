import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Geist, Kaushan_Script } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { PointerGlow } from "@/components/effects/pointer-glow"
import { AccountSheet } from "@/components/props/account-sheet"
import { CompareTray } from "@/components/props/compare-tray"
import { ClosingDeals, DealsAlert } from "@/components/site/deals"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { SITE } from "@/lib/site"
import "./globals.css"

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] })
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] })
/** Only for the "Kelly Ann" lettering in the logo. */
const kaushan = Kaushan_Script({ variable: "--font-kaushan", subsets: ["latin"], weight: "400" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Futures Trading with Kelly Ann | Futures Prop Firm Rankings, Rules, Pricing & Promo Codes",
    template: "%s | Futures Trading with Kelly Ann",
  },
  description: SITE.description,
  keywords: [
    "futures prop firms", "best futures prop firms", "prop firm comparison", "prop firm rankings",
    "prop firm discounts", "funded trading accounts", "perpetual futures", "Kelly Ann", "ARMYNAVY", "FTKA",
  ],
  icons: { icon: "/images/brand/icon.png", apple: "/images/brand/icon.png" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    images: [{ url: "/images/brand/banner-2027.jpg", width: 1920, height: 480, alt: SITE.name }],
  },
  twitter: { card: "summary_large_image", site: "@Kellyanntrades" },
}

export const viewport: Viewport = {
  themeColor: "#020814",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${bricolage.variable} ${kaushan.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <TooltipProvider delayDuration={200}>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
            >
              Skip to content
            </a>
            <DealsAlert />
            <Header />
            <main id="main">{children}</main>
            <ClosingDeals />
            <Footer />
            <PointerGlow />
            <AccountSheet />
            <CompareTray />
            <Toaster position="top-center" offset={{ top: 80 }} mobileOffset={{ top: 80 }} />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
