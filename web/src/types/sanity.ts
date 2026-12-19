export type LocalizedString = {
  es?: string;
  en?: string;
  de?: string;
};

export type SanityImage = {
  asset?: { _ref: string; _type: string };
  alt?: string;
};

export type Work = {
  _id: string;
  title?: LocalizedString;
  slug?: { current?: string };
  chapter?: "a" | "b";
  technique?: LocalizedString;
  dimensions?: string;
  year?: number;
  image?: SanityImage;
  available?: boolean;
  order?: number;
};