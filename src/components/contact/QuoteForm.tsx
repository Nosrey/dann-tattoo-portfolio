"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
  siteConfig,
} from "@/config/site";
import type { QuoteFormData } from "@/types/portfolio";

const PLACEMENT_SUGGESTIONS = [
  "Antebrazo",
  "Brazo",
  "Espalda",
  "Clavícula",
  "Costillas",
  "Tobillo / Pierna",
];

const SIZE_SUGGESTIONS = [
  "Mini (3–4 cm)",
  "Pequeño (5–8 cm)",
  "Mediano (10–15 cm)",
  "Grande (+18 cm)",
];

const INITIAL_FORM: QuoteFormData = {
  name: "",
  idea: "",
  placement: "",
  sizeCm: "",
  style: "",
  notes: "",
};

export function QuoteForm() {
  const [form, setForm] = useState<QuoteFormData>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const updateField = <K extends keyof QuoteFormData>(
    key: K,
    value: QuoteFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError(null);
  };

  const validate = (): boolean => {
    if (!form.name.trim()) {
      setError("Por favor escribe tu nombre.");
      return false;
    }
    if (!form.idea.trim()) {
      setError("Describe brevemente el diseño o elemento que quieres tatuarte.");
      return false;
    }
    if (!form.placement.trim()) {
      setError("Indica en qué zona del cuerpo te gustaría el tatuaje.");
      return false;
    }
    if (!form.sizeCm.trim()) {
      setError("Indica el tamaño aproximado en centímetros.");
      return false;
    }
    return true;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const message = buildQuoteWhatsAppMessage(form);
    const whatsappUrl = buildWhatsAppUrl(message);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    if (!validate()) return;

    const message = buildQuoteWhatsAppMessage(form);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setError("No se pudo copiar automáticamente. Usa el botón de WhatsApp.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-line-strong bg-surface p-6 sm:p-8 lg:p-10"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-champagne">
            <Sparkles className="h-3.5 w-3.5" />
            Cotización rápida
          </p>
          <h3 className="mt-2 font-display text-3xl font-medium text-ink sm:text-4xl">
            Cuéntame tu idea
          </h3>
          <p className="mt-2 text-sm text-ink-secondary">
            Completa estos datos básicos y se abrirá WhatsApp con tu mensaje
            estructurado listo para enviar (ahí podrás adjuntar tus referencias).
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {/* Nombre */}
        <div>
          <label
            htmlFor="quote-name"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-ink-secondary"
          >
            Tu nombre <span className="text-champagne">*</span>
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Ej. Andrea López"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="mt-2 w-full rounded-xl border border-line-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-champagne focus:outline-none"
          />
        </div>

        {/* Idea del tatuaje */}
        <div>
          <label
            htmlFor="quote-idea"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-ink-secondary"
          >
            Idea del tatuaje <span className="text-champagne">*</span>
          </label>
          <textarea
            id="quote-idea"
            name="idea"
            rows={3}
            required
            placeholder="Describe el diseño o elemento que quieres tatuarte (ej. flor, personaje, frase, animal)..."
            value={form.idea}
            onChange={(e) => updateField("idea", e.target.value)}
            className="mt-2 w-full resize-y rounded-xl border border-line-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-champagne focus:outline-none"
          />
        </div>

        {/* Zona del cuerpo */}
        <div>
          <label
            htmlFor="quote-placement"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-ink-secondary"
          >
            Zona del cuerpo <span className="text-champagne">*</span>
          </label>
          <input
            id="quote-placement"
            name="placement"
            type="text"
            required
            placeholder="Ej. Antebrazo interno, espalda alta..."
            value={form.placement}
            onChange={(e) => updateField("placement", e.target.value)}
            className="mt-2 w-full rounded-xl border border-line-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-champagne focus:outline-none"
          />
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {PLACEMENT_SUGGESTIONS.map((item) => {
              const active = form.placement === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => updateField("placement", item)}
                  className={`rounded-full px-3 py-1 text-[11px] transition-colors ${
                    active
                      ? "bg-champagne text-obsidian font-medium"
                      : "border border-line bg-obsidian/80 text-ink-muted hover:border-line-strong hover:text-ink-secondary"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tamaño aproximado */}
        <div>
          <label
            htmlFor="quote-size"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-ink-secondary"
          >
            Medidas aproximadas <span className="text-champagne">*</span>
          </label>
          <input
            id="quote-size"
            name="sizeCm"
            type="text"
            required
            placeholder="Ej. 10 x 6 cm"
            value={form.sizeCm}
            onChange={(e) => updateField("sizeCm", e.target.value)}
            className="mt-2 w-full rounded-xl border border-line-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-champagne focus:outline-none"
          />
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {SIZE_SUGGESTIONS.map((item) => {
              const active = form.sizeCm === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => updateField("sizeCm", item)}
                  className={`rounded-full px-3 py-1 text-[11px] transition-colors ${
                    active
                      ? "bg-champagne text-obsidian font-medium"
                      : "border border-line bg-obsidian/80 text-ink-muted hover:border-line-strong hover:text-ink-secondary"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Estilo opcional */}
        <div>
          <span className="block text-xs font-medium tracking-[0.14em] uppercase text-ink-secondary">
            Estilo preferido{" "}
            <span className="text-[11px] normal-case text-ink-muted">
              (opcional)
            </span>
          </span>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {[...siteConfig.artist.styles, "Otro / Por definir"].map((style) => {
              const active = form.style === style;
              return (
                <button
                  key={style}
                  type="button"
                  onClick={() =>
                    updateField("style", active ? "" : style)
                  }
                  className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                    active
                      ? "bg-champagne font-medium text-obsidian"
                      : "border border-line bg-obsidian text-ink-secondary hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>
        </div>

        {/* Notas adicionales */}
        <div>
          <label
            htmlFor="quote-notes"
            className="block text-xs font-medium tracking-[0.14em] uppercase text-ink-secondary"
          >
            Notas o disponibilidad{" "}
            <span className="text-[11px] normal-case text-ink-muted">
              (opcional)
            </span>
          </label>
          <input
            id="quote-notes"
            name="notes"
            type="text"
            placeholder="Ej. Prefiero fines de semana, es mi primer tatuaje..."
            value={form.notes ?? ""}
            onChange={(e) => updateField("notes", e.target.value)}
            className="mt-2 w-full rounded-xl border border-line-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-champagne focus:outline-none"
          />
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-champagne/40 bg-champagne/10 px-4 py-2.5 text-xs text-champagne"
          >
            {error}
          </p>
        )}

        {/* Acciones */}
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <button
            type="submit"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-champagne px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-obsidian transition-colors hover:bg-champagne-hover"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Enviar cotización por WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-obsidian px-5 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-ink transition-colors hover:border-champagne/60 hover:text-champagne"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-champagne" />
                Mensaje copiado
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copiar texto
              </>
            )}
          </button>
        </div>

        <p className="text-xs leading-relaxed text-ink-muted">
          Tip: si prefieres cotizar por Instagram DM, usa{" "}
          <span className="text-ink-secondary">Copiar texto</span> y pégalo
          directamente en{" "}
          <a
            href={siteConfig.artist.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-champagne underline underline-offset-4 hover:text-champagne-hover"
          >
            {siteConfig.artist.handle}
          </a>
          .
        </p>
      </div>
    </form>
  );
}
