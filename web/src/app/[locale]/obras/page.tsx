import { setRequestLocale } from "next-intl/server";
import ObrasCatalogue from "@/components/sections/ObrasCatalogue";
import { getWorks } from "@/lib/works";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ObrasPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const { works, imageUrls } = await getWorks();

  return <ObrasCatalogue works={works} fullPage imageUrls={imageUrls} />;
}