"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import ProtectedImage from "@/components/ProtectedImage";
import type { Work } from "@/types/sanity";

type Props = {
  works: Work[];
  fullPage?: boolean;
  limit?: number;
  imageUrls?: Record<string, string>;
};

function pickLocalized(
  value: { es?: string; en?: string; de?: string } | undefined,
  locale: string
): string {
  if (!value) return "";
  const loc = locale as "es" | "en" | "de";
  return value[loc] || value.es || value.en || value.de || "";
}

export default function ObrasCatalogue({
  works: allWorks,
  fullPage = false,
  limit,
  imageUrls = {},
}: Props) {
  const t = useTranslations("obras");
  const locale = useLocale();
  const [filter, setFilter] = useState<"all" | "a" | "b">("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  let works =
    filter === "all" ? allWorks : allWorks.filter((w) => w.chapter === filter);
  if (limit) works = works.slice(0, limit);

  return (
    <section
      id="obras"
      className={`page border-b border-line px-[6vw] ${
        fullPage ? "py-[60px] min-h-screen" : "py-[90px]"
      }`}
    >
      <span className="label block font-sans font-bold text-[14px] tracking-label uppercase text-sage mb-6">
        {t("label")}
      </span>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <h1 className="font-serif text-[clamp(48px,6vw,80px)] leading-none text-ink">
          {t("title")}
        </h1>
        <div className="tabs flex gap-2 flex-wrap">
          {(
            [
              { key: "all", label: t("all") },
              { key: "a", label: t("cap1") },
              { key: "b", label: t("cap2") },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 text-[15px] font-medium border border-ink transition-colors ${
                filter === tab.key
                  ? "on bg-ink text-bg"
                  : "bg-transparent text-ink hover:bg-ink/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {works.length === 0 ? (
        <p className="text-mute text-lg py-16">
          {locale === "es"
            ? "Aún no hay obras publicadas. Publícalas desde el Studio de Sanity."
            : locale === "de"
              ? "Noch keine Werke veröffentlicht."
              : "No works published yet."}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {works.map((work, i) => {
            const title =
              pickLocalized(work.title, locale) || `${t("untitled")} ${i + 1}`;
            const technique = pickLocalized(work.technique, locale);
            const meta = [technique, work.dimensions, work.year]
              .filter(Boolean)
              .join(" · ");
            const imgUrl = work._id ? imageUrls[work._id] : undefined;

            return (
              <button
                key={work._id}
                type="button"
                onClick={() => setLightbox(i)}
                className="group text-left"
              >
                <div className="aspect-[4/5] bg-wall mb-4 overflow-hidden relative">
                  {imgUrl ? (
                    <ProtectedImage
                      src={imgUrl}
                      alt={work.image?.alt || title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-mute/50 text-sm">
                      {title}
                    </div>
                  )}
                </div>
                <div className="flex gap-4 items-start">
                  <span className="font-sans text-[14px] text-mute pt-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <b className="font-sans font-medium text-[18px] block">
                      {title}
                    </b>
                    {meta && (
                      <span className="text-[15px] text-mute">{meta}</span>
                    )}
                    {!work.available && (
                      <div className="text-[13px] text-[#a67c52] mt-1 uppercase tracking-wide">
                        {t("pending")}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {!fullPage && works.length > 0 && (
        <div className="mt-14">
          <Link
            href="/obras"
            className="inline-flex items-center gap-2 text-[18px] font-medium border-b border-ink pb-1 hover:opacity-70 transition-opacity"
          >
            Ver catálogo completo →
          </Link>
        </div>
      )}

      {lightbox !== null && works[lightbox] && (
        <div
          className="lightbox on"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute top-6 right-6 text-white text-3xl leading-none"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            ×
          </button>
          <div
            className="max-w-4xl w-full px-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-wall aspect-[4/5] max-h-[70vh] mx-auto mb-6">
              {imageUrls[works[lightbox]._id] ? (
                <ProtectedImage
                  src={imageUrls[works[lightbox]._id]}
                  alt={pickLocalized(works[lightbox].title, locale)}
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              ) : null}
            </div>
            <p className="text-white text-lg">
              {pickLocalized(works[lightbox].title, locale)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}