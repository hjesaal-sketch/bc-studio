import { getTranslations } from "next-intl/server";

export default async function Contacto() {
  const t = await getTranslations("contacto");
  const tFooter = await getTranslations("footer");

  return (
    <>
      <section
        id="contacto"
        className="bg-sage text-bg py-[100px] px-[6vw] text-center"
      >
        <span className="label block font-sans font-bold text-[14px] tracking-label uppercase text-bg/70 mb-8">
          {t("label")}
        </span>
        <h2 className="font-sans font-extrabold text-[clamp(36px,7vw,72px)] leading-[0.95] uppercase tracking-tight mb-6">
          {t("title")}
        </h2>
        <p className="text-[20px] text-bg/80 mb-10 max-w-md mx-auto">
          {t("subtitle")}
        </p>
        <a
          href="https://www.instagram.com/breidy_cobo/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[18px] font-medium border-b border-bg/80 pb-1 hover:opacity-80 transition-opacity"
        >
          {t("cta")}
          <span aria-hidden>→</span>
        </a>
      </section>

      <footer className="py-8 px-[6vw] border-t border-line text-[14px] text-mute flex flex-col sm:flex-row justify-between gap-4">
        <span>{tFooter("rights")}</span>
        <div className="flex gap-4">
          <a
            href="https://www.instagram.com/breidy_cobo/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            Instagram
          </a>
          <a
            href="https://www.tiktok.com/@breidycobo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            TikTok
          </a>
        </div>
      </footer>
    </>
  );
}
