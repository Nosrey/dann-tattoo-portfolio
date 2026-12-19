import { ArrowUp, Mail, MapPin, ShieldAlert } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function Footer() {
  const { artist, contact, navigation, notices } = siteConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="section-shell py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identidad de marca */}
          <div className="space-y-4 md:col-span-5">
            <div>
              <p className="font-display text-3xl font-medium text-ink">
                {artist.brandName}
              </p>
              <p className="mt-1 text-xs tracking-[0.2em] uppercase text-champagne">
                {artist.handle}
              </p>
            </div>

            <p className="inline-flex items-center gap-2 text-sm text-ink-secondary">
              <MapPin className="h-4 w-4 text-champagne" />
              <span>{artist.exactAddress ?? artist.fullLocation}</span>
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={artist.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${artist.handle}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-obsidian text-ink-secondary transition-colors hover:border-champagne/60 hover:text-champagne"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-obsidian text-ink-secondary transition-colors hover:border-champagne/60 hover:text-champagne"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label={`Correo ${contact.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-obsidian text-ink-secondary transition-colors hover:border-champagne/60 hover:text-champagne"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-ink-muted">
              Navegación
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <a href="#inicio" className="transition-colors hover:text-champagne">
                  Inicio
                </a>
              </li>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-champagne"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Avisos operativos */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-ink-muted">
              Información importante
            </p>
            <div className="mt-4 rounded-2xl border border-line bg-obsidian/70 p-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <ul className="space-y-1.5 text-sm text-ink-secondary">
                  {notices.map((notice) => (
                    <li key={notice}>{notice}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-ink-muted">
                Cotizaciones y agenda gestionadas directamente por WhatsApp e
                Instagram oficial.
              </p>
            </div>
          </div>
        </div>

        {/* Barra legal inferior */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {currentYear} {artist.brandName}. Todos los derechos reservados.
          </p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-champagne"
          >
            <span>Volver arriba</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
