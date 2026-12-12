import type { MetadataRoute } from "next";

const origin = "https://adhvaid-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work/aldi", "/work/brun", "/work/move-softly", "/work/thorntons"].map((path) => ({
    url: `${origin}${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.8 : 1,
  }));
}
