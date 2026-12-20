import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import ProtectedImage from "@/components/ProtectedImage";

type Props = {
  heroUrl?: string;
};

export default async function Hero({ heroUrl }: Props) {
  const t = await getTranslations("hero");

  return (
    <section className="hero grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] min-h-screen border-b border-line">
      <div className="t flex flex-col justify-between py-[12vh] px-[5vw]">
        <div>
          <span className="label block font-sans font-bold text-[14px] tracking-label uppercase text-sage mb-6">
            {t("label")}
          </span>
          <h1 className="font-sans font-extrabold text-hero leading-[0.86] tracking-tightest uppercase text-ink">
            BREIDY
            <br />
            COBO
            <i className="font-serif italic font-normal text-[0.62em] normal-case tracking-normal block text-sage mt-[18px]">
              {t("tagline")}
            </i>
          </h1>
        </div>
        <div className="mt-12 lg:mt-0">
          <p className="text-[24px] max-w-[460px] text-[#222] mb-8">
            {t("subtitle")}
          </p>
          <Link
            href="/obras"
            className="inline-flex items-center gap-2 text-[18px] font-medium border-b border-ink pb-1 hover:opacity-70 transition-opacity"
          >
            {t("cta")}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      <div className="relative bg-[#111] min-h-[50vh] lg:min-h-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
        {heroUrl ? (
          <ProtectedImage
            src={heroUrl}
            alt="Breidy Cobo"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 45vw"
            priority
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-white/40 text-sm">
            <div className="text-center p-8 z-20">
              <p className="text-xs tracking-widest uppercase mb-2">
                LA ARTISTA EN EL ESTUDIO
              </p>
              <p className="text-[13px] opacity-60">Imagen desde Sanity</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}