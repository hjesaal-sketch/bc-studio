"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";

const NAV = [
  { id: "obras", num: "01", key: "obras" as const, href: "/obras" },
  { id: "espacio", num: "02", key: "espacio" as const, href: "/#espacio" },
  { id: "estudio", num: "03", key: "estudio" as const, href: "/#estudio" },
  { id: "journal", num: "04", key: "journal" as const, href: "/#journal" },
  { id: "contacto", num: "05", key: "contacto" as const, href: "/#contacto" },
];

export default function Sidebar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <aside className="side fixed left-0 top-0 bottom-0 w-[250px] border-r border-line bg-bg z-20 flex flex-col py-9 px-[30px]">
      {/* Logo arriba */}
      <Link href="/" className="block no-underline shrink-0">
        <div className="font-sans font-extrabold text-[22px] uppercase tracking-[0.02em] leading-[1.05] text-ink">
          BREIDY
          <br />
          COBO
        </div>
      </Link>

      {/* Menú centrado verticalmente */}
      <nav className="side-nav flex flex-col gap-1 flex-1 justify-center">
        {NAV.map((item) => {
          const isObras = item.id === "obras";
          const isActive = isObras && pathname.includes("/obras");

          if (isObras) {
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`block no-underline text-[20px] py-2 transition-colors ${
                  isActive ? "text-ink font-medium" : "text-mute hover:text-ink"
                }`}
              >
                <span className="text-[13px] mr-3 text-mute/80">{item.num}</span>
                {t(item.key)}
              </Link>
            );
          }

          return (
            <a
              key={item.id}
              href={item.href}
              className="block no-underline text-[20px] py-2 text-mute hover:text-ink transition-colors"
            >
              <span className="text-[13px] mr-3 text-mute/80">{item.num}</span>
              {t(item.key)}
            </a>
          );
        })}
      </nav>

      {/* Redes + idiomas abajo */}
      <div className="space-y-3 shrink-0">
        <div className="flex gap-3 text-[14px] text-mute">
          <a
            href="https://www.instagram.com/breidy_cobo/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            Instagram
          </a>
          <span>·</span>
          <a
            href="https://www.tiktok.com/@breidycobo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            TikTok
          </a>
        </div>

        <div className="flex gap-2 text-[13px] uppercase tracking-wider">
          {(["es", "en", "de"] as const).map((l) => (
            <Link
              key={l}
              href={pathname}
              locale={l}
              className={`px-1.5 py-0.5 rounded ${
                locale === l
                  ? "bg-ink text-bg font-medium"
                  : "text-mute hover:text-ink"
              }`}
            >
              {l}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
