import { getTranslations, getLocale } from "next-intl/server";
import ProtectedImage from "@/components/ProtectedImage";
import type { SiteSettings } from "@/types/sanity";

type Props = {
  studioUrl?: string;
  settings?: SiteSettings | null;
};

function pick(
  value: { es?: string; en?: string; de?: string } | undefined,
  locale: string
) {
  if (!value) return "";
  const loc = locale as "es" | "en" | "de";
  return value[loc] || value.es || value.en || value.de || "";
}

export default async function Estudio({ studioUrl, settings }: Props) {
  const t = await getTranslations("estudio");
  const locale = await getLocale();

  const bio = pick(settings?.bio, locale) || t("bio");
  const formation = pick(settings?.formation, locale);
  const collections = pick(settings?.collections, locale);
  const instagram = settings?.instagram || "https://www.instagram.com/breidy_cobo/";
  const tiktok = settings?.tiktok || "https://www.tiktok.com/@breidycobo";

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

          <div className="aspect-[3/4] bg-wall max-w-md relative overflow-hidden">
            {studioUrl ? (
              <ProtectedImage
                src={studioUrl}
                alt="Retrato de la artista"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-mute/50 text-sm">
                Retrato de la artista
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <p className="text-[20px] leading-relaxed text-[#222] mb-12 max-w-lg">
            {bio}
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
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:opacity-70"
                >
                  @breidy_cobo
                </a>
                {" · "}
                <a
                  href={tiktok}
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
              <dd className={formation ? "" : "text-[#a67c52]"}>
                {formation || t("placeholder")}
              </dd>
            </div>
            <div className="grid grid-cols-[120px_1fr] gap-4">
              <dt className="font-sans text-[13px] uppercase tracking-wider text-mute">
                {t("colecciones")}
              </dt>
              <dd className={collections ? "" : "text-[#a67c52]"}>
                {collections || t("placeholder")}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}