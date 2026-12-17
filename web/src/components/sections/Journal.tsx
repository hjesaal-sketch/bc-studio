import { getTranslations } from "next-intl/server";

const SAMPLE_ENTRIES = [
  {
    date: "22 SEP 2026",
    quote:
      "Hay etapas que no te cambian poco a poco. Te cambian por completo.",
  },
  {
    date: "25 SEP 2026",
    quote:
      "Llegar a Alemania fue aprender a vivir de nuevo: otro idioma, otra forma de leer, escribir, conducir, comunicarme y entender el mundo.",
  },
];

export default async function Journal() {
  const t = await getTranslations("journal");

  return (
    <section id="journal" className="page border-b border-line py-[90px] px-[6vw]">
      <span className="label block font-sans font-bold text-[14px] tracking-label uppercase text-sage mb-10">
        {t("label")}
      </span>

      <div className="space-y-0 max-w-3xl">
        {SAMPLE_ENTRIES.map((entry, i) => (
          <article
            key={i}
            className="grid grid-cols-[100px_1fr] gap-6 py-8 border-b border-line last:border-0"
          >
            <time className="font-sans text-[14px] text-mute pt-1">{entry.date}</time>
            <div className="flex justify-between gap-4">
              <p className="font-serif text-[22px] leading-snug text-ink">
                “{entry.quote}”
              </p>
              <span className="text-mute text-xl shrink-0">›</span>
            </div>
          </article>
        ))}
      </div>

      <div className="placeholder-box mt-16 p-8 max-w-2xl">
        <p className="font-sans text-[13px] uppercase tracking-wider mb-3">
          {t("exposiciones")}
        </p>
        <p className="text-[16px] text-ink/80">{t("exposicionesDesc")}</p>
      </div>
    </section>
  );
}
