import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/sections/Hero";
import Obras from "@/components/sections/Obras";
import Espacio from "@/components/sections/Espacio";
import Estudio from "@/components/sections/Estudio";
import Journal from "@/components/sections/Journal";
import Contacto from "@/components/sections/Contacto";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Obras />
      <Espacio />
      <Estudio />
      <Journal />
      <Contacto />
    </>
  );
}