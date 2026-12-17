import { setRequestLocale } from "next-intl/server";
import ObrasCatalogue from "@/components/sections/ObrasCatalogue";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ObrasPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ObrasCatalogue fullPage />;
}