export type Session = "NY Open" | "Power Hour" | "Asia"

export type Host = {
  name: string
  short: string
  role: string
  session: Session
  time: string
  bio: string
  /** Cutout for the schedule. Without one, the slot shows initials. */
  cutout?: { src: string; width: number; height: number }
  /** Round photo for the bio. */
  avatar?: string
}

/** The weekday schedule, in order. All times are EST. */
export const HOSTS: Host[] = [
  {
    name: "Sonny Ramos",
    short: "Sonny",
    role: "Live Trading Stream Host",
    session: "NY Open",
    time: "9:15AM – 11:45AM",
    bio: "Sonny has been trading since 2020, starting out in options and Forex while studying Psychology and Computer Science in college. Now he hosts the New York open live. Off the charts, you’ll find him hiking, reading or spending time with his church community. He’s here to share knowledge, hold each other accountable and enjoy some laughs along the way — let’s conquer this journey together!",
    cutout: { src: "/images/hosts/sonny-cutout.webp", width: 215, height: 254 },
    avatar: "/images/hosts/sonny-face.webp",
  },
  {
    name: "Kelly Ann",
    short: "Kelly Ann",
    role: "Founder · Power Hour host",
    session: "Power Hour",
    time: "3PM – 4PM",
    bio: "Kelly Ann is a proud Army and Navy mom, a trader since 2020 and the founder of FTWKA. She trades futures and perpetual futures live during Power Hour, with prop firm news between setups. Passionate about her community and lifting others, she spends her days standing up for traders: pushing prop firms to pay out, fix unfair rules and treat people right. She built LiveWire Indicators and PropSaver to make trading fairer and more affordable for everyone.",
    cutout: { src: "/images/brand/kelly.webp", width: 500, height: 621 },
    avatar: "/images/brand/kelly.webp",
  },
  {
    name: "James Canty III",
    short: "Canty",
    role: "Asia Session Host · NQ & Gold",
    session: "Asia",
    time: "7PM – 9:30PM",
    bio: "Canty is a funded futures trader who hosts the Asia session, trading NQ and Gold live for the community. He has been trading since 2020 and moved into futures in 2024. Since then, he has taken more than $80,000 in payouts on 50K funded accounts, including a single $5,000 payout. He is also a professional chess player and a world championship chess boxer, and he brings his chess mindset into every trade he takes.",
    cutout: { src: "/images/hosts/canty-cut.webp", width: 700, height: 653 },
    avatar: "/images/hosts/canty-chess.webp",
  },
]
