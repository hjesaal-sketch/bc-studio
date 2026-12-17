import { getTranslations } from "next-intl/server";

export default async function Estudio() {
  const t = await getTranslations("estudio");

  return (
    <section id="estudio" className="page border-b border-line py-[90px] px-[6vw]">
      <span className="label block font-sans font-bold text-[14px] tracking-label uppercase text-sage mb-6">
        {t("label")}
      </span>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20">
        <div>
          <h2 className="font-serif text-[clamp(40px,5vw,64px)] leading-[1.05] text-ink mb-10">
            {t("title")}
          </h2>

          {/* Portrait placeholder */}
          <div className="aspect-[3/4] bg-wall max-w-md relative">
            <div className="absolute inset-0 flex items-center justify-center text-mute/50 text-sm">
              Retrato de la artista
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <p className="text-[20px] leading-relaxed text-[#222] mb-12 max-w-lg">
            {t("bio")}
          </p>

          <dl className="space-y-5 border-t border-line pt-8">
            <div className="grid grid-cols-[120px_1fr] gap-4">
              <dt className="font-sans text-[13px] uppercase tracking-wider text-mute">
                {t("practica")}
              </dt>
              <dd>{t("practicaValue")}</dd>
            </div>
            <div className="grid grid-cols-[120px_1fr] gap-4">
              <dt className="font-sans text-[13px] uppercase tracking-wider text-mute">
                {t("paleta")}
              </dt>
              <dd>{t("paletaValue")}</dd>
            </div>
            <div className="grid grid-cols-[120px_1fr] gap-4">
              <dt className="font-sans text-[13px] uppercase tracking-wider text-mute">
                {t("redes")}
              </dt>
              <dd>
                <a
                  href="https://www.instagram.com/breidy_cobo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:opacity-70"
                >
                  @breidy_cobo
                </a>
                {" · "}
                <a
                  href="https://www.tiktok.com/@breidycobo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:opacity-70"
                >
                  TikTok
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-[120px_1fr] gap-4">
              <dt className="font-sans text-[13px] uppercase tracking-wider text-mute">
                {t("formacion")}
              </dt>
              <dd className="text-[#a67c52]">{t("placeholder")}</dd>
            </div>
            <div className="grid grid-cols-[120px_1fr] gap-4">
              <dt className="font-sans text-[13px] uppercase tracking-wider text-mute">
                {t("colecciones")}
              </dt>
              <dd className="text-[#a67c52]">{t("placeholder")}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
