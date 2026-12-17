"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

// Sample works – will be replaced by Sanity data
const SAMPLE_WORKS = [
  { id: "1", title: "Sin título 1", chapter: "a", year: 2024, technique: "Técnica · medidas · año" },
  { id: "2", title: "Sin título 2", chapter: "a", year: 2024, technique: "Técnica · medidas · año" },
  { id: "3", title: "Sin título 3", chapter: "b", year: 2025, technique: "Técnica · medidas · año" },
  { id: "4", title: "Sin título 4", chapter: "b", year: 2025, technique: "Técnica · medidas · año" },
  { id: "5", title: "Sin título 5", chapter: "a", year: 2024, technique: "Técnica · medidas · año" },
  { id: "6", title: "Sin título 6", chapter: "b", year: 2025, technique: "Técnica · medidas · año" },
  { id: "7", title: "Sin título 7", chapter: "a", year: 2025, technique: "Técnica · medidas · año" },
  { id: "8", title: "Sin título 8", chapter: "b", year: 2025, technique: "Técnica · medidas · año" },
  { id: "9", title: "Sin título 9", chapter: "a", year: 2024, technique: "Técnica · medidas · año" },
];

type Props = {
  fullPage?: boolean;
  limit?: number;
};

export default function ObrasCatalogue({ fullPage = false, limit }: Props) {
  const t = useTranslations("obras");
  const [filter, setFilter] = useState<"all" | "a" | "b">("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  let works = filter === "all" ? SAMPLE_WORKS : SAMPLE_WORKS.filter((w) => w.chapter === filter);
  if (limit) works = works.slice(0, limit);

  return (
    <section
      id="obras"
      className={`page border-b border-line px-[6vw] ${fullPage ? "py-[60px] min-h-screen" : "py-[90px]"}`}
    >
      <span className="label block font-sans font-bold text-[14px] tracking-label uppercase text-sage mb-6">
        {t("label")}
      </span>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <h1 className="font-serif text-[clamp(48px,6vw,80px)] leading-none text-ink">
          {t("title")}
        </h1>
        <div className="tabs flex gap-2">
          {(
            [
              { key: "all", label: t("all") },
              { key: "a", label: t("cap1") },
              { key: "b", label: t("cap2") },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 text-[15px] font-medium border border-ink transition-colors ${
                filter === tab.key ? "on bg-ink text-bg" : "bg-transparent text-ink hover:bg-ink/5"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {works.map((work, i) => (
          <button
            key={work.id}
            onClick={() => setLightbox(i)}
            className="group text-left"
          >
            <div className="aspect-[4/5] bg-wall mb-4 overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center text-mute/50 text-sm">
                Obra {work.id}
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <span className="font-sans text-[14px] text-mute pt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <b className="font-sans font-medium text-[18px] block">{work.title}</b>
                <span className="text-[15px] text-mute">{work.technique}</span>
                <div className="text-[13px] text-[#a67c52] mt-1 uppercase tracking-wide">
                  {t("pending")}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {!fullPage && (
        <div className="mt-14">
          <Link
            href="/obras"
            className="inline-flex items-center gap-2 text-[18px] font-medium border-b border-ink pb-1 hover:opacity-70 transition-opacity"
          >
            Ver catálogo completo →
          </Link>
        </div>
      )}

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="lightbox on"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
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
            <div className="bg-wall aspect-[4/5] max-h-[70vh] mx-auto mb-6 flex items-center justify-center text-mute">
              Vista ampliada · Obra {works[lightbox]?.id}
            </div>
            <p className="text-white text-lg">{works[lightbox]?.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}
