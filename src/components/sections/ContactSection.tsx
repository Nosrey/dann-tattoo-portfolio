import { ArrowUpRight, Clock, Mail, MapPin, ShieldAlert } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { QuoteForm } from "@/components/contact/QuoteForm";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";

export function ContactSection() {
  const { artist, contact, features, notices } = siteConfig;

  return (
    <section
      id="cotizar"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      {/* Resplandor ambiental inferior sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[30rem] bg-[radial-gradient(ellipse_at_bottom_right,_rgba(214,197,173,0.08),_transparent_60%)]"
      />

      <div className="section-shell">
        {/* Encabezado de sección */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-champagne">
            Agenda y cotizaciones
          </p>
          <h2 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
            Cotiza tu próximo tatuaje
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Sin trámites largos: envíame tu idea estructurada por WhatsApp o
            escríbeme directamente por cualquiera de los canales oficiales.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Columna izquierda: Mini-formulario para WhatsApp */}
          {features.showQuoteForm && (
            <div className="lg:col-span-7">
              <QuoteForm />
            </div>
          )}

          {/* Columna derecha: Canales directos, ubicación y horarios */}
          <div
            id="contacto"
            className={`scroll-mt-24 space-y-5 ${
              features.showQuoteForm ? "lg:col-span-5" : "lg:col-span-12"
            }`}
          >
            {/* Tarjeta de canales oficiales */}
            <div className="rounded-3xl border border-line bg-surface/80 p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-ink-muted">
                Canales oficiales
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-ink">
                Contacto directo
              </h3>

              <div className="mt-6 space-y-3">
                {/* WhatsApp */}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-line bg-obsidian/80 p-4 transition-colors hover:border-champagne/60"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-champagne">
                      <WhatsAppIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-muted">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink group-hover:text-champagne">
                        {contact.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-champagne" />
                </a>

                {/* Instagram */}
                <a
                  href={artist.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-line bg-obsidian/80 p-4 transition-colors hover:border-champagne/60"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-champagne">
                      <InstagramIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-muted">
                        Instagram
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink group-hover:text-champagne">
                        {artist.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-champagne" />
                </a>

                {/* Correo */}
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center justify-between rounded-2xl border border-line bg-obsidian/80 p-4 transition-colors hover:border-champagne/60"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-champagne">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-muted">
                        Correo electrónico
                      </p>
                      <p className="mt-0.5 truncate text-sm font-medium text-ink group-hover:text-champagne">
                        {contact.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-champagne" />
                </a>

                {/* Redes complementarias si se cargan en siteConfig */}
                {contact.extraSocials.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-line bg-obsidian/80 p-4 transition-colors hover:border-champagne/60"
                  >
                    <div>
                      <p className="text-xs font-medium tracking-[0.14em] uppercase text-ink-muted">
                        {social.label}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-ink group-hover:text-champagne">
                        {social.handle ?? social.label}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-champagne" />
                  </a>
                ))}
              </div>
            </div>

            {/* Tarjeta de ubicación y horarios */}
            <div className="rounded-3xl border border-line bg-surface/80 p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-ink-muted">
                Estudio y horarios
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {artist.exactAddress ?? artist.fullLocation}
                    </p>
                    {!artist.exactAddress && (
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        La ubicación exacta se comparte directamente al confirmar
                        tu cita.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-line pt-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {artist.hours ?? "Atención bajo agenda previa"}
                    </p>
                    {!artist.hours && (
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        Disponibilidad de días y horarios confirmada por
                        WhatsApp al cotizar tu pieza.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-line pt-4">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                  <div className="flex flex-wrap gap-2">
                    {notices.map((notice) => (
                      <span
                        key={notice}
                        className="rounded-full border border-line bg-obsidian px-3 py-1 text-[11px] text-ink-secondary"
                      >
                        {notice}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mapa embebido de Google Maps (se muestra al configurar mapEmbedUrl y showMap: true) */}
              {features.showMap && artist.mapEmbedUrl && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                  <iframe
                    src={artist.mapEmbedUrl}
                    title={`Ubicación de ${artist.brandName} en ${artist.fullLocation}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-56 w-full border-0 grayscale invert-[0.88] contrast-[1.05]"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
