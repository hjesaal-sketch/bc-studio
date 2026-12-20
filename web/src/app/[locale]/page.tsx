import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/sections/Hero";
import Obras from "@/components/sections/Obras";
import Espacio from "@/components/sections/Espacio";
import Estudio from "@/components/sections/Estudio";
import Journal from "@/components/sections/Journal";
import Contacto from "@/components/sections/Contacto";
import { getWorks, getSettings } from "@/lib/works";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [{ works, imageUrls }, { settings, heroUrl, studioUrl, spaceUrl }] =
    await Promise.all([getWorks(), getSettings()]);

  return (
    <>
      <Hero heroUrl={heroUrl} />
      <Obras works={works} imageUrls={imageUrls} />
      <Espacio spaceUrl={spaceUrl} />
      <Estudio studioUrl={studioUrl} settings={settings} />
      <Journal />
      <Contacto />
    </>
  );
}