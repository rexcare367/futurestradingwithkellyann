export type Testimonial = {
  name?: string
  handle: string
  /** Shown on the card. */
  quote: string[]
  /** The whole quote, opened with "More…" when the card shortens it. */
  full?: string[]
}

/** Real community quotes, posted exactly as written. Do not edit the wording. */
export const TESTIMONIALS: Testimonial[] = [
  {
    handle: "@BullPenguin8",
    quote: [
      "Shoutout to Kellyanne for always keeping it real. Someone tried to impersonate me (Bull Penguin) to steal my prize last time, but she sorted it...",
    ],
    full: [
      "Shoutout to Kellyanne for always keeping it real. Someone tried to impersonate me (Bull Penguin) to steal my prize last time, but she sorted it out and made sure the real winner got it. Love how she protects the community from scammers.",
    ],
  },
  {
    handle: "@DENISESCHNEIDER",
    quote: ["You don’t hype, you just help- and that’s why we love you, Kelly!"],
  },
  {
    handle: "@KartikSharma-ot4jh",
    quote: [
      "Living together, trading together, hedging together, scamming together",
      "Oh my god. You are so funny",
      "I never 2 comment in any video",
      "But tbh you...",
    ],
    full: [
      "Living together, trading together, hedging together, scamming together",
      "Oh my god. You are so funny",
      "I never 2 comment in any video.",
      "But tbh you make my day. Kelly",
    ],
  },
  {
    handle: "@BlakeXXXII",
    quote: ["you were the first to help, thank you so much"],
  },
  {
    name: "TraderGary",
    handle: "@TraderGary4",
    quote: [
      "Replying to @Kellyanntrades and @PhidiasPropfirm",
      "KA, thank you for standing up for what’s right ! BTW, because of stuff like this, ARMYNAVY is the first code...",
    ],
    full: [
      "Replying to @Kellyanntrades and @PhidiasPropfirm",
      "KA, thank you for standing up for what’s right ! BTW, because of stuff like this, ARMYNAVY is the first code I try with any firm :). And thank you to your family for your sons’ service.",
    ],
  },
]
