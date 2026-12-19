import ObrasCatalogue from "./ObrasCatalogue";
import type { Work } from "@/types/sanity";

type Props = {
  works: Work[];
  imageUrls?: Record<string, string>;
};

export default function Obras({ works, imageUrls }: Props) {
  return <ObrasCatalogue works={works} limit={6} imageUrls={imageUrls} />;
}
