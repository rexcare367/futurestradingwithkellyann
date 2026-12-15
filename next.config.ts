import type { NextConfig } from "next";

const WINNERS = "https://propsaver.com/Winners-Circle.html";

/**
 * Pages of the earlier site, sent to the closest page of this one. They are
 * temporary redirects, so a page can come back at its old address.
 */
const moved: Record<string, string> = {
  "/index.html": "/",
  "/contact.html": "/contact",
  "/Partnerships.html": "/contact",
  "/partnerships": "/contact",
  "/Color-Coded-Props-Table.html": "/prop-rules",
  "/color-coded-props-table": "/prop-rules",
  "/Compare-Firms.html": "/prop-rules",
  "/compare": "/prop-rules",
  "/YouTubeVideos.html": "/live-streamers",
  "/YouTubeVideo/:id.html": "/live-streamers",
  "/VideoPrint/:id.html": "/live-streamers",
  "/videos/:id*": "/live-streamers",
  "/Giveaways.html": WINNERS,
  "/giveaways": WINNERS,
  "/Save-With-Propsaver.html": "https://propsaver.com",
  "/save-with-propsaver": "https://propsaver.com",
  "/Learn-About-Livewire-Indicators.html": "https://livewireindicators.com/",
  "/livewire-indicators": "https://livewireindicators.com/",
  "/Disclosures.html": "/#disclaimer",
  "/disclosures": "/#disclaimer",
  "/Terms---Conditions.html": "/#disclaimer",
  "/terms": "/#disclaimer",
  "/Testimonials.html": "/#community",
  "/testimonials": "/#community",
  "/SubmitTestimonial.html": "/contact",
  "/submit-testimonial": "/contact",
  "/Resources-and-Tools.html": "/",
  "/resources-and-tools": "/",
  "/Blog.html": "/",
  "/blog": "/",
  "/Expected-Moves.html": "/",
  "/expected-moves/:symbol*": "/",
  "/:symbol(NQ|ES|CL|GC|RTY).html": "/",
};

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
