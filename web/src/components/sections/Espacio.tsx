import { getTranslations } from "next-intl/server";
import ProtectedImage from "@/components/ProtectedImage";

type Props = {
  spaceUrl?: string;
};

export default async function Espacio({ spaceUrl }: Props) {
  const t = await getTranslations("espacio");

  return (
    <section id="espacio" className="border-b border-line">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh]">
        <div className="relative bg-[#1a1a1a] min-h-[40vh] lg:min-h-full overflow-hidden">
          {spaceUrl ? (
            <ProtectedImage
              src={spaceUrl}
              alt="Obra en espacio"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-white/30 text-sm text-center p-8">
              Imagen de obra en interior
              <br />
              <span className="text-xs">(desde Sanity)</span>
            </div>
          )}
        </div>

        <div className="bg-ink text-bg flex flex-col justify-center px-[6vw] py-16 lg:py-24">
          <span className="label block font-sans font-bold text-[14px] tracking-label uppercase text-sage mb-8">
            {t("label")}
          </span>
          <blockquote className="font-serif text-[clamp(28px,3.5vw,42px)] leading-[1.25] mb-8">
            “{t("quote")}”
          </blockquote>
          <p className="text-[18px] text-white/70 max-w-md">{t("desc")}</p>
        </div>
      </div>
    </section>
  );
}