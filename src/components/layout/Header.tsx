"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

function HourglassMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 3h12" />
      <path d="M6 21h12" />
      <path d="M7 3v3.2a5 5 0 0 0 2.1 4.08L12 12l2.9-1.72A5 5 0 0 0 17 6.2V3" />
      <path d="M7 21v-3.2a5 5 0 0 1 2.1-4.08L12 12l2.9 1.72A5 5 0 0 1 17 17.8V21" />
    </svg>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { artist, navigation, notices } = siteConfig;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-line bg-obsidian/90 backdrop-blur-md"
          : "border-b border-transparent bg-obsidian/55 backdrop-blur-sm"
      }`}
    >
      <div className="section-shell flex h-16 items-center justify-between sm:h-20">
        {/* Marca / Logotipo */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3 focus-visible:rounded-md"
          aria-label={`${artist.brandName} — Ir al inicio`}
        >
          {artist.logoUrl ? (
            <Image
              src={artist.logoUrl}
              alt={artist.brandName}
              width={140}
              height={40}
              className="h-9 w-auto object-contain"
              priority
            />
          ) : (
            <>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-surface text-champagne transition-colors group-hover:border-champagne/60">
                <HourglassMark className="h-4 w-4" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-medium tracking-wide text-ink sm:text-2xl">
                  {artist.brandName}
                </span>
                <span className="mt-0.5 text-[10px] tracking-[0.22em] uppercase text-ink-muted">
                  Tattoo · {artist.city}
                </span>
              </span>
            </>
          )}
        </a>

        {/* Navegación escritorio */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Acciones escritorio */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={artist.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram de ${artist.brandName} (${artist.handle})`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/80 text-ink-secondary transition-colors hover:border-line-strong hover:text-champagne"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>

          <a
            href="#cotizar"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-champagne px-5 text-xs font-semibold tracking-[0.14em] uppercase text-obsidian transition-colors hover:bg-champagne-hover"
          >
            Agendar cita
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Botón menú móvil */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#cotizar"
            className="inline-flex h-9 items-center rounded-full bg-champagne px-3.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-obsidian transition-colors hover:bg-champagne-hover"
          >
            Cotizar
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú de navegación"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Panel móvil */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-obsidian/98 px-5 pb-8 pt-6 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col divide-y divide-line">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-4 font-display text-2xl text-ink transition-colors hover:text-champagne"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted" />
              </a>
            ))}
          </nav>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-champagne px-4 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-obsidian transition-colors hover:bg-champagne-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={artist.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-ink transition-colors hover:border-champagne/60 hover:text-champagne"
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5 text-[11px] tracking-wide text-ink-muted">
            {notices.map((notice) => (
              <span key={notice} className="rounded-full border border-line bg-surface px-3 py-1">
                {notice}
              </span>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
