import type { NextConfig } from "next";

/** The live site uses `.html` URLs. Keep every one of them working. */
const legacy: Record<string, string> = {
  "/index.html": "/",
  "/Giveaways.html": "/giveaways",
  "/Save-With-Propsaver.html": "/save-with-propsaver",
  "/Learn-About-Livewire-Indicators.html": "/livewire-indicators",
  "/Resources-and-Tools.html": "/resources-and-tools",
  "/Color-Coded-Props-Table.html": "/color-coded-props-table",
  "/Compare-Firms.html": "/compare",
  "/Disclosures.html": "/disclosures",
  "/contact.html": "/contact",
  "/Terms---Conditions.html": "/terms",
  "/YouTubeVideos.html": "/videos",
  "/YouTubeVideo/:id.html": "/videos/:id",
  "/VideoPrint/:id.html": "/videos/:id",
  "/Testimonials.html": "/testimonials",
  "/SubmitTestimonial.html": "/submit-testimonial",
  "/Partnerships.html": "/partnerships",
  "/Blog.html": "/blog",
  "/Expected-Moves.html": "/expected-moves",
  "/NQ.html": "/expected-moves/nq",
  "/ES.html": "/expected-moves/es",
  "/CL.html": "/expected-moves/cl",
  "/GC.html": "/expected-moves/gc",
  "/RTY.html": "/expected-moves/rty",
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
    return Object.entries(legacy).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
