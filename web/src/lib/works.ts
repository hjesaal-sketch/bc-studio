import { createClient } from "next-sanity";
import createImageUrlBuilder from "@sanity/image-url";
import { groq } from "next-sanity";
import type { Work, SiteSettings } from "@/types/sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "smoli2r4";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

const builder = createImageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}

const worksQuery = groq`
  *[_type == "work"] | order(order asc, year desc) {
    _id, title, slug, chapter, technique, dimensions, year, image, available, order
  }
`;

const settingsQuery = groq`
  *[_type == "siteSettings"][0] {
    artistName, instagram, tiktok, email,
    heroImage, studioPortrait, spaceImage,
    bio, formation, collections
  }
`;

export async function getWorks() {
  try {
    const works = (await client.fetch(worksQuery)) as Work[];
    const imageUrls: Record<string, string> = {};
    for (const w of works || []) {
      if (w.image?.asset) {
        try {
          imageUrls[w._id] = urlFor(w.image).width(1200).quality(85).url();
        } catch {}
      }
    }
    return { works: works || [], imageUrls };
  } catch (e) {
    console.error("Sanity works fetch error:", e);
    return { works: [], imageUrls: {} };
  }
}

export async function getSettings() {
  try {
    const settings = (await client.fetch(settingsQuery)) as SiteSettings | null;
    if (!settings) return { settings: null };

    let heroUrl: string | undefined;
    let studioUrl: string | undefined;
    let spaceUrl: string | undefined;

    if (settings.heroImage?.asset) {
      try { heroUrl = urlFor(settings.heroImage).width(1600).quality(85).url(); } catch {}
    }
    if (settings.studioPortrait?.asset) {
      try { studioUrl = urlFor(settings.studioPortrait).width(1000).quality(85).url(); } catch {}
    }
    if (settings.spaceImage?.asset) {
      try { spaceUrl = urlFor(settings.spaceImage).width(1400).quality(85).url(); } catch {}
    }

    return { settings, heroUrl, studioUrl, spaceUrl };
  } catch (e) {
    console.error("Sanity settings fetch error:", e);
    return { settings: null };
  }
}