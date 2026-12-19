# Dann Hourglass — Portafolio Web de Tatuajes

Sitio web tipo portafolio *one-page* para **Dann Hourglass** (`@dannhourglass`, Tapachula, Chiapas), construido con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**.

## Características principales

- **Diseño oscuro editorial (*mobile-first*):** paleta de alto contraste pensada para resaltar la fotografía del tatuaje.
- **Galería sincronizada automáticamente con Instagram:** integración gratuita con la API oficial de Meta, caché ISR cada 3 horas, respaldo automático ante fallos, filtros por formato y orden cronológico descendente.
- **Lightbox interactivo:** navegación por teclado y gestos táctiles (*swipe*), soporte para carruseles, Reels y botón directo para cotizar una idea similar.
- **Cotizador rápido para WhatsApp:** mini-formulario estructurado que genera y abre el mensaje listo para enviar (con opción de copiar texto para Instagram DM).
- **Renovación automática del token:** endpoint Cron configurado en `vercel.json` para extender el token de Meta antes de su vencimiento de 60 días.

## Desarrollo local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:3000`. Para conectar la cuenta oficial de Instagram sin servicios de pago, consulta [docs/GUIA_META_INSTAGRAM.md](./docs/GUIA_META_INSTAGRAM.md).

## Producción

- URL pública: https://daniela-diaz-tattoo.vercel.app
