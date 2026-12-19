import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

function EditorialHourglassArtwork() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-surface p-7 sm:p-10">
      {/* Iluminación cenital atmosférica */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,_rgba(214,197,173,0.16),_transparent_62%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[1.25rem] border border-line"
      />

      {/* Encabezado sutil dentro del marco */}
      <div className="relative z-10 flex w-full items-center justify-between text-[10px] tracking-[0.26em] uppercase text-ink-muted">
        <span>Studio Ink</span>
        <span>Tapachula · MX</span>
      </div>

      {/* Arte vectorial estilo fine-line / reloj de arena (@dannhourglass) */}
      <div className="relative z-10 my-6 flex items-center justify-center">
        <svg
          viewBox="0 0 260 340"
          fill="none"
          aria-hidden="true"
          className="h-64 w-auto text-champagne/85 sm:h-76"
        >
          {/* Halo geométrico */}
          <circle
            cx="130"
            cy="170"
            r="112"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="0.9"
          />
          <circle
            cx="130"
            cy="170"
            r="96"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeDasharray="3 5"
            strokeWidth="0.9"
          />

          {/* Eje vertical fine line */}
          <line
            x1="130"
            y1="14"
            x2="130"
            y2="326"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="0.8"
          />

          {/* Estrellas cardinales */}
          <path
            d="M130 20 L132.5 29.5 L142 32 L132.5 34.5 L130 44 L127.5 34.5 L118 32 L127.5 29.5 Z"
            fill="currentColor"
            fillOpacity="0.7"
          />
          <path
            d="M130 296 L132 303 L139 305 L132 307 L130 314 L128 307 L121 305 L128 303 Z"
            fill="currentColor"
            fillOpacity="0.45"
          />

          {/* Marco superior e inferior del reloj de arena */}
          <line x1="76" y1="68" x2="184" y2="68" stroke="currentColor" strokeWidth="1.4" />
          <line x1="84" y1="74" x2="176" y2="74" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.9" />
          <line x1="76" y1="272" x2="184" y2="272" stroke="currentColor" strokeWidth="1.4" />
          <line x1="84" y1="266" x2="176" y2="266" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.9" />

          {/* Silueta de vidrio */}
          <path
            d="M88 74 C88 124 114 148 126 168 C127.5 170 127.5 170 126 172 C114 192 88 216 88 266"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M172 74 C172 124 146 148 134 168 C132.5 170 132.5 170 134 172 C146 192 172 216 172 266"
            stroke="currentColor"
            strokeWidth="1.3"
          />

          {/* Arena / composición interna */}
          <path
            d="M104 118 Q130 124 156 118 C150 138 138 152 130 164 C122 152 110 138 104 118 Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path
            d="M96 266 C104 238 118 224 130 218 C142 224 156 238 164 266 Z"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <circle cx="130" cy="184" r="1.4" fill="currentColor" />
          <circle cx="130" cy="195" r="1.1" fill="currentColor" fillOpacity="0.7" />
          <circle cx="130" cy="205" r="0.9" fill="currentColor" fillOpacity="0.45" />

          {/* Detalles botánicos laterales sutiles */}
          <path
            d="M52 170 Q72 150 92 162"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="0.9"
          />
          <path
            d="M52 170 Q72 190 92 178"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="0.9"
          />
          <path
            d="M208 170 Q188 150 168 162"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="0.9"
          />
          <path
            d="M208 170 Q188 190 168 178"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="0.9"
          />
        </svg>
      </div>

      {/* Pie dentro del marco */}
      <div className="relative z-10 flex w-full items-end justify-between border-t border-line pt-4">
        <div>
          <p className="font-display text-lg text-ink">{siteConfig.artist.brandName}</p>
          <p className="text-xs text-ink-muted">{siteConfig.artist.handle}</p>
        </div>
        <span className="rounded-full border border-line bg-obsidian/70 px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase text-champagne">
          Custom Ink
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  const { artist, notices } = siteConfig;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-line pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      {/* Brillo ambiental superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(ellipse_at_top_left,_rgba(214,197,173,0.1),_transparent_58%)]"
      />

      <div className="section-shell grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Columna izquierda: identidad y conversión */}
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-1.5 text-xs tracking-[0.18em] uppercase text-ink-secondary">
            <span className="inline-flex items-center gap-1.5 text-champagne">
              <MapPin className="h-3.5 w-3.5" />
              {artist.fullLocation}
            </span>
            <span aria-hidden="true" className="text-ink-muted">
              ·
            </span>
            <a
              href={artist.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              {artist.handle}
            </a>
          </div>

          <p className="mt-7 text-xs font-medium tracking-[0.26em] uppercase text-champagne">
            {artist.specialty}
          </p>

          <h1 className="mt-3 font-display text-5xl font-medium leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.25rem]">
            {artist.brandName}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {artist.tagline}
          </p>

          {/* Estilos trabajados */}
          <ul
            aria-label="Estilos de tatuaje"
            className="mt-7 flex flex-wrap gap-2"
          >
            {artist.styles.map((style) => (
              <li
                key={style}
                className="rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-xs tracking-wide text-ink-secondary"
              >
                {style}
              </li>
            ))}
          </ul>

          {/* Botones de llamada a la acción */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#galeria"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-champagne px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-obsidian transition-colors hover:bg-champagne-hover"
            >
              Ver portafolio
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href="#cotizar"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-ink transition-colors hover:border-champagne/60 hover:text-champagne"
            >
              Cotizar tatuaje
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Accesos directos y avisos operativos */}
          <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-5 text-xs text-ink-secondary">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-champagne"
              >
                <WhatsAppIcon className="h-4 w-4 text-champagne" />
                <span>WhatsApp directo</span>
              </a>
              <a
                href={artist.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-champagne"
              >
                <InstagramIcon className="h-4 w-4 text-champagne" />
                <span>{artist.handle}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-wide text-ink-muted">
              {notices.map((notice, idx) => (
                <span key={notice} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{notice}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Columna derecha: marco fotográfico principal */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.65)] lg:max-w-none">
            {artist.heroImageUrl ? (
              <>
                <Image
                  src={artist.heroImageUrl}
                  alt={artist.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-[50%_20%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <p className="font-display text-xl text-ink">{artist.brandName}</p>
                    <p className="text-xs text-ink-secondary">{artist.handle}</p>
                  </div>
                  <span className="rounded-full border border-line-strong bg-obsidian/70 px-3 py-1 text-[10px] tracking-[0.18em] uppercase text-champagne backdrop-blur-sm">
                    {artist.city}
                  </span>
                </div>
              </>
            ) : (
              <EditorialHourglassArtwork />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
