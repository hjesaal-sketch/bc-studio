import { createClient } from "next-sanity";
import createImageUrlBuilder from "@sanity/image-url";
import { groq } from "next-sanity";
import type { Work } from "@/types/sanity";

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

function urlFor(source: any) {
  return builder.image(source);
}

const worksQuery = groq`
  *[_type == "work"] | order(order asc, year desc) {
    _id,
    title,
    slug,
    chapter,
    technique,
    dimensions,
    year,
    image,
    available,
    order
  }
`;

export async function getWorks(): Promise<{
  works: Work[];
  imageUrls: Record<string, string>;
}> {
  try {
    const works = (await client.fetch(worksQuery)) as Work[];
    const imageUrls: Record<string, string> = {};

    for (const w of works || []) {
      if (w.image?.asset) {
        try {
          imageUrls[w._id] = urlFor(w.image).width(1200).quality(85).url();
        } catch {
          // ignore
        }
      }
    }

    return { works: works || [], imageUrls };
  } catch (e) {
    console.error("Sanity works fetch error:", e);
    return { works: [], imageUrls: {} };
  }
}