import { groq } from "next-sanity";

export const worksQuery = groq`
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

export const journalQuery = groq`
  *[_type == "journalEntry"] | order(date desc, order asc) {
    _id,
    date,
    quote
  }
`;

export const exhibitionsQuery = groq`
  *[_type == "exhibition"] | order(year desc) {
    _id,
    title,
    year,
    venue,
    type,
    url
  }
`;

export const settingsQuery = groq`
  *[_type == "siteSettings"][0] {
    artistName,
    instagram,
    tiktok,
    email,
    heroImage,
    studioPortrait,
    spaceImage,
    bio,
    formation,
    collections
  }
`;