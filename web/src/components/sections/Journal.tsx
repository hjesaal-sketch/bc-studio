import { getTranslations, getLocale } from "next-intl/server";

type Entry = {
  _id: string;
  date?: string;
  quote?: { es?: string; en?: string; de?: string };
};

type Props = {
  entries?: Entry[];
};

function pick(
  value: { es?: string; en?: string; de?: string } | undefined,
  locale: string
) {
  if (!value) return "";
  const loc = locale as "es" | "en" | "de";
  return value[loc] || value.es || value.en || value.de || "";
}

export default async function Journal({ entries = [] }: Props) {
  const t = await getTranslations("journal");
  const locale = await getLocale();

  return (
    <section id="journal" className="page border-b border-line py-[90px] px-[6vw]">
      <span className="label block font-sans font-bold text-[14px] tracking-label uppercase text-sage mb-6">
        {t("label")}
      </span>
      <h2 className="font-serif text-[clamp(40px,5vw,64px)] leading-none text-ink mb-14">
        {t("title")}
      </h2>

      {entries.length === 0 ? (
        <p className="text-mute">{t("empty") || "Sin entradas todavía."}</p>
      ) : (
        <div className="space-y-12 max-w-3xl">
          {entries.map((entry) => (
            <article key={entry._id} className="border-t border-line pt-8">
              {entry.date && (
                <time className="block text-[13px] uppercase tracking-wider text-mute mb-4">
                  {entry.date}
                </time>
              )}
              <p className="font-serif text-[clamp(22px,2.5vw,32px)] leading-[1.35] text-ink">
                “{pick(entry.quote, locale)}”
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}