import { getTranslations } from "next-intl/server";

export default async function Espacio() {
  const t = await getTranslations("espacio");

  return (
    <section id="espacio" className="border-b border-line">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh]">
        {/* Image of work in interior – placeholder */}
        <div className="relative bg-[#1a1a1a] min-h-[40vh] lg:min-h-full flex items-center justify-center">
          <div className="text-white/30 text-sm text-center p-8">
            Imagen de obra en interior<br />
            <span className="text-xs">(desde Sanity)</span>
          </div>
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
