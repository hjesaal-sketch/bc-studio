"use client";

import { useState, useEffect } from "react";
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
  const [open, setOpen] = useState(false);

  // Cerrar menú al cambiar de ruta
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Evitar scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const navLinkClass = (isActive: boolean) =>
    `block no-underline text-[20px] py-2 transition-colors ${
      isActive ? "text-ink font-medium" : "text-mute hover:text-ink"
    }`;

  const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
    <>
      {NAV.map((item) => {
        const isObras = item.id === "obras";
        const isActive = isObras && pathname.includes("/obras");

        if (isObras) {
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onNavigate}
              className={navLinkClass(isActive)}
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
            onClick={onNavigate}
            className={navLinkClass(false)}
          >
            <span className="text-[13px] mr-3 text-mute/80">{item.num}</span>
            {t(item.key)}
          </a>
        );
      })}
    </>
  );

  const Footer = () => (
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
  );

  return (
    <>
      {/* ===== BARRA SUPERIOR MÓVIL ===== */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 h-14 border-b border-line bg-bg flex items-center justify-between px-4">
        <Link href="/" className="no-underline" onClick={() => setOpen(false)}>
          <div className="font-sans font-extrabold text-[16px] uppercase tracking-[0.02em] leading-[1.05] text-ink">
            BREIDY COBO
          </div>
        </Link>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="w-10 h-10 flex flex-col items-center justify-center gap-[5px]"
        >
          <span
            className={`block w-5 h-[1.5px] bg-ink transition-transform duration-200 ${
              open ? "translate-y-[6.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-ink transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-ink transition-transform duration-200 ${
              open ? "-translate-y-[6.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </header>

      {/* Overlay móvil */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-ink/40"
          onClick={() => setOpen(false)}
          aria-hidden
        />
      )}

      {/* ===== PANEL MÓVIL (drawer) ===== */}
      <aside
        className={`lg:hidden fixed top-14 right-0 bottom-0 z-40 w-[min(280px,85vw)] bg-bg border-l border-line flex flex-col py-8 px-6 transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="side-nav flex flex-col gap-1 flex-1">
          <NavLinks onNavigate={() => setOpen(false)} />
        </nav>
        <Footer />
      </aside>

      {/* ===== SIDEBAR ESCRITORIO ===== */}
      <aside className="side hidden lg:flex fixed left-0 top-0 bottom-0 w-[250px] border-r border-line bg-bg z-20 flex-col py-9 px-[30px]">
        <Link href="/" className="block no-underline shrink-0">
          <div className="font-sans font-extrabold text-[22px] uppercase tracking-[0.02em] leading-[1.05] text-ink">
            BREIDY
            <br />
            COBO
          </div>
        </Link>

        <nav className="side-nav flex flex-col gap-1 flex-1 justify-center">
          <NavLinks />
        </nav>

        <Footer />
      </aside>
    </>
  );
}